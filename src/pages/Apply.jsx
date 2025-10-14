import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import Select from 'react-select';
import { toast } from 'react-hot-toast';
import { useAuth } from '../contexts/AuthContext';
import { db, storage } from '../firebase/config';
import { collection, addDoc, doc, setDoc, serverTimestamp, updateDoc } from 'firebase/firestore';
import { ref as storageRef, uploadBytesResumable, getDownloadURL } from 'firebase/storage';

const EXPERTISE_OPTIONS = [
  'Web Developer',
  'Blockchain Developer',
  'UI/UX Designer',
  'Mobile App Developer',
  'Frontend Developer',
  'Backend Developer',
  'AI Engineer',
  'Digital Marketer',
  'Content Creator',
  'Project Manager',
  'DevOps Engineer',
  'Data Scientist'
];

function dlxId() {
  const n = Math.floor(100000 + Math.random() * 900000);
  return `DLX${n}`;
}

export default function Apply() {
  const { currentUser } = useAuth();

  const [step, setStep] = useState(1);
  const [appId, setAppId] = useState('');
  const [resumeProgress, setResumeProgress] = useState(0);
  const [resumeUrl, setResumeUrl] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [isPaying, setIsPaying] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState('pending');
  const [confirmId, setConfirmId] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('USDT');
  const [txHash, setTxHash] = useState('');
  const [razorpayId, setRazorpayId] = useState('');

  const [form, setForm] = useState({
    full_name: '',
    phone: '',
    email: '',
    age: '',
    education: '',
    experience: '',
    expertise: [],
    answers: {
      why_join: '',
      project_links: '',
      salary_expectation: ''
    }
  });

  const stripePaymentLink = useMemo(() => process.env.REACT_APP_STRIPE_PAYMENT_LINK || '', []);
  const walletAddress = '0x1111222233334444555566667777888899990000';

  const selectStyles = {
    control: (base, state) => ({
      ...base,
      backgroundColor: 'rgba(255,255,255,0.1)',
      borderColor: 'rgba(255,255,255,0.2)',
      boxShadow: state.isFocused ? '0 0 0 2px rgba(99,102,241,0.4)' : 'none',
      ':hover': { borderColor: 'rgba(255,255,255,0.3)' },
    }),
    menu: (base) => ({ ...base, backgroundColor: '#111827', color: '#ffffff' }),
    option: (base, state) => ({
      ...base,
      backgroundColor: state.isFocused ? 'rgba(99,102,241,0.2)' : 'transparent',
      color: '#ffffff',
      ':active': { backgroundColor: 'rgba(99,102,241,0.3)' },
    }),
    input: (base) => ({ ...base, color: '#ffffff' }),
    singleValue: (base) => ({ ...base, color: '#ffffff' }),
    multiValue: (base) => ({ ...base, backgroundColor: 'rgba(255,255,255,0.15)' }),
    multiValueLabel: (base) => ({ ...base, color: '#ffffff' }),
    multiValueRemove: (base) => ({
      ...base,
      color: '#ffffff',
      ':hover': { backgroundColor: 'rgba(255,255,255,0.25)', color: '#ffffff' },
    }),
    placeholder: (base) => ({ ...base, color: 'rgba(255,255,255,0.6)' }),
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAnswerChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, answers: { ...prev.answers, [name]: value } }));
  };

  const onExpertiseSelect = (values) => {
    const selected = (values || []).map((v) => v.value);
    setForm((prev) => ({ ...prev, expertise: selected }));
  };

  const validateStep1 = () => {
    const required = ['full_name', 'phone', 'email', 'age'];
    for (const key of required) {
      if (!String(form[key] || '').trim()) return false;
    }
    if (form.expertise.length === 0) return false;
    return true;
  };

  const createApplication = async () => {
    const refId = dlxId();
    const payload = {
      user_id: currentUser?.uid || null,
      dlx_id: refId,
      full_name: form.full_name,
      phone: form.phone,
      email: form.email,
      education: form.education,
      age: form.age,
      experience: form.experience,
      expertise: form.expertise,
      answers: form.answers,
      resume_url: '',
      payment_status: 'pending',
      created_at: serverTimestamp()
    };
    const col = collection(db, 'applications');
    const docRef = await addDoc(col, payload);
    setAppId(docRef.id);
    setConfirmId(refId);
    toast.success('Application created. Continue to upload your resume.');
  };

  const handleNext = async () => {
    if (step === 1) {
      if (!validateStep1()) return;
      await createApplication();
      setStep(2);
    } else if (step === 2) {
      // Resume is optional; proceed even if not provided
      setStep(3);
    }
  };

  const handlePrev = () => setStep((s) => Math.max(1, s - 1));

  const onResumeSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const allowed = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowed.includes(file.type)) {
      toast.error('Please upload PDF or DOC/DOCX file');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Max file size is 5MB');
      return;
    }

    const path = `applications/${appId || 'temp'}/${Date.now()}_${file.name}`;
    const ref = storageRef(storage, path);
    const task = uploadBytesResumable(ref, file);
    setIsUploading(true);
    setResumeProgress(0);

    task.on('state_changed', (snapshot) => {
      const pct = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
      setResumeProgress(pct);
    }, (err) => {
      console.error('Upload error', err);
      toast.error('Upload failed. Please try again.');
      setIsUploading(false);
    }, async () => {
      const url = await getDownloadURL(task.snapshot.ref);
      setResumeUrl(url);
      setIsUploading(false);
      if (appId) {
        await updateDoc(doc(db, 'applications', appId), { resume_url: url });
      }
      toast.success('Resume uploaded successfully.');
    });
  };

  const startStripePayment = async () => {
    setIsPaying(true);
    try {
      if (stripePaymentLink) {
        window.location.href = stripePaymentLink;
        return;
      }
      // Fallback: simulate success in test mode
      await new Promise((r) => setTimeout(r, 1200));
      await markPaid('Stripe');
    } finally {
      setIsPaying(false);
    }
  };

  const markPaid = async (methodArg) => {
    if (!appId) return;
    const method = methodArg || paymentMethod || 'manual';
    const payload = {
      payment_status: 'success',
      payment_method: method,
      payment_tx_hash: method === 'USDT' ? (txHash || null) : null,
      razorpay_payment_id: method === 'INR' ? (razorpayId || null) : null,
      updated_at: serverTimestamp()
    };
    await updateDoc(doc(db, 'applications', appId), payload);
    setPaymentStatus('success');
    setStep(4);
    toast.success('Payment confirmed. Application completed!');
  };

  const StepIndicator = () => (
    <div className="mb-8">
      <div className="flex items-center justify-center space-x-4">
        {[1,2,3,4].map((s, idx) => (
          <React.Fragment key={s}>
            <div className={`flex items-center space-x-2 ${step >= s ? 'text-blue-600' : 'text-gray-400'}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${step >= s ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-400'}`}>
                {step > s ? '✓' : s}
              </div>
              <span className="font-medium hidden sm:block">
                {s === 1 ? 'Application' : s === 2 ? 'Resume' : s === 3 ? 'Payment' : 'Done'}
              </span>
            </div>
            {idx < 3 && (
              <div className={`w-8 h-0.5 ${step > s ? 'bg-blue-600' : 'bg-gray-300'}`} />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a1a] via-[#131326] to-[#1f1f3d] py-12">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <h1 className="text-3xl md:text-4xl font-semibold text-white mb-3">Apply to Join Digi Linex</h1>
          <p className="text-gray-100/70 mb-8">If you are a skilled developer or expert, apply to join our global team and work on blockchain, web, and AI projects.</p>
        </motion.div>

        <StepIndicator />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-xl p-6 md:p-8">
              {step === 1 && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-200 mb-1">Full Name</label>
                      <input name="full_name" value={form.full_name} onChange={handleChange} className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-[#6366f1]" placeholder="Your full name" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-200 mb-1">Phone Number (with country code)</label>
                      <input name="phone" value={form.phone} onChange={handleChange} placeholder="e.g. +1 555 123 4567" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-[#6366f1]" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-200 mb-1">Email ID</label>
                      <input name="email" type="email" value={form.email} onChange={handleChange} className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-[#6366f1]" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-200 mb-1">Age</label>
                      <input name="age" type="number" value={form.age} onChange={handleChange} className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-[#6366f1]" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-200 mb-1">Education</label>
                      <input name="education" value={form.education} onChange={handleChange} className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-[#6366f1]" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-200 mb-1">Work Experience (years)</label>
                      <input name="experience" type="number" value={form.experience} onChange={handleChange} className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-[#6366f1]" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-200 mb-2">Expertise (Select Multiple)</label>
                    <Select
                      isMulti
                      options={EXPERTISE_OPTIONS.map((opt) => ({ value: opt, label: opt }))}
                      value={form.expertise.map((e) => ({ value: e, label: e }))}
                      onChange={onExpertiseSelect}
                      styles={selectStyles}
                      classNamePrefix="dlx-select"
                    />
                  </div>

                    <div className="space-y-4">
                      <div>
                      <label className="block text-sm font-medium text-gray-200 mb-1">Why do you want to join?</label>
                      <textarea name="why_join" value={form.answers.why_join} onChange={handleAnswerChange} rows={3} className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-[#6366f1]" placeholder="Tell us in a few sentences" />
                      </div>
                      <div>
                      <label className="block text-sm font-medium text-gray-200 mb-1">Project Links (GitHub, Portfolio)</label>
                      <input name="project_links" value={form.answers.project_links} onChange={handleAnswerChange} className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-[#6366f1]" placeholder="https://github.com/username" />
                      </div>
                      <div>
                      <label className="block text-sm font-medium text-gray-200 mb-1">Salary Expectation (optional)</label>
                      <input name="salary_expectation" value={form.answers.salary_expectation} onChange={handleAnswerChange} className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-[#6366f1]" placeholder="$" />
                      </div>
                    </div>

                  <div className="flex items-center justify-end gap-3">
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handleNext} className="bg-[#6366f1] hover:bg-[#4f46e5] text-white font-medium rounded-xl px-6 py-3">Continue</motion.button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-200 mb-2">Upload Resume (optional, PDF/DOCX, max 5MB)</label>
                    <input type="file" accept=".pdf,.doc,.docx" onChange={onResumeSelect} className="block w-full text-white/90" />
                  </div>
                  {isUploading && (
                    <div className="w-full bg-white/10 rounded h-2 border border-white/20">
                      <div className="bg-blue-600 h-2 rounded" style={{ width: `${resumeProgress}%` }} />
                    </div>
                  )}
                  {resumeUrl && (
                    <p className="text-green-400 text-sm">Resume uploaded successfully.</p>
                  )}
                  <div className="flex items-center justify-between">
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handlePrev} className="bg-white/10 hover:bg-white/15 border border-white/20 text-white px-4 py-2 rounded-xl">Back</motion.button>
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handleNext} className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-5 py-2 rounded-xl">Continue</motion.button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <div className="backdrop-blur-xl bg-white/10 border border-white/20 p-4 rounded-2xl">
                    <p className="text-white/90">A one-time $50 application fee is required to process your profile.</p>
                  </div>
                  <div className="space-y-4">
                    {stripePaymentLink ? (
                      <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={startStripePayment} className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl">Pay $50 via Stripe</motion.button>
                    ) : (
                      <div className="space-y-3">
                        <p className="text-gray-200">Test mode: Stripe link not configured. You can either simulate payment or pay to wallet address below and mark as paid.</p>
                        <div className="space-y-3">
                          <div className="text-white/90 font-medium">Select Payment Method</div>
                          <div className="flex flex-col sm:flex-row gap-3">
                            <label className={`flex-1 p-3 rounded-XL border ${paymentMethod === 'USDT' ? 'border-blue-500 bg-white/10' : 'border-white/20 bg-white/5'} cursor-pointer`}>
                              <input type="radio" name="applyPayMethod" value="USDT" checked={paymentMethod === 'USDT'} onChange={(e) => setPaymentMethod(e.target.value)} className="mr-2" />
                              <span className="text-white">USDT (Crypto)</span>
                            </label>
                            <label className={`flex-1 p-3 rounded-XL border ${paymentMethod === 'INR' ? 'border-blue-500 bg-white/10' : 'border-white/20 bg-white/5'} cursor-pointer`}>
                              <input type="radio" name="applyPayMethod" value="INR" checked={paymentMethod === 'INR'} onChange={(e) => setPaymentMethod(e.target.value)} className="mr-2" />
                              <span className="text-white">INR (Razorpay)</span>
                            </label>
                          </div>
                          {paymentMethod === 'USDT' && (
                            <div className="space-y-3">
                              <div className="p-3 border border-white/20 rounded-2xl bg-white/5">
                                <p className="text-sm text-gray-300">Wallet address</p>
                                <p className="font-mono text-sm text-white/90">{walletAddress}</p>
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-gray-200 mb-1">Transaction Hash</label>
                                <input value={txHash} onChange={(e) => setTxHash(e.target.value)} placeholder="Paste your on-chain tx hash" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-[#6366f1]" />
                              </div>
                            </div>
                          )}
                          {paymentMethod === 'INR' && (
                            <div>
                              <label className="block text-sm font-medium text-gray-200 mb-1">Razorpay Payment ID</label>
                              <input value={razorpayId} onChange={(e) => setRazorpayId(e.target.value)} placeholder="Enter Razorpay payment id" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-[#6366f1]" />
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-3">
                          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={startStripePayment} className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl">Simulate Test Payment</motion.button>
                          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => markPaid(paymentMethod)} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl">Mark as Paid</motion.button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="text-center space-y-6">
                  <div className="text-6xl">🎉</div>
                  <h2 className="text-2xl font-bold text-green-400">Application submitted successfully!</h2>
                  <p className="text-gray-200">Our HR team will review and contact you soon.</p>
                  <div className="backdrop-blur-xl bg-white/10 border border-white/20 p-4 rounded-2xl inline-block text-left">
                    <p className="text-white/80 text-sm">Reference ID</p>
                    <p className="font-mono text-white/90">{confirmId}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6 sticky top-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">View Open Roles</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Senior Blockchain Engineer — Solidity, EVM, audits</li>
                <li>• React Frontend Developer — Tailwind, hooks, testing</li>
                <li>• Backend Engineer — Node.js, Firebase, APIs</li>
                <li>• Mobile Developer — React Native, CI/CD</li>
                <li>• AI Engineer — Python, ML, LLM ops</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
import React, { useMemo, useState } from 'react';
import Select from 'react-select';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckIcon,
  XMarkIcon,
  UserIcon,
  GlobeAltIcon,
  ChartBarIcon,
  CursorArrowRaysIcon,
  ShieldCheckIcon,
  PaperAirplaneIcon
} from '@heroicons/react/24/outline';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import { joinAffiliateProgram } from '../firebase/firestore';

const stepIcons = [
  UserIcon,
  GlobeAltIcon,
  ChartBarIcon,
  CursorArrowRaysIcon,
  ShieldCheckIcon,
  PaperAirplaneIcon
];

const gradientText = 'bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 bg-clip-text text-transparent';

const selectStyles = {
  control: (base, state) => ({
    ...base,
    background: 'rgba(255,255,255,0.6)',
    backdropFilter: 'blur(8px)',
    borderColor: state.isFocused ? '#a855f7' : 'rgba(148,163,184,0.35)',
    boxShadow: 'none',
    borderRadius: 14,
    padding: '2px 2px',
    minHeight: 44
  }),
  menu: (base) => ({
    ...base,
    borderRadius: 14,
    overflow: 'hidden',
    boxShadow: '0 12px 30px rgba(0,0,0,0.12)'
  }),
  multiValue: (base) => ({
    ...base,
    borderRadius: 12,
    background: 'rgba(168,85,247,0.08)'
  }),
  option: (base, { isFocused, isSelected }) => ({
    ...base,
    background: isSelected ? 'rgba(168,85,247,0.2)' : isFocused ? 'rgba(168,85,247,0.12)' : 'transparent',
    color: '#0f172a'
  })
};

const categories = [
  'AI & Automation','Social Media','SEO','Design','Development','Marketing','E-commerce','SaaS','Content','Influencer','Finance','Education'
].map(v => ({ label: v, value: v }));

const products = [
  'AI Chatbots','Automation Workflows','Social Growth','Video Editing','Brand Kits','Website Builds','Funnels','Email Marketing','Analytics','Training'
].map(v => ({ label: v, value: v }));

const methods = [
  'YouTube Reviews','Instagram Reels','TikTok Shorts','Twitter/X Threads','LinkedIn Posts','Blog/SEO','Email Campaigns','Communities/Discord','Paid Ads','Webinars'
].map(v => ({ label: v, value: v }));

const countries = [
  'United States','India','United Kingdom','Canada','Australia','Germany','France','UAE','Brazil','Singapore'
].map(v => ({ label: v, value: v }));

const socialPlatforms = ['Instagram','YouTube','TikTok','Twitter/X','Facebook','LinkedIn'].map(v => ({ label: v, value: v }));

const GlassCard = ({ children }) => (
  <div
    className="relative w-full max-w-4xl rounded-3xl border border-white/30 bg-white/60 backdrop-blur-xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.2)] overflow-hidden mx-auto"
    style={{ boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25), 0 0 0 1px rgba(255,255,255,0.7) inset' }}
  >
    {/* subtle animated gradient overlay */}
    <div className="pointer-events-none absolute inset-0 opacity-[0.08]">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 via-purple-500 to-pink-500 animate-pulse" />
    </div>
    <div className="relative">{children}</div>
  </div>
);

const StepHeader = ({ step, title, subtitle }) => {
  const Icon = stepIcons[step - 1] || UserIcon;
  return (
    <div className="flex items-start justify-between">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg">
            <Icon className="w-6 h-6" />
          </div>
          <span className={`text-sm font-semibold tracking-wide ${gradientText}`}>Step {step} of 6</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">{title}</h2>
        {subtitle && <p className="mt-1 text-slate-600">{subtitle}</p>}
      </div>
    </div>
  );
};

const Field = ({ label, children, error }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-sm font-medium text-slate-700">{label}</label>
    {children}
    {error ? <span className="text-xs text-rose-600">{error}</span> : null}
  </div>
);

const Input = (props) => (
  <input
    {...props}
    className={`w-full rounded-xl border px-3.5 py-3.5 text-base text-slate-900 placeholder-slate-400 outline-none transition
      bg-white/70 backdrop-blur-sm border-slate-300/60 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 ${props.className || ''}`}
  />
);

const TextArea = (props) => (
  <textarea
    {...props}
    className={`w-full rounded-xl border px-3.5 py-3.5 text-base text-slate-900 placeholder-slate-400 outline-none transition
      bg-white/70 backdrop-blur-sm border-slate-300/60 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 ${props.className || ''}`}
  />
);

const Divider = () => <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent my-6" />;

export default function AffiliateProgram() {
  const { currentUser } = useAuth();
  const { addNotification } = useApp();

  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [showThanks, setShowThanks] = useState(false);

  const [form, setForm] = useState({
    // Step 1
    fullName: '',
    email: '',
    phone: '',
    country: '',
    city: '',
    // Step 2
    website: '',
    socials: [{ platform: '', url: '', followers: '' }],
    // Step 3
    categories: [],
    interests: [],
    // Step 4
    experienceYears: '',
    methods: [],
    audienceDesc: '',
    expectedReferrals: '',
    // Step 5
    agreeTerms: false,
    agreeCommunications: false,
    payoutPreference: 'wallet'
  });

  React.useEffect(() => {
    if (currentUser && !form.email) {
      setForm((f) => ({ ...f, email: currentUser.email || '' }));
    }
  }, [currentUser]);

  const canGoNext = useMemo(() => {
    switch (step) {
      case 1:
        return (
          form.fullName.trim() &&
          form.email.trim() &&
          form.phone.trim() &&
          form.country.trim()
        );
      case 2: {
        const anySocial = form.socials.some(s => s.platform && s.url);
        return form.website.trim() || anySocial;
      }
      case 3:
        return form.categories.length > 0 || form.interests.length > 0;
      case 4:
        return form.methods.length > 0 && form.experienceYears !== '';
      case 5:
        return form.agreeTerms === true;
      case 6:
        return true;
      default:
        return false;
    }
  }, [step, form]);

  const setField = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const next = () => step < 6 && setStep(step + 1);
  const back = () => step > 1 && setStep(step - 1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await joinAffiliateProgram(currentUser.uid, form);
      setShowThanks(true);
      addNotification('Application submitted!', 'success');
    } catch (error) {
      console.error('Error submitting affiliate application:', error);
      addNotification('Failed to submit application.', 'error');
    }
    setSubmitting(false);
  };

  const Progress = () => (
    <div className="flex items-center justify-between">
      {[1, 2, 3, 4, 5, 6].map((s) => (
        <React.Fragment key={s}>
          <div className="relative flex flex-col items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg transition-all duration-300
              ${s === step ? 'bg-purple-600 shadow-lg' : s < step ? 'bg-green-500' : 'bg-slate-300'}`}>
              {s < step ? <CheckIcon className="w-6 h-6" /> : s}
            </div>
            <span className={`absolute top-full mt-2 text-xs font-medium ${s === step ? 'text-purple-600' : 'text-slate-500'}`}>
              Step {s}
            </span>
          </div>
          {s < 6 && (
            <div className={`flex-1 h-1 mx-2 transition-all duration-300
              ${s < step ? 'bg-green-500' : 'bg-slate-300'}`} />
          )}
        </React.Fragment>
      ))}
    </div>
  );

  if (showThanks) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-slate-50 via-white to-slate-100">
        <div className="relative w-full max-w-md">
          <GlassCard>
            <div className="p-8 text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg">
                <CheckIcon className="h-9 w-9" />
              </div>
              <h1 className={`text-3xl sm:text-4xl font-extrabold ${gradientText}`}>Application Received</h1>
              <p className="mt-3 text-slate-600">Thanks for applying to our Affiliate Program. Our team will review your application and reach out within 2–3 business days.</p>
              <div className="mt-8">
                <a href="/" className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-white hover:bg-slate-800 transition shadow">
                  Go to Home
                </a>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-gradient-to-br from-slate-50 via-white to-slate-100 overflow-hidden">
      {/* soft background blobs */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.12]">
        <div className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-purple-300 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[520px] h-[520px] rounded-full bg-cyan-300 blur-3xl" />
      </div>

      <div className="w-full max-w-4xl mx-auto">
        <div className="mb-6 text-center">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900">Join Affiliate Program</h1>
          <p className="mt-2 text-slate-600">Become a partner and earn commissions promoting our AI and growth products.</p>
        </div>

        <GlassCard>
          <form onSubmit={handleSubmit} className="p-6 sm:p-8">
            <div className="mb-8"><Progress /></div>

            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div key="s1" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.25 }}>
                  <StepHeader step={1} title="Personal Information" subtitle="Tell us how to reach you." />
                  <Divider />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <Field label="Full Name">
                      <Input value={form.fullName} onChange={(e) => setField('fullName', e.target.value)} placeholder="Jane Doe" />
                    </Field>
                    <Field label="Email">
                      <Input type="email" value={form.email} onChange={(e) => setField('email', e.target.value)} placeholder="jane@example.com" />
                    </Field>
                    <Field label="Phone">
                      <Input value={form.phone} onChange={(e) => setField('phone', e.target.value)} placeholder="+91 98765 43210" />
                    </Field>
                    <Field label="Country">
                      <Select styles={selectStyles} options={countries} value={countries.find(c => c.value === form.country) || null} onChange={(opt) => setField('country', opt?.value || '')} placeholder="Select country" />
                    </Field>
                    <Field label="City">
                      <Input value={form.city} onChange={(e) => setField('city', e.target.value)} placeholder="Mumbai" />
                    </Field>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div key="s2" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.25 }}>
                  <StepHeader step={2} title="Online Presence" subtitle="Share your website and social profiles." />
                  <Divider />
                  <div className="grid grid-cols-1 gap-4 sm:gap-6">
                    <Field label="Website / Blog">
                      <Input value={form.website} onChange={(e) => setField('website', e.target.value)} placeholder="https://your-site.com" />
                    </Field>

                    <label className="text-sm font-medium text-slate-700 mt-2">Social Profiles</label>
                    {form.socials.map((social, index) => (
                      <div key={index} className="flex flex-col sm:flex-row gap-3">
                        <div className="flex-1">
                          <Select
                            styles={selectStyles}
                            options={socialPlatforms}
                            value={socialPlatforms.find(p => p.value === social.platform) || null}
                            onChange={(opt) => {
                              const newSocials = [...form.socials];
                              newSocials[index].platform = opt?.value || '';
                              setField('socials', newSocials);
                            }}
                            placeholder="Platform"
                          />
                        </div>
                        <div className="flex-1">
                          <Input
                            value={social.url}
                            onChange={(e) => {
                              const newSocials = [...form.socials];
                              newSocials[index].url = e.target.value;
                              setField('socials', newSocials);
                            }}
                            placeholder="Profile URL"
                          />
                        </div>
                        <div className="flex-1">
                          <Input
                            type="number"
                            value={social.followers}
                            onChange={(e) => {
                              const newSocials = [...form.socials];
                              newSocials[index].followers = e.target.value;
                              setField('socials', newSocials);
                            }}
                            placeholder="Followers"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const newSocials = form.socials.filter((_, i) => i !== index);
                            setField('socials', newSocials);
                          }}
                          className="p-2 rounded-full text-rose-500 hover:bg-rose-100 transition self-center"
                        >
                          <XMarkIcon className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => setField('socials', [...form.socials, { platform: '', url: '', followers: '' }])}
                      className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 transition"
                    >
                      Add Another Social Profile
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div key="s3" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.25 }}>
                  <StepHeader step={3} title="Focus Areas" subtitle="Pick categories and product interests." />
                  <Divider />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <Field label="Promotion Categories">
                      <Select isMulti closeMenuOnSelect={false} styles={selectStyles} options={categories} value={categories.filter(c => form.categories.includes(c.value))} onChange={(opts) => setField('categories', (opts || []).map(o => o.value))} placeholder="Select categories" />
                    </Field>
                    <Field label="Products of Interest">
                      <Select isMulti closeMenuOnSelect={false} styles={selectStyles} options={products} value={products.filter(c => form.interests.includes(c.value))} onChange={(opts) => setField('interests', (opts || []).map(o => o.value))} placeholder="Select products" />
                    </Field>
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div key="s4" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.25 }}>
                  <StepHeader step={4} title="Experience & Methods" subtitle="Help us understand your audience and plan." />
                  <Divider />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <Field label="Years of Experience">
                      <Input type="number" min="0" value={form.experienceYears} onChange={(e) => setField('experienceYears', e.target.value)} placeholder="2" />
                    </Field>
                    <Field label="Promotion Methods">
                      <Select isMulti closeMenuOnSelect={false} styles={selectStyles} options={methods} value={methods.filter(c => form.methods.includes(c.value))} onChange={(opts) => setField('methods', (opts || []).map(o => o.value))} placeholder="Select methods" />
                    </Field>
                    <Field label="Audience Description">
                      <TextArea rows={3} value={form.audienceDesc} onChange={(e) => setField('audienceDesc', e.target.value)} placeholder="Describe your typical audience demographics and regions." />
                    </Field>
                    <Field label="Expected Monthly Referrals">
                      <Input value={form.expectedReferrals} onChange={(e) => setField('expectedReferrals', e.target.value)} placeholder="e.g., 10-20" />
                    </Field>
                  </div>
                </motion.div>
              )}

              {step === 5 && (
                <motion.div key="s5" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.25 }}>
                  <StepHeader step={5} title="Compliance & Terms" subtitle="Confirm agreements to proceed." />
                  <Divider />
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <input id="agree-terms" type="checkbox" className="mt-1 h-5 w-5 rounded border-slate-300 text-purple-600 focus:ring-purple-500" checked={form.agreeTerms} onChange={(e) => setField('agreeTerms', e.target.checked)} />
                      <label htmlFor="agree-terms" className="text-sm text-slate-700">I have read and agree to the <a className="text-purple-600 hover:underline" href="#" onClick={(e) => e.preventDefault()}>Affiliate Terms and Conditions</a>.</label>
                    </div>
                    <div className="flex items-start gap-3">
                      <input id="agree-com" type="checkbox" className="mt-1 h-5 w-5 rounded border-slate-300 text-purple-600 focus:ring-purple-500" checked={form.agreeCommunications} onChange={(e) => setField('agreeCommunications', e.target.checked)} />
                      <label htmlFor="agree-com" className="text-sm text-slate-700">I agree to receive program communications and updates.</label>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                      <Field label="Payout Preference">
                        <Select
                          styles={selectStyles}
                          options={[{ label: 'Crypto Wallet', value: 'wallet' }, { label: 'Bank Transfer', value: 'bank' }]}
                          value={[{ label: 'Crypto Wallet', value: 'wallet' }, { label: 'Bank Transfer', value: 'bank' }].find(p => p.value === form.payoutPreference)}
                          onChange={(opt) => setField('payoutPreference', opt?.value || '')}
                          placeholder="Select payout method"
                        />
                      </Field>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 6 && (
                <motion.div key="s6" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.25 }}>
                  <StepHeader step={6} title="Review & Confirm" subtitle="Please review your application details before submitting." />
                  <Divider />
                  <div className="bg-slate-50/50 rounded-xl p-4 sm:p-6 text-sm text-slate-700 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div><span className="font-medium">Name:</span> {form.fullName || '-'} </div>
                      <div><span className="font-medium">Email:</span> {form.email || '-'} </div>
                      <div><span className="font-medium">Phone:</span> {form.phone || '-'} </div>
                      <div><span className="font-medium">Location:</span> {[form.city, form.country].filter(Boolean).join(', ') || '-'} </div>
                      <div className="sm:col-span-2"><span className="font-medium">Website:</span> {form.website || '-'} </div>
                      <div className="sm:col-span-2"><span className="font-medium">Socials:</span> {form.socials.filter(s => s.platform && s.url).map(s => `${s.platform} (${s.url})`).join(' • ') || '-'} </div>
                      <div><span className="font-medium">Categories:</span> {form.categories.join(', ') || '-'} </div>
                      <div><span className="font-medium">Interests:</span> {form.interests.join(', ') || '-'} </div>
                      <div><span className="font-medium">Experience:</span> {form.experienceYears || '0'} yrs</div>
                      <div><span className="font-medium">Methods:</span> {form.methods.join(', ') || '-'} </div>
                      <div className="sm:col-span-2"><span className="font-medium">Audience:</span> {form.audienceDesc || '-'} </div>
                      <div><span className="font-medium">Expected Referrals:</span> {form.expectedReferrals || '-'} </div>
                      <div><span className="font-medium">Payout:</span> {form.payoutPreference}</div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <Divider />
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <button onClick={back} disabled={step === 1} className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-slate-700 border border-slate-300/70 bg-white/70 hover:bg-white transition ${step === 1 ? 'opacity-50 cursor-not-allowed' : ''}`}>
                Back
              </button>

              <div className="flex items-center gap-3">
                {step < 6 && (
                  <button onClick={() => canGoNext && next()} disabled={!canGoNext} className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-white bg-gradient-to-r from-cyan-500 to-purple-500 shadow hover:opacity-95 transition ${!canGoNext ? 'opacity-50 cursor-not-allowed' : ''}`}>
                    Continue
                  </button>
                )}
                {step === 6 && (
                  <button
                    type="submit"
                    disabled={submitting}
                    className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-white bg-gradient-to-r from-cyan-500 to-purple-500 shadow hover:opacity-95 transition ${submitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    {submitting && <div className="spinner w-4 h-4" />}
                    Submit Application
                  </button>
                )}
              </div>
            </div>
          </form>
        </GlassCard>
      </div>
    </div>
  );
}
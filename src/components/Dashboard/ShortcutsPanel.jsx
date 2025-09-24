import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  PlusIcon,
  Cog6ToothIcon,
  StarIcon,
  ChartBarIcon,
  UserGroupIcon,
  DocumentTextIcon,
  CurrencyDollarIcon,
  ShoppingCartIcon,
  BellIcon,
  CalendarIcon,
  ChatBubbleLeftRightIcon,
  ClipboardDocumentListIcon,
  ArrowTrendingUpIcon,
  GlobeAltIcon,
  PhotoIcon,
  VideoCameraIcon,
  MagnifyingGlassIcon,
  PencilIcon,
  TrashIcon,
  EyeIcon,
  ArrowsRightLeftIcon
} from '@heroicons/react/24/outline';
import { getButtonVariant } from '../../utils/statusUtils';

const ShortcutsPanel = ({ isOpen, onToggle }) => {
  const [shortcuts, setShortcuts] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [draggedItem, setDraggedItem] = useState(null);

  // Available shortcut options with theme-based colors
  const availableShortcuts = [
    { id: 'analytics', name: 'Analytics', icon: ChartBarIcon, color: 'primary', action: () => console.log('Navigate to Analytics') },
    { id: 'users', name: 'Users', icon: UserGroupIcon, color: 'success', action: () => console.log('Navigate to Users') },
    { id: 'orders', name: 'Orders', icon: ShoppingCartIcon, color: 'secondary', action: () => console.log('Navigate to Orders') },
    { id: 'reports', name: 'Reports', icon: DocumentTextIcon, color: 'warning', action: () => console.log('Navigate to Reports') },
    { id: 'revenue', name: 'Revenue', icon: CurrencyDollarIcon, color: 'success', action: () => console.log('Navigate to Revenue') },
    { id: 'notifications', name: 'Notifications', icon: BellIcon, color: 'error', action: () => console.log('Open Notifications') },
    { id: 'calendar', name: 'Calendar', icon: CalendarIcon, color: 'info', action: () => console.log('Open Calendar') },
    { id: 'messages', name: 'Messages', icon: ChatBubbleLeftRightIcon, color: 'secondary', action: () => console.log('Open Messages') },
    { id: 'tasks', name: 'Tasks', icon: ClipboardDocumentListIcon, color: 'warning', action: () => console.log('Open Tasks') },
    { id: 'trends', name: 'Trends', icon: ArrowTrendingUpIcon, color: 'primary', action: () => console.log('View Trends') },
    { id: 'website', name: 'Website', icon: GlobeAltIcon, color: 'info', action: () => console.log('Visit Website') },
    { id: 'media', name: 'Media', icon: PhotoIcon, color: 'secondary', action: () => console.log('Open Media Library') },
    { id: 'videos', name: 'Videos', icon: VideoCameraIcon, color: 'secondary', action: () => console.log('Open Videos') },
    { id: 'search', name: 'Search', icon: MagnifyingGlassIcon, color: 'info', action: () => console.log('Open Search') }
  ];

  // Load shortcuts from localStorage
  useEffect(() => {
    const savedShortcuts = localStorage.getItem('dashboard-shortcuts');
    if (savedShortcuts) {
      setShortcuts(JSON.parse(savedShortcuts));
    } else {
      // Default shortcuts
      const defaultShortcuts = availableShortcuts.slice(0, 6);
      setShortcuts(defaultShortcuts);
      localStorage.setItem('dashboard-shortcuts', JSON.stringify(defaultShortcuts));
    }
  }, []);

  // Save shortcuts to localStorage
  const saveShortcuts = (newShortcuts) => {
    setShortcuts(newShortcuts);
    localStorage.setItem('dashboard-shortcuts', JSON.stringify(newShortcuts));
  };

  // Add shortcut
  const addShortcut = (shortcut) => {
    if (shortcuts.length < 12 && !shortcuts.find(s => s.id === shortcut.id)) {
      const newShortcuts = [...shortcuts, shortcut];
      saveShortcuts(newShortcuts);
    }
    setShowAddModal(false);
  };

  // Remove shortcut
  const removeShortcut = (shortcutId) => {
    const newShortcuts = shortcuts.filter(s => s.id !== shortcutId);
    saveShortcuts(newShortcuts);
  };

  // Handle drag start
  const handleDragStart = (e, shortcut) => {
    setDraggedItem(shortcut);
    e.dataTransfer.effectAllowed = 'move';
  };

  // Handle drag over
  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  // Handle drop
  const handleDrop = (e, targetShortcut) => {
    e.preventDefault();
    if (!draggedItem || draggedItem.id === targetShortcut.id) return;

    const draggedIndex = shortcuts.findIndex(s => s.id === draggedItem.id);
    const targetIndex = shortcuts.findIndex(s => s.id === targetShortcut.id);

    const newShortcuts = [...shortcuts];
    newShortcuts.splice(draggedIndex, 1);
    newShortcuts.splice(targetIndex, 0, draggedItem);

    saveShortcuts(newShortcuts);
    setDraggedItem(null);
  };

  // Reset to default shortcuts
  const resetToDefault = () => {
    const defaultShortcuts = availableShortcuts.slice(0, 6);
    saveShortcuts(defaultShortcuts);
    setIsEditing(false);
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="fixed top-20 right-4 z-40 w-80 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Quick Shortcuts
        </h3>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            title={isEditing ? 'Done Editing' : 'Edit Shortcuts'}
          >
            {isEditing ? <EyeIcon className="w-5 h-5" /> : <PencilIcon className="w-5 h-5" />}
          </button>
          <button
            onClick={onToggle}
            className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <ArrowsRightLeftIcon className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Shortcuts Grid */}
      <div className="p-4">
        <div className="grid grid-cols-3 gap-3">
          <AnimatePresence>
            {shortcuts.map((shortcut) => {
              const IconComponent = shortcut.icon;
              return (
                <motion.div
                  key={shortcut.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative group"
                  draggable={isEditing}
                  onDragStart={(e) => handleDragStart(e, shortcut)}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, shortcut)}
                >
                  <button
                    onClick={shortcut.action}
                    disabled={isEditing}
                    className={`w-full aspect-square rounded-xl ${getButtonVariant(shortcut.color)} text-white p-3 flex flex-col items-center justify-center space-y-1 shadow-lg hover:shadow-xl transition-all duration-200 ${
                      isEditing ? 'cursor-move' : 'cursor-pointer'
                    }`}
                  >
                    <IconComponent className="w-6 h-6" />
                    <span className="text-xs font-medium text-center leading-tight">
                      {shortcut.name}
                    </span>
                  </button>

                  {/* Remove button (only visible in edit mode) */}
                  {isEditing && (
                    <button
                    onClick={() => removeShortcut(shortcut.id)}
                    className="absolute -top-2 -right-2 w-6 h-6 bg-error text-white rounded-full flex items-center justify-center shadow-lg hover:bg-error/90 transition-colors"
                  >
                    <TrashIcon className="w-3 h-3" />
                  </button>
                  )}
                </motion.div>
              );
            })}

            {/* Add shortcut button */}
            {isEditing && shortcuts.length < 12 && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={() => setShowAddModal(true)}
                className="aspect-square rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 text-gray-400 dark:text-gray-500 hover:border-gray-400 dark:hover:border-gray-500 hover:text-gray-500 dark:hover:text-gray-400 flex items-center justify-center transition-colors"
              >
                <PlusIcon className="w-8 h-8" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Edit mode actions */}
        {isEditing && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 flex justify-between"
          >
            <button
              onClick={resetToDefault}
              className="px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
            >
              Reset to Default
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className={`px-4 py-2 ${getButtonVariant('primary')} text-white text-sm rounded-lg transition-colors`}
            >
              Done
            </button>
          </motion.div>
        )}
      </div>

      {/* Add Shortcut Modal */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            onClick={() => setShowAddModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 w-96 max-h-96 overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Add Shortcut
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {availableShortcuts
                  .filter(shortcut => !shortcuts.find(s => s.id === shortcut.id))
                  .map((shortcut) => {
                    const IconComponent = shortcut.icon;
                    return (
                      <button
                        key={shortcut.id}
                        onClick={() => addShortcut(shortcut)}
                        className={`p-3 rounded-lg ${getButtonVariant(shortcut.color)} text-white flex flex-col items-center space-y-2 hover:opacity-90 transition-opacity`}
                      >
                        <IconComponent className="w-6 h-6" />
                        <span className="text-sm font-medium">{shortcut.name}</span>
                      </button>
                    );
                  })}
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="mt-4 w-full px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ShortcutsPanel;
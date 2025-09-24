import React, { createContext, useContext, useState } from 'react';

const ModalContext = createContext();

export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return context;
};

export const ModalProvider = ({ children }) => {
  const [modals, setModals] = useState({
    servicesPopup: false,
    affiliateProgramPopup: false,
    // Add more modals as needed
  });

  const openModal = (modalName) => {
    setModals(prev => ({
      ...prev,
      [modalName]: true
    }));
  };

  const closeModal = (modalName) => {
    setModals(prev => ({
      ...prev,
      [modalName]: false
    }));
  };

  const closeAllModals = () => {
    setModals(prev => {
      const newModals = {};
      Object.keys(prev).forEach(key => {
        newModals[key] = false;
      });
      return newModals;
    });
  };

  const isModalOpen = (modalName) => {
    return modals[modalName] || false;
  };

  const value = {
    modals,
    openModal,
    closeModal,
    closeAllModals,
    isModalOpen
  };

  return (
    <ModalContext.Provider value={value}>
      {children}
    </ModalContext.Provider>
  );
};

export default ModalContext;
"use client";
import React, { createContext, useContext, useState, ReactNode } from "react";

export const MainContext = createContext(undefined);

export default function MainContextProvider({ children }) {
  const [openModalName, setOpenModalName] = useState(null);
  const [modalPayload, setModalPayload] = useState({});
  const [error, setError] = useState(null);

  const useModal = (modalName, payload) => {
    setModalPayload(payload);
    setOpenModalName(modalName);
  };

  return (
    <MainContext.Provider value={{ modalPayload, useModal, openModalName, setOpenModalName, error, setError }}>
      {children}
    </MainContext.Provider>
  );
}

export const useMainContext = () => {
  const context = useContext(MainContext);
  if (!context) {
    throw new Error("useMainContext must be used within a MainContextProvider");
  }
  return context;
};

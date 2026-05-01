"use client";
import React, { createContext, useContext, useState, ReactNode } from "react";

interface VisibleContextProps {
  visible: boolean;
  setVisible: (visible: boolean) => void;
}

const VisibleContext = createContext<VisibleContextProps | undefined>(
  undefined
);

export const VisibleProvider = ({ children }: { children: ReactNode }) => {
  const [visible, setVisible] = useState(false);

  return (
    <VisibleContext.Provider value={{ visible, setVisible }}>
      {children}
    </VisibleContext.Provider>
  );
};

export const useVisible = () => {
  const context = useContext(VisibleContext);
  if (!context) {
    throw new Error("useVisible must be used within a VisibleProvider");
  }
  return context;
};

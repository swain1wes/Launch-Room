"use client";

import { useEffect } from "react";

interface SlidePanelProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export function SlidePanel({ open, onClose, children }: SlidePanelProps) {
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-[2px] transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />
      <div
        className={`fixed right-0 top-0 z-50 h-full w-[500px] bg-[#0a0e17] border-l border-gray-800/80 flex flex-col transition-transform duration-350 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {children}
      </div>
    </>
  );
}

"use client";

import { useState, useEffect, useCallback } from "react";
import { Smartphone, Copy, Check, X, QrCode } from "lucide-react";
import QRCode from "react-qr-code";

interface UpiButtonProps {
  toName: string;
  amount: number;
  upiId: string;
  upiUrl: string;
}

export function UpiButton({ toName, amount, upiId, upiUrl }: UpiButtonProps) {
  const [showModal, setShowModal] = useState(false);
  const [copied, setCopied] = useState(false);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [showModal]);

  // Close on Escape key
  const handleKey = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") setShowModal(false);
  }, []);
  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleKey]);

  function handleClick() {
    // Mobile: any touch device or narrow UA
    const isMobile =
      /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
      navigator.maxTouchPoints > 1;

    if (isMobile) {
      window.location.href = upiUrl;
    } else {
      setShowModal(true);
    }
  }

  function copyUpiId() {
    navigator.clipboard.writeText(upiId).catch(() => {
      // Fallback for browsers that don't support clipboard API
      const el = document.createElement("textarea");
      el.value = upiId;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    });
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <>
      {/* Trigger button */}
      <button
        onClick={handleClick}
        className="inline-flex items-center gap-1 mt-1 bg-indigo-600 text-white text-[10px] font-semibold rounded-lg px-2.5 py-1 hover:bg-indigo-700 active:scale-95 transition-all"
      >
        <Smartphone className="w-3 h-3" />
        Pay via UPI
      </button>

      {/* Modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setShowModal(false)}
        >
          <div
            className="relative bg-white rounded-3xl shadow-2xl w-full max-w-sm p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4 text-zinc-500" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-indigo-50 flex items-center justify-center">
                <QrCode className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <h3 className="text-base font-bold text-zinc-900">Pay via UPI</h3>
                <p className="text-xs text-zinc-400">to {toName}</p>
              </div>
            </div>

            {/* Amount */}
            <div className="text-center mb-6">
              <p className="text-4xl font-bold text-zinc-900 tracking-tight">
                ₹{amount.toLocaleString("en-IN")}
              </p>
            </div>

            {/* QR code */}
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-white rounded-2xl border-2 border-zinc-100 shadow-sm">
                <QRCode
                  value={upiUrl}
                  size={160}
                  fgColor="#1e1b4b"
                  bgColor="#ffffff"
                />
              </div>
            </div>

            {/* UPI ID row */}
            <div className="flex items-center gap-3 bg-zinc-50 border border-zinc-100 rounded-2xl px-4 py-3 mb-4">
              <div className="flex-1 min-w-0">
                <p className="text-[10px] text-zinc-400 uppercase tracking-wider font-semibold mb-0.5">
                  UPI ID
                </p>
                <p className="text-sm font-mono font-medium text-zinc-800 truncate">
                  {upiId}
                </p>
              </div>
              <button
                onClick={copyUpiId}
                className={`flex items-center gap-1.5 text-xs font-semibold rounded-xl px-3 py-1.5 transition-all shrink-0 ${
                  copied
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-white border border-zinc-200 text-zinc-600 hover:border-indigo-300 hover:text-indigo-600"
                }`}
              >
                {copied ? (
                  <><Check className="w-3.5 h-3.5" /> Copied</>
                ) : (
                  <><Copy className="w-3.5 h-3.5" /> Copy</>
                )}
              </button>
            </div>

            {/* Open on phone message */}
            <div className="flex items-start gap-3 bg-indigo-50 border border-indigo-100 rounded-2xl px-4 py-3">
              <Smartphone className="w-4 h-4 text-indigo-500 mt-0.5 shrink-0" />
              <p className="text-xs text-indigo-700 leading-relaxed">
                Scan the QR code with any UPI app, or{" "}
                <strong>open this page on your phone</strong> to pay directly via
                GPay, PhonePe, Paytm, etc.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

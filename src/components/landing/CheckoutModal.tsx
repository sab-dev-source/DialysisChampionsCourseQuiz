"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useAuth, LearningTrack } from "@/lib/auth-context";
import { useRouter } from "next/navigation";

type CheckoutModalProps = {
  isOpen: boolean;
  onClose: () => void;
  initialTrack: LearningTrack;
};

const TRACK_DETAILS: Record<LearningTrack, { name: string; price: number; xp: number; features: string[] }> = {
  none: {
    name: "No Access",
    price: 0,
    xp: 0,
    features: [],
  },
  video: {
    name: "Video & Assessment",
    price: 49,
    xp: 500,
    features: ["4 full video courses", "40+ video lessons", "Knowledge check quizzes", "Progress tracking & XP", "Basic completion badge"],
  },
  audio: {
    name: "Audio Learning",
    price: 29,
    xp: 250,
    features: ["Full audio course", "On-the-go listening", "Speed control + transcripts", "Audio-only certificate"],
  },
  ebook: {
    name: "Clinical Handbook",
    price: 19,
    xp: 100,
    features: ["Digital PDF handbook", "Offline reference guide", "Updated annually"],
  },
  bundle: {
    name: "Master Clinician Bundle",
    price: 79,
    xp: 1000,
    features: ["Everything in all tracks", "Video + Audio + Handbook", "2× XP multiplier", "Priority certificate", "Early access to new content"],
  },
};

export function CheckoutModal({ isOpen, onClose, initialTrack }: CheckoutModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedTrack, setSelectedTrack] = useState<LearningTrack>(initialTrack);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const { simulateCheckout } = useAuth();
  const router = useRouter();

  // Reset modal state when opened
  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setSelectedTrack(initialTrack);
      setName("");
      setEmail("");
    }
  }, [isOpen, initialTrack]);

  // Handle processing step
  useEffect(() => {
    if (step === 2) {
      const timer = setTimeout(() => {
        simulateCheckout(name, email, selectedTrack);
        setStep(3);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [step, name, email, selectedTrack, simulateCheckout]);

  if (!isOpen) return null;

  const track = TRACK_DETAILS[selectedTrack];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <AnimatePresence mode="wait">
        <motion.div
          key="modal-content"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/10 bg-[#0d1f35] p-8 shadow-2xl"
        >
          {/* Close button - only on step 1 */}
          {step === 1 && (
            <button
              onClick={onClose}
              className="absolute right-6 top-6 text-slate-400 hover:text-white transition-colors"
              aria-label="Close modal"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col gap-6"
              >
                <div>
                  <h2 className="text-2xl font-bold text-white">Complete Your Order</h2>
                  <p className="text-slate-400 mt-1">Select a track and enter your details to get started.</p>
                </div>

                {/* Track Selector Tabs */}
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(TRACK_DETAILS) as LearningTrack[]).map((t) => (
                    <button
                      key={t}
                      onClick={() => setSelectedTrack(t)}
                      className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                        selectedTrack === t
                          ? "bg-teal-500 text-white"
                          : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {TRACK_DETAILS[t].name}
                    </button>
                  ))}
                </div>

                {/* Order Summary */}
                <div className="rounded-xl bg-white/5 border border-white/10 p-5">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                    <div>
                      <h3 className="font-semibold text-white">{track.name}</h3>
                      <p className="text-sm text-slate-400">Lifetime access</p>
                    </div>
                    <div className="text-2xl font-bold text-white">${track.price}</div>
                  </div>
                  <ul className="space-y-2">
                    {track.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-slate-300">
                        <svg className="h-4 w-4 text-teal-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Form */}
                <div className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-1">
                      Full Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Dr. Sarah Mitchell"
                      className="w-full rounded-lg border border-white/10 bg-black/20 px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-1">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="sarah.mitchell@example.com"
                      className="w-full rounded-lg border border-white/10 bg-black/20 px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      if (name.trim() && email.trim()) {
                        setStep(2);
                      }
                    }}
                    disabled={!name.trim() || !email.trim()}
                    className="w-full rounded-lg bg-teal-500 px-4 py-3 font-semibold text-white transition-colors hover:bg-teal-400 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Complete Purchase — ${track.price}
                  </button>
                  <div className="mt-4 text-center">
                    <button
                      onClick={onClose}
                      className="text-sm text-slate-400 hover:text-white transition-colors"
                    >
                      Cancel and return to site
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-12"
              >
                <div className="relative h-16 w-16 mb-6">
                  <motion.div
                    className="absolute inset-0 rounded-full border-4 border-teal-500/20"
                  />
                  <motion.div
                    className="absolute inset-0 rounded-full border-4 border-teal-500 border-t-transparent"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Processing your payment...</h3>
                <p className="text-slate-400">Securely completing your transaction.</p>
                
                {/* Fake progress bar */}
                <div className="mt-8 h-2 w-full max-w-xs overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                    className="h-full bg-teal-500"
                  />
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step-3"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", damping: 20, stiffness: 300 }}
                className="flex flex-col items-center text-center pt-8 pb-4"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 12, stiffness: 200, delay: 0.2 }}
                  className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-500/20 text-green-400"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </motion.div>
                
                <h2 className="text-3xl font-bold text-white mb-3">Welcome to Dialysis Academy! 🎉</h2>
                <p className="text-lg text-slate-300 mb-2">
                  Your <span className="font-semibold text-white">{track.name}</span> has been unlocked.
                </p>
                <p className="text-sm text-slate-400 mb-8">
                  We've sent a confirmation to <span className="text-white">{email}</span>
                </p>

                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="mb-8 inline-flex items-center gap-2 rounded-full bg-amber-500/10 px-4 py-2 text-amber-400 border border-amber-500/20"
                >
                  <span className="text-xl">⭐</span>
                  <span className="font-semibold">+{track.xp} XP Earned!</span>
                </motion.div>

                <button
                  onClick={() => {
                    onClose();
                    router.push("/courses");
                  }}
                  className="w-full rounded-lg bg-teal-500 px-6 py-4 text-lg font-semibold text-white transition-colors hover:bg-teal-400"
                >
                  Enter the Platform →
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import { LearningTrack } from "@/lib/auth-context";
import { CheckoutModal } from "./CheckoutModal";

export function LandingPage() {
  const [showModal, setShowModal] = useState(false);
  const [selectedTrack, setSelectedTrack] = useState<LearningTrack>("bundle");

  const openCheckout = (track: LearningTrack) => {
    setSelectedTrack(track);
    setShowModal(true);
  };

  return (
    <div className="min-h-screen bg-[#060d1a] text-slate-300 font-sans selection:bg-teal-500/30">
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes pulse-slow {
          0%, 100% { transform: scale(1) translate(0, 0); opacity: 0.5; }
          50% { transform: scale(1.1) translate(2%, 2%); opacity: 0.7; }
        }
        .animate-pulse-slow {
          animation: pulse-slow 10s ease-in-out infinite;
        }
      `}} />

      {/* 1. Navigation Bar */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#0a1628]/80 backdrop-blur-xl transition-all duration-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#hero" className="flex items-center gap-2 transition-opacity hover:opacity-80 text-white font-bold text-xl tracking-tight">
            <svg className="w-8 h-8 text-teal-500" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 12l10 10 10-10L12 2zm0 4.8l5.2 5.2-5.2 5.2-5.2-5.2L12 6.8z" />
            </svg>
            Dialysis Academy
          </a>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
              Log in
            </Link>
            <button
              onClick={() => openCheckout("bundle")}
              className="rounded-full bg-teal-500 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-400"
            >
              Get Access
            </button>
          </div>
        </div>
      </nav>

      {/* 2. Hero Section */}
      <section id="hero" className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#060d1a] pt-20 text-center">
        {/* Animated Background */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-[20%] -left-[10%] h-[600px] w-[600px] rounded-full bg-teal-500/20 blur-[120px] animate-pulse-slow" />
          <div className="absolute top-[20%] -right-[10%] h-[500px] w-[500px] rounded-full bg-amber-500/20 blur-[100px] animate-pulse-slow" style={{ animationDelay: '2s' }} />
          <div className="absolute -bottom-[20%] left-[20%] h-[700px] w-[700px] rounded-full bg-blue-500/20 blur-[120px] animate-pulse-slow" style={{ animationDelay: '4s' }} />
        </div>

        <div className="relative z-10 flex flex-col items-center px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-slate-300 backdrop-blur-md"
          >
            <span>🏆 Trusted by 2,400+ Healthcare Professionals</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6 text-5xl font-extrabold tracking-tight text-white md:text-7xl lg:text-8xl"
          >
            Master <span className="bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">Dialysis Care.</span><br />
            Advance Your Clinical Career.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-10 max-w-2xl text-lg text-slate-400 md:text-xl"
          >
            The only platform built by a nephrology specialist — combining video lessons, audio learning, and clinical handbooks into one curriculum.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <a
              href="#pricing"
              className="rounded-full bg-teal-500 px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-teal-400 text-center"
            >
              Choose Your Learning Track
            </a>
            <a
              href="#features"
              className="rounded-full border border-white/20 px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-white/5 text-center"
            >
              Preview Curriculum
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="absolute bottom-10 z-10 hidden md:flex items-center justify-center gap-8 w-full"
        >
          {["4 Complete Courses", "40+ Video Lessons", "CEU-Ready Content"].map((stat, i) => (
            <div key={i} className="flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-4 py-2 backdrop-blur-md">
              <div className="h-2 w-2 rounded-full bg-teal-500" />
              <span className="text-sm font-medium text-slate-300">{stat}</span>
            </div>
          ))}
        </motion.div>
      </section>

      {/* 3. Who It's For Section */}
      <section className="bg-[#0a1628] py-24 px-6 relative z-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <span className="text-sm font-bold tracking-widest text-teal-500 uppercase">DESIGNED FOR</span>
            <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">Built for Every Stage of Your Dialysis Career</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "🏥", title: "Dialysis Nurses", desc: "Master clinical protocols, patient assessment, and access management" },
              { icon: "⚙️", title: "Dialysis Technicians", desc: "Understand machine operations, troubleshooting, and safety procedures" },
              { icon: "🎓", title: "Medical Students & Residents", desc: "Build foundational knowledge in nephrology and renal replacement therapy" },
              { icon: "👔", title: "Clinic Directors", desc: "Train your entire team with standardised, evidence-based curriculum" }
            ].map((audience, i) => (
              <div key={i} className="group rounded-2xl bg-white/5 border border-white/10 p-6 transition-all hover:bg-white/10 hover:-translate-y-1">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800 text-2xl group-hover:scale-110 transition-transform">
                  {audience.icon}
                </div>
                <h3 className="mb-2 text-xl font-semibold text-white">{audience.title}</h3>
                <p className="text-sm text-slate-400">{audience.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Features Section */}
      <section id="features" className="bg-[#060d1a] py-24 px-6 relative z-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold text-white md:text-4xl">Everything You Need to Excel in Dialysis Care</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "🎬", title: "Video Lessons", desc: "Expert-narrated HD video modules covering every aspect of dialysis care" },
              { icon: "✅", title: "Knowledge Checks", desc: "Immediate feedback with clinical explanations after every question" },
              { icon: "🎧", title: "Audio Learning", desc: "Full course as podcast-style audio — learn during commutes or rounds" },
              { icon: "📖", title: "Clinical Handbook", desc: "Comprehensive reference material you can use on the ward" },
              { icon: "📊", title: "Progress Tracking", desc: "XP system, streaks, and achievement badges to keep you motivated" },
              { icon: "🏅", title: "Completion Certificate", desc: "Verifiable certificate of completion for your CPD portfolio" }
            ].map((feature, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex-shrink-0 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-500/10 text-teal-400 text-2xl border border-teal-500/20">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="mb-2 text-lg font-semibold text-white">{feature.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Author Section */}
      <section className="bg-[#0a1628] py-24 px-6 relative z-10">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="flex justify-center lg:justify-end">
              <div className="relative h-80 w-80 rounded-full bg-gradient-to-tr from-teal-500 to-blue-600 p-2">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-[#0a1628] border-4 border-[#0a1628]">
                  <span className="text-6xl font-bold text-white tracking-tighter">SM</span>
                </div>
                {/* Floating badges */}
                <div className="absolute -bottom-4 -left-4 rounded-xl bg-[#0d1f35] border border-white/10 px-4 py-2 shadow-xl">
                  <span className="block text-xl font-bold text-white">18+</span>
                  <span className="text-xs font-medium text-slate-400 uppercase">Years Clinical Experience</span>
                </div>
                <div className="absolute top-10 -right-8 rounded-xl bg-[#0d1f35] border border-white/10 px-4 py-2 shadow-xl">
                  <span className="block font-bold text-white">CNN</span>
                  <span className="text-xs font-medium text-slate-400 uppercase">Board Certified</span>
                </div>
              </div>
            </div>

            <div>
              <span className="mb-4 inline-block text-sm font-bold tracking-widest text-amber-500 uppercase">COURSE DESIGNER</span>
              <h2 className="mb-2 text-3xl font-bold text-white md:text-4xl">Dr. Sarah Mitchell, RN, MSc, CNN</h2>
              <p className="mb-6 text-lg font-medium text-teal-400">Board-Certified Nephrology Nurse</p>
              <p className="mb-8 text-slate-400 leading-relaxed text-lg">
                With over 18 years of clinical experience in acute and chronic dialysis care, Dr. Mitchell has trained more than 3,000 healthcare professionals across the UK and Middle East. Her curriculum is based on real-world clinical scenarios drawn from her practice at leading nephrology centres.
              </p>
              
              <div className="space-y-4">
                <h4 className="font-semibold text-white text-sm uppercase tracking-wider">Published Clinical Resources:</h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-xl">📗</span>
                    <span className="text-slate-300">"Dialysis Nursing: A Practical Guide" <span className="text-slate-500 text-sm">(2nd Edition, 2022)</span></span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-xl">📙</span>
                    <span className="text-slate-300">"Vascular Access Mastery for Dialysis Nurses" <span className="text-slate-500 text-sm">(2023)</span></span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-xl">📘</span>
                    <span className="text-slate-300">"Understanding Renal Replacement Therapy" <span className="text-slate-500 text-sm">(2021)</span></span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Pricing Section */}
      <section id="pricing" className="bg-[#060d1a] py-24 px-6 relative z-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">Choose Your Learning Track</h2>
            <p className="text-xl text-slate-400">One-time payment. Lifetime access. Start learning today.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="flex flex-col rounded-3xl bg-white/5 border border-white/10 p-8 hover:bg-white/[0.07] transition-colors">
              <div className="mb-6 text-3xl">🎬</div>
              <h3 className="mb-2 text-xl font-bold text-white">Video & Assessment</h3>
              <div className="mb-6 text-4xl font-extrabold text-white">$49</div>
              <ul className="mb-8 flex-1 space-y-4">
                {["4 full video courses", "40+ video lessons", "Knowledge check quizzes", "Progress tracking & XP", "Basic completion badge"].map((f, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-300">
                    <span className="text-teal-500">✅</span> <span>{f}</span>
                  </li>
                ))}
              </ul>
              <button onClick={() => openCheckout("video")} className="w-full rounded-xl bg-white/10 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/20">
                Get Access
              </button>
            </div>

            {/* Card 2 */}
            <div className="flex flex-col rounded-3xl bg-white/5 border border-white/10 p-8 hover:bg-white/[0.07] transition-colors">
              <div className="mb-6 text-3xl">🎧</div>
              <h3 className="mb-2 text-xl font-bold text-white">Audio Learning</h3>
              <div className="mb-6 text-4xl font-extrabold text-white">$29</div>
              <ul className="mb-8 flex-1 space-y-4">
                {["Full audio course", "On-the-go listening", "Speed control + transcripts", "Audio-only certificate"].map((f, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-300">
                    <span className="text-teal-500">✅</span> <span>{f}</span>
                  </li>
                ))}
              </ul>
              <button onClick={() => openCheckout("audio")} className="w-full rounded-xl bg-white/10 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/20">
                Get Access
              </button>
            </div>

            {/* Card 3 */}
            <div className="flex flex-col rounded-3xl bg-white/5 border border-white/10 p-8 hover:bg-white/[0.07] transition-colors">
              <div className="mb-6 text-3xl">📖</div>
              <h3 className="mb-2 text-xl font-bold text-white">Clinical Handbook</h3>
              <div className="mb-6 text-4xl font-extrabold text-white">$19</div>
              <ul className="mb-8 flex-1 space-y-4">
                {["Digital PDF handbook", "Offline reference guide", "Updated annually"].map((f, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-300">
                    <span className="text-teal-500">✅</span> <span>{f}</span>
                  </li>
                ))}
              </ul>
              <button onClick={() => openCheckout("ebook")} className="w-full rounded-xl bg-white/10 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/20">
                Get Access
              </button>
            </div>

            {/* Card 4 - Master Bundle */}
            <div className="relative flex flex-col rounded-3xl bg-gradient-to-b from-teal-500/20 to-teal-500/5 border-2 border-teal-500/60 p-8 transform md:-translate-y-4 shadow-2xl shadow-teal-500/10">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-teal-500 px-4 py-1 text-xs font-bold uppercase tracking-wider text-white">
                Most Popular
              </div>
              <div className="mb-6 text-3xl">🏆</div>
              <h3 className="mb-2 text-xl font-bold text-white">Master Clinician Bundle</h3>
              <div className="mb-6 text-4xl font-extrabold text-white">$79</div>
              <ul className="mb-8 flex-1 space-y-4">
                {["Everything in all tracks", "Video + Audio + Handbook", "2× XP multiplier", "Priority certificate", "Early access to new content"].map((f, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-200">
                    <span className="text-teal-400">✅</span> <span className="font-medium">{f}</span>
                  </li>
                ))}
              </ul>
              <button onClick={() => openCheckout("bundle")} className="w-full rounded-xl bg-teal-500 px-6 py-4 font-bold text-white transition-colors hover:bg-teal-400 shadow-lg shadow-teal-500/25">
                Get Access
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Testimonials Section */}
      <section className="bg-[#0a1628] py-24 px-6 relative z-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold text-white md:text-4xl">What Healthcare Professionals Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                text: "This course transformed how I approach vascular access complications. The clinical insights are genuinely practice-changing.",
                author: "Sarah T.",
                role: "Dialysis Nurse, Dubai"
              },
              {
                text: "I passed my CNN certification on the first attempt after completing this curriculum. The quiz engine alone is worth the price.",
                author: "James M.",
                role: "Nephrology Fellow, London"
              },
              {
                text: "We enrolled our entire team of 12 technicians. The standardized training improved our audit scores significantly.",
                author: "Dr. Khalid R.",
                role: "Clinic Director, Riyadh"
              }
            ].map((testimonial, i) => (
              <div key={i} className="rounded-3xl bg-white/5 border border-white/10 p-8 flex flex-col">
                <div className="mb-6 text-amber-400 text-xl flex gap-1">⭐⭐⭐⭐⭐</div>
                <p className="mb-8 flex-1 text-slate-300 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold text-white">{testimonial.author}</p>
                  <p className="text-sm text-slate-400">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Final CTA Section */}
      <section className="bg-gradient-to-b from-teal-500/20 to-[#060d1a] py-24 px-6 text-center relative z-10">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-4xl font-bold text-white md:text-5xl">Start Your Clinical Learning Journey Today</h2>
          <button
            onClick={() => openCheckout("bundle")}
            className="mb-6 rounded-full bg-teal-500 px-10 py-5 text-xl font-bold text-white transition-all hover:bg-teal-400 hover:scale-105 shadow-xl shadow-teal-500/20"
          >
            Get Instant Access
          </button>
          <p className="text-sm font-medium text-slate-400">
            One-time payment • Lifetime access • No subscription
          </p>
        </div>
      </section>

      {/* 9. Footer */}
      <footer className="border-t border-white/10 bg-[#060d1a] py-12 px-6 text-center text-sm text-slate-500">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-2 text-white font-semibold">
            <svg className="w-5 h-5 text-teal-500" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 12l10 10 10-10L12 2zm0 4.8l5.2 5.2-5.2 5.2-5.2-5.2L12 6.8z" />
            </svg>
            Dialysis Academy
          </div>
          <p>© {new Date().getFullYear()} Dialysis Academy. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </footer>

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        initialTrack={selectedTrack}
      />
    </div>
  );
}

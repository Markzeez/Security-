import { useNavigate } from 'react-router-dom';
import React from 'react';
import ScrollingText from './ScrollingText';

function Hero() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen overflow-hidden bg-primary text-white">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden">
        {/* BACKGROUND GLOW */}
        <div className="absolute inset-0">
          <div className="absolute -left-30 -top-25 h-75 w-75 rounded-full bg-blue-600/30 blur-3xl" />

          <div className="absolute -right-25 top-25 h-87.5 w-87.5 rounded-full bg-cyan-500/20 blur-3xl" />

          <div className="absolute -bottom-30 left-1/2 h-80 w-[320px] -translate-x-1/2 rounded-full bg-indigo-700/20 blur-3xl" />
        </div>

        <div className="relative mx-auto flex min-h-[90vh] max-w-7xl flex-col items-center justify-center px-5 py-20 text-center sm:px-8 lg:px-12">
          {/* SMALL BADGE */}
          <div className="mb-6 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs tracking-wide text-gray-300 backdrop-blur-md sm:text-sm">
            Trusted Security Infrastructure Platform
          </div>

          {/* HEADING */}
          <h1 className="max-w-4xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl lg:text-6xl">
            Strengthen Your
            <span className="bg-linear-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent">
              {' '}
              Community Security
            </span>{' '}
            Infrastructure
          </h1>

          {/* DESCRIPTION */}
          <p className="mt-6 max-w-3xl text-sm leading-7 text-gray-400 sm:text-base md:text-lg">
            Manage security levies, verify residents, and maintain full
            visibility of community protection systems — all in one trusted
            platform built for safety, accountability, and peace of mind.
          </p>

          {/* BUTTONS */}
          <div className="mt-10 flex w-full flex-col gap-4 sm:w-auto sm:flex-row sm:items-center mb-10">
            <button
              onClick={() => navigate('/register')}
              className="w-37.5 h-12 rounded-full bg-white p-3 text-base font-semibold  text-black transition-all duration-300 hover:scale-105 hover:bg-gray-400"
            >
              Get Started
            </button>

            <button
              onClick={() => navigate('/renew')}
              className="w-37.5 h-12 rounded-full border border-white/10 bg-white/5  p-3 text-base font-medium text-white transition-all duration-300  hover:scale-105 hover:bg-white/40"
            >
              Book Demo
            </button>
          </div>
{/*           
          <div className="mb-6 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs tracking-wide text-gray-300 backdrop-blur-md sm:text-sm">
            Trusted Security Infrastructure Platform
          </div> */}
        </div>
      </section>
      <ScrollingText/>
    </div>
  );
}

export default Hero;

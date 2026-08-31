import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.jpeg";
import pnf from "../assets/pnf.mp4";

function PNF() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-white text-[#111111]">
      {/* Subtle red glow, kept quiet */}
      <div
        className="pointer-events-none absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full opacity-[0.06] blur-[100px]"
        style={{ background: "#C51F32" }}
      />

      {/* Header */}
      <header className="relative z-10 border-b border-gray-200 px-6 py-6 sm:px-10">
        <Link to="/dashboard">
          <img src={logo} alt="4U Solutions" className="h-12 w-auto object-contain" />
        </Link>
      </header>

      {/* Body */}
      <main className="relative z-10 mx-auto grid w-full max-w-5xl flex-1 grid-cols-1 items-center gap-10 px-6 py-16 sm:px-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <span className="text-sm font-medium text-[#C51F32]">404</span>

          <h1 className="mt-4 max-w-xl text-4xl font-semibold leading-[1.15] tracking-tight text-[#111111] sm:text-5xl">
            This page moved, or never existed.
          </h1>

          <div className="mt-6 h-1 w-14 rounded-full bg-[#C51F32]" />

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-500">
            The link you followed may be outdated, or the page may have been
            renamed. Check the address, or head back to the dashboard.
          </p>

          <Link
            to="/dashboard"
            className="mt-10 inline-flex w-fit items-center gap-2 rounded-lg bg-[#C51F32] px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-[#a81a2a]"
          >
            Back to dashboard
          </Link>
        </div>

        <video
          src={pnf}
          autoPlay
          loop
          muted
          playsInline
          className="w-full max-w-md justify-self-center rounded-2xl lg:justify-self-end"
        />
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-gray-200 px-6 py-5 sm:px-10">
        <p className="text-xs font-medium text-[#C51F32]">4U Solutions</p>
        <p className="mt-1 text-xs text-gray-500">
          © {new Date().getFullYear()} 4U Solutions. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default PNF;
import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ShieldCheck,
  Building2,
  Radar,
  UserCog,
  IndianRupee,
  PackageSearch,
  Handshake,
  User,
  Fingerprint,
  Mail,
  Lock,
} from "lucide-react";

const ROLE_CONFIG = {
  SUPER_ADMIN: {
    label: "Super Admin",
    description: "Full system oversight across every branch, module, and user.",
    icon: ShieldCheck,
    accent: "#C51F32",
    variants: {
      initial: { opacity: 0, scale: 0.9 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.95 },
      transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
    },
    ring: true,
  },
  BRANCH_MANAGER: {
    label: "Branch Manager",
    description: "Oversee day-to-day operations, staffing, and performance.",
    icon: Building2,
    accent: "#C51F32",
    variants: {
      initial: { opacity: 0, x: -20 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: 20 },
      transition: { duration: 0.35, ease: "easeOut" },
    },
  },
  SUPERVISOR: {
    label: "Supervisor",
    description: "Track attendance, field activity, and team performance live.",
    icon: Radar,
    accent: "#C51F32",
    variants: {
      initial: { opacity: 0, scale: 0.92 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.92 },
      transition: { duration: 0.35, ease: "easeOut" },
    },
    pulse: true,
  },
  HR_EXECUTIVE: {
    label: "HR Executive",
    description: "Manage employee records, documents, and onboarding.",
    icon: UserCog,
    accent: "#C51F32",
    variants: {
      initial: { opacity: 0, y: 14 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -8 },
      transition: { duration: 0.35, ease: "easeOut" },
    },
  },
  PAYROLL_EXECUTIVE: {
    label: "Payroll Executive",
    description: "Process salaries, deductions, and statutory filings.",
    icon: IndianRupee,
    accent: "#C51F32",
    variants: {
      initial: { opacity: 0, y: 10 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -10 },
      transition: { duration: 0.35, ease: "easeOut" },
    },
    counter: true,
  },
  STORE_MANAGER: {
    label: "Store Manager",
    description: "Manage uniform issue, returns, and inventory.",
    icon: PackageSearch,
    accent: "#C51F32",
    variants: {
      initial: { opacity: 0, y: 18 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -12 },
      transition: { duration: 0.4, ease: [0.34, 1.3, 0.64, 1] },
    },
  },
  CLIENT: {
    label: "Client",
    description: "Review deployed staff, approve attendance, track history.",
    icon: Handshake,
    accent: "#C51F32",
    variants: {
      initial: { opacity: 0, scale: 0.94 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.96 },
      transition: { duration: 0.35, ease: "easeOut" },
    },
  },
  EMPLOYEE: {
    label: "Employee",
    description: "View your attendance, payslips, and profile.",
    icon: User,
    accent: "#9CA3AF",
    variants: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      transition: { duration: 0.25, ease: "easeOut" },
    },
  },
};

const DEFAULT_PANEL = {
  label: "Welcome to 4U HR",
  description: "Select your role to see how your workspace adapts.",
  icon: Fingerprint,
  accent: "#9CA3AF",
};

// ---------------------------------------------------------
// Animated counter used only for Payroll Executive
// ---------------------------------------------------------
function PayrollCounter({ reduceMotion }) {
  const [value, setValue] = useState(0);
  const target = 42850;

  React.useEffect(() => {
    if (reduceMotion) {
      setValue(target);
      return;
    }
    let frame;
    const start = performance.now();
    const duration = 650;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      setValue(Math.round(target * progress));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduceMotion]);

  return (
    <span className="font-mono text-2xl font-semibold text-[#C51F32]">
      ₹{value.toLocaleString("en-IN")}
    </span>
  );
}

// ---------------------------------------------------------
// Role showcase card — white, red accents, sits on black page
// ---------------------------------------------------------
function RoleShowcase({ role }) {
  const reduceMotion = useReducedMotion();
  const config = role ? ROLE_CONFIG[role] : null;
  const display = config || DEFAULT_PANEL;
  const Icon = display.icon;

  const variants =
    !config || reduceMotion
      ? {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          exit: { opacity: 0 },
          transition: { duration: 0.2 },
        }
      : config.variants;

  return (
    <div className="relative order-2 flex min-h-[320px] flex-col justify-center overflow-hidden rounded-2xl bg-white p-10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] lg:order-1 lg:min-h-0">
      {/* Fine top accent line */}
      <div className="absolute inset-x-0 top-0 h-[3px] bg-[#C51F32]" />

      {/* Reactive tint wash tied to the active role */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        animate={{
          background: `radial-gradient(circle at 25% 15%, ${display.accent}12, transparent 55%)`,
        }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      />

      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={role || "default"}
            initial={variants.initial}
            animate={variants.animate}
            exit={variants.exit}
            transition={variants.transition}
          >
            <div className="relative mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FDF1F3]">
              {config?.ring && !reduceMotion && (
                <motion.span
                  className="absolute inset-0 rounded-2xl"
                  style={{ boxShadow: `0 0 0 1px ${config.accent}40` }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: [0, 1, 0.5], scale: [0.8, 1.15, 1] }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                />
              )}

              {config?.pulse && !reduceMotion && (
                <motion.span
                  className="absolute inset-0 rounded-2xl"
                  style={{ border: `1px solid ${config.accent}` }}
                  initial={{ opacity: 0.6, scale: 1 }}
                  animate={{ opacity: 0, scale: 1.5 }}
                  transition={{
                    duration: 1.2,
                    ease: "easeOut",
                    repeat: Infinity,
                  }}
                />
              )}

              <Icon size={28} style={{ color: display.accent }} strokeWidth={1.75} />
            </div>

            <h2 className="text-3xl font-semibold tracking-tight text-[#111111]">
              {display.label}
            </h2>

            <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-gray-500">
              {display.description}
            </p>

            {config?.counter && (
              <div className="mt-6 border-t border-gray-100 pt-5">
                <PayrollCounter reduceMotion={reduceMotion} />
                <p className="mt-1 text-xs text-gray-400">
                  Sample monthly payout preview
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

// ---------------------------------------------------------
// LOGIN PAGE
// ---------------------------------------------------------
function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("");
  const reduceMotion = useReducedMotion();

  const handleLogin = (e) => {
    e.preventDefault();

    if (!role) {
      alert("Please select a role");
      return;
    }
    const dummyAuthData = {
      accessToken: "dummy-access-token-12345",

      user: {
        id: 1024,
        name: "Demo User",
        role: role,
      },
    };

    // Store dummy authentication data
    localStorage.setItem("auth", JSON.stringify(dummyAuthData));

    // Navigate to dashboard
    navigate("/dashboard");
  };

  const roleOptions = useMemo(
    () =>
      Object.entries(ROLE_CONFIG).map(([value, cfg]) => ({
        value,
        label: cfg.label,
      })),
    [],
  );

  const pageEntrance = reduceMotion
    ? { initial: { opacity: 1 }, animate: { opacity: 1 } }
    : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
      };

  return (
    <div
      className="flex min-h-screen items-center justify-center px-4 py-10"
      style={{
        background:
          "radial-gradient(circle at 20% 10%, #17181A 0%, #0B0B0C 55%, #000000 100%)",
      }}
    >
      <motion.div
        initial={pageEntrance.initial}
        animate={pageEntrance.animate}
        transition={pageEntrance.transition}
        className="grid w-full max-w-4xl grid-cols-1 items-stretch gap-6 lg:grid-cols-2"
      >
        {/* Role showcase card */}
        <RoleShowcase role={role} />

        {/* Login form card */}
        <div className="order-1 rounded-2xl bg-white p-8 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] lg:order-2 lg:p-10">
          {/* Logo / Title */}
          <div className="mb-9 text-center">
            <h1 className="text-3xl font-semibold tracking-tight text-[#111111]">
              4U HR
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              HR Management System
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Email
              </label>

              <div className="relative">
                <Mail
                  size={17}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 outline-none transition focus:border-[#C51F32] focus:bg-white focus:ring-4 focus:ring-[#C51F32]/10"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={17}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="password"
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 outline-none transition focus:border-[#C51F32] focus:bg-white focus:ring-4 focus:ring-[#C51F32]/10"
                />
              </div>
            </div>

            {/* Role */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Select Role
              </label>

              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-[#C51F32] focus:bg-white focus:ring-4 focus:ring-[#C51F32]/10"
              >
                <option value="">Select your role</option>

                {roleOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-b from-[#D4293F] to-[#B01C30] py-3.5 font-semibold text-white shadow-[0_10px_25px_-8px_rgba(197,31,50,0.55)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-8px_rgba(197,31,50,0.6)] active:translate-y-0 active:shadow-[0_6px_16px_-8px_rgba(197,31,50,0.5)]"
            >
              Login
            </button>
          </form>

          {/* Temporary UI note */}
          <p className="mt-6 text-center text-xs text-gray-400">
            Role selection is temporary for UI development
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default Login;
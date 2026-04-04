"use client";

import React, { useEffect, useRef, useState } from "react";
import { Eye, EyeOff, Globe, Home, Lock, Mail, Send } from "lucide-react";

interface LoginFormProps {
  onSubmit: (
    email: string,
    password: string,
    remember: boolean,
  ) => Promise<void> | void;
  error?: string | null;
  isSubmitting?: boolean;
  initialLogin?: string;
  initialPassword?: string;
}

interface VideoBackgroundProps {
  videoUrl: string;
}

interface FormInputProps {
  icon: React.ReactNode;
  type: string;
  placeholder: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
}

interface SocialButtonProps {
  icon: React.ReactNode;
  name: string;
  href?: string;
}

const FormInput: React.FC<FormInputProps> = ({
  icon,
  type,
  placeholder,
  value,
  onChange,
  required,
}) => {
  return (
    <div className="relative">
      <div className="absolute left-3 top-1/2 -translate-y-1/2">{icon}</div>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full rounded-xl border border-[#eadcc7]/70 bg-[#fffaf2]/78 py-2.5 pl-10 pr-3 text-[#3c2b18] placeholder-[#9f8d78] transition-colors focus:border-[#c89a63] focus:outline-none"
      />
    </div>
  );
};

const SocialButton: React.FC<SocialButtonProps> = ({ icon, name, href = "#" }) => {
  return (
    <a
      href={href}
      aria-label={name}
      className="flex items-center justify-center rounded-xl border border-[#eadcc7]/70 bg-[#fffaf2]/72 p-2 text-[#8e7250] transition-colors hover:bg-[#fff3df] hover:text-[#3c2b18]"
    >
      {icon}
    </a>
  );
};

const VideoBackground: React.FC<VideoBackgroundProps> = ({ videoUrl }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        return;
      });
    }
  }, []);

  return (
    <div className="absolute inset-0 h-full w-full overflow-hidden">
      <div className="absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(58,38,21,0.28),rgba(32,22,14,0.42))]" />
      <video
        ref={videoRef}
        className="absolute inset-0 h-auto min-h-full min-w-full w-auto object-cover"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={videoUrl} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

const LoginForm: React.FC<LoginFormProps> = ({
  onSubmit,
  error,
  isSubmitting = false,
  initialLogin = "",
  initialPassword = "",
}) => {
  const [email, setEmail] = useState(initialLogin);
  const [password, setPassword] = useState(initialPassword);
  const [showPassword, setShowPassword] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    setEmail(initialLogin);
  }, [initialLogin]);

  useEffect(() => {
    setPassword(initialPassword);
  }, [initialPassword]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    await onSubmit(email, password, false);

    if (!error) {
      setIsSuccess(true);
      window.setTimeout(() => setIsSuccess(false), 900);
    }
  };

  return (
    <div className="rounded-[1.75rem] border border-[#f1e4d1]/80 bg-[rgba(77,54,31,0.34)] p-8 backdrop-blur-md shadow-[0_24px_60px_rgba(83,59,31,0.18)]">
      <div className="mb-8 text-center">
        <h2 className="group relative mb-2 w-full max-w-none text-center text-3xl font-bold">
          <span className="absolute -inset-1 animate-pulse bg-gradient-to-r from-[#f7d8b3]/35 via-[#d6ae7a]/30 to-[#fff1d9]/30 blur-xl opacity-75 transition-all duration-500 group-hover:opacity-100" />
          <span className="relative block w-full text-center text-3xl font-bold text-[#fffaf3]">
            Yusha Admin
          </span>
          <span className="absolute -inset-0.5 bg-gradient-to-r from-[#d6ae7a]/20 to-[#fff1d9]/20 blur-sm opacity-0 transition-all duration-300 group-hover:opacity-100" />
        </h2>
        <p className="flex flex-col items-center space-y-1 text-[#fff2e2]">
          <span className="group relative cursor-default">
            <span className="absolute -inset-1 bg-gradient-to-r from-[#e0bf95]/20 to-[#fff0d2]/20 blur-sm opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </span>
          <div className="flex space-x-2 text-xs text-[#f0d2ac]/80">
            <span className="animate-pulse">🧸</span>
            <span className="animate-bounce">👟</span>
            <span className="animate-pulse">✨</span>
          </div>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <FormInput
          icon={<Mail className="text-[#9f8d78]" size={18} />}
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <div className="relative">
          <FormInput
            icon={<Lock className="text-[#9f8d78]" size={18} />}
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
          <button
            type="button"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9f8d78] transition-colors hover:text-[#3c2b18] focus:outline-none"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {error ? <p className="text-sm text-[#ffd7cf]">{error}</p> : null}

        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full rounded-xl py-3 font-medium text-white transition-all duration-200 ease-in-out hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-[#c89a63] focus:ring-opacity-50 disabled:cursor-not-allowed disabled:opacity-70 disabled:transform-none ${
            isSuccess ? "animate-success" : "bg-[#b68457] hover:bg-[#a97649]"
          } shadow-lg shadow-[#a97649]/20 hover:shadow-[#a97649]/35`}
        >
          {isSubmitting ? "Logging in..." : "Enter YushaGate"}
        </button>
      </form>

      <div className="mt-8">
        <div className="relative flex items-center justify-center">
          <div className="absolute w-full border-t border-[#eadcc7]/45" />
          <div className="relative bg-transparent px-4 text-sm text-[#f0d2ac]">
            quick access via
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          <SocialButton icon={<Globe size={18} />} name="Website" />
          <SocialButton icon={<Send size={18} />} name="Send" />
          <SocialButton icon={<Home size={18} />} name="Home" href="/" />
        </div>
      </div>
    </div>
  );
};

const LoginPage = {
  LoginForm,
  VideoBackground,
};

export default LoginPage;

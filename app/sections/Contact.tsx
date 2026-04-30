"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, Send, CheckCircle, AlertCircle } from "lucide-react";

type FormStatus = "idle" | "loading" | "success" | "error";

interface FormData {
  name: string;
  email: string;
  company: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const initialFormData: FormData = {
  name: "",
  email: "",
  company: "",
  message: "",
};

// Contact Info Item Component
interface ContactInfoItemProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
  delay?: number;
}

function ContactInfoItem({ icon, label, value, href, delay = 0 }: ContactInfoItemProps) {
  return (
    <motion.a
      href={href}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
      className="group flex items-center gap-4 p-4 rounded-xl transition-all duration-300 hover:bg-[#F2EDE5]"
    >
      <div
        className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-105"
        style={{
          backgroundColor: "rgba(124, 158, 138, 0.12)",
        }}
      >
        <span className="text-[#7C9E8A]">{icon}</span>
      </div>
      <div>
        <span
          className="text-xs tracking-wider uppercase block mb-0.5"
          style={{ color: "#6B6860", fontFamily: "var(--font-dm-sans)" }}
        >
          {label}
        </span>
        <span
          className="text-base font-medium text-[#1C1C1A] transition-colors duration-300 group-hover:text-[#7C9E8A]"
          style={{ fontFamily: "var(--font-dm-sans)" }}
        >
          {value}
        </span>
      </div>
    </motion.a>
  );
}

// Form Input Component
interface FormInputProps {
  id: string;
  name: string;
  type: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  error?: string;
  required?: boolean;
  isTextarea?: boolean;
}

function FormInput({
  id,
  name,
  type,
  label,
  placeholder,
  value,
  onChange,
  error,
  required,
  isTextarea,
}: FormInputProps) {
  const baseInputClasses = `
    w-full px-4 py-3.5 rounded-xl text-[#1C1C1A] placeholder:text-[#6B6860]/50
    transition-all duration-300 ease-out
    focus:outline-none focus:ring-2 focus:ring-[#7C9E8A]/30 focus:border-[#7C9E8A]
  `;

  const inputStyles = {
    backgroundColor: "#F2EDE5",
    border: `1px solid ${error ? "rgba(220, 38, 38, 0.3)" : "rgba(124, 158, 138, 0.15)"}`,
    fontFamily: "var(--font-dm-sans)",
  };

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block text-sm font-medium text-[#1C1C1A]/80"
        style={{ fontFamily: "var(--font-dm-sans)" }}
      >
        {label}
        {required && <span className="text-[#7C9E8A] ml-1">*</span>}
      </label>
      {isTextarea ? (
        <textarea
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          rows={5}
          className={`${baseInputClasses} resize-none`}
          style={inputStyles}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={baseInputClasses}
          style={inputStyles}
        />
      )}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-xs text-red-600"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

// Submit Button Component
interface SubmitButtonProps {
  status: FormStatus;
}

function SubmitButton({ status }: SubmitButtonProps) {
  const buttonText = {
    idle: "Send Message",
    loading: "Sending...",
    success: "Message Sent!",
    error: "Send Message",
  };

  return (
    <motion.button
      type="submit"
      disabled={status === "loading" || status === "success"}
      whileHover={{ scale: status === "idle" ? 1.02 : 1 }}
      whileTap={{ scale: status === "idle" ? 0.98 : 1 }}
      className={`
        w-full sm:w-auto inline-flex items-center justify-center gap-2
        px-8 py-4 rounded-full text-sm font-medium tracking-wide
        transition-all duration-300 ease-out
        ${status === "success"
          ? "bg-green-600 text-white cursor-default"
          : "bg-[#7C9E8A] text-white hover:bg-[#6a8a78] hover:shadow-lg hover:shadow-[#7C9E8A]/20"
        }
        disabled:opacity-70 disabled:cursor-not-allowed
      `}
      style={{ fontFamily: "var(--font-dm-sans)" }}
    >
      {status === "loading" && (
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        >
          <svg
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="60"
              strokeDashoffset="20"
            />
          </svg>
        </motion.div>
      )}
      {status === "success" && <CheckCircle className="w-4 h-4" />}
      {status === "error" && <AlertCircle className="w-4 h-4" />}
      {status === "idle" && <Send className="w-4 h-4" />}
      <span>{buttonText[status]}</span>
    </motion.button>
  );
}

// Status Message Component
interface StatusMessageProps {
  status: FormStatus;
}

function StatusMessage({ status }: StatusMessageProps) {
  return (
    <AnimatePresence mode="wait">
      {status === "success" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="flex items-start gap-3 p-4 rounded-xl bg-green-50 border border-green-200"
        >
          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
          <p
            className="text-sm text-green-800"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            Thank you for your message! We&apos;ll get back to you within 24 hours.
          </p>
        </motion.div>
      )}
      {status === "error" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200"
        >
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <p
            className="text-sm text-red-800"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            Something went wrong. Please try again or email us directly.
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");

  const validateForm = useCallback((): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));

      // Clear error when user starts typing
      if (errors[name as keyof FormErrors]) {
        setErrors((prev) => ({ ...prev, [name]: undefined }));
      }
    },
    [errors]
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();

      if (!validateForm()) return;

      setStatus("loading");

      // Simulate API call - replace with actual form submission
      try {
        await new Promise((resolve) => setTimeout(resolve, 1500));
        // Simulate random success/error for demo purposes
        if (Math.random() > 0.1) {
          setStatus("success");
          setFormData(initialFormData);
        } else {
          setStatus("error");
        }
      } catch {
        setStatus("error");
      }

      // Reset status after 5 seconds
      setTimeout(() => {
        setStatus((current) => (current === "success" ? "idle" : current));
      }, 5000);
    },
    [validateForm]
  );

  return (
    <section
      id="contact"
      className="w-full py-24 md:py-32 px-4 sm:px-6 lg:px-8 xl:px-12"
      style={{ backgroundColor: "#FAF7F2" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-xs tracking-[0.2em] uppercase block mb-6"
            style={{ color: "#6B6860", fontFamily: "var(--font-dm-sans)" }}
          >
            08 — CONTACT
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.1] tracking-tight mb-6"
            style={{ color: "#1C1C1A", fontFamily: "var(--font-cormorant)" }}
          >
            Let&apos;s Work Together.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="text-lg text-[#6B6860] max-w-xl mx-auto leading-relaxed"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            Tell us your challenge — we&apos;ll provide the digital solution.
          </motion.p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column - Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            className="space-y-4"
          >
            <div
              className="p-8 rounded-2xl border"
              style={{
                backgroundColor: "#F2EDE5",
                borderColor: "rgba(124, 158, 138, 0.15)",
              }}
            >
              <h3
                className="text-xl font-medium mb-6 text-[#1C1C1A]"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                Get in Touch
              </h3>

              <div className="space-y-2">
                <ContactInfoItem
                  icon={<Mail className="w-5 h-5" />}
                  label="Email"
                  value="info@tomnerb.com"
                  href="mailto:info@tomnerb.com"
                  delay={0.4}
                />
                <ContactInfoItem
                  icon={<Phone className="w-5 h-5" />}
                  label="Phone"
                  value="+855 969 983 479"
                  href="tel:+855969983479"
                  delay={0.5}
                />
              </div>

              {/* Decorative element */}
              <div
                className="mt-8 pt-8 border-t"
                style={{ borderColor: "rgba(124, 158, 138, 0.15)" }}
              >
                <p
                  className="text-sm text-[#6B6860] leading-relaxed"
                  style={{ fontFamily: "var(--font-dm-sans)" }}
                >
                  Based in Phnom Penh, Cambodia. Serving local businesses with
                  premium digital solutions since 2026.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
          >
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-2xl border space-y-6"
              style={{
                backgroundColor: "#FFFFFF",
                borderColor: "rgba(124, 158, 138, 0.15)",
              }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <FormInput
                  id="name"
                  name="name"
                  type="text"
                  label="Name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  error={errors.name}
                  required
                />
                <FormInput
                  id="email"
                  name="email"
                  type="email"
                  label="Email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  error={errors.email}
                  required
                />
              </div>

              <FormInput
                id="company"
                name="company"
                type="text"
                label="Company"
                placeholder="Your company"
                value={formData.company}
                onChange={handleChange}
              />

              <FormInput
                id="message"
                name="message"
                type="text"
                label="Message"
                placeholder="Tell us about your project..."
                value={formData.message}
                onChange={handleChange}
                error={errors.message}
                required
                isTextarea
              />

              <div className="pt-2">
                <SubmitButton status={status} />
              </div>

              <StatusMessage status={status} />
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

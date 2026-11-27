
"use client";

import { useState } from "react";
import { Mail, Send, MapPin } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  
const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
  e.preventDefault();
  setStatus("loading");

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Failed to send message.");
    }

    setStatus("success");
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  } catch (error) {
    console.error("Contact form submission failed:", error);
    setStatus("error");
  }
};


  return (
    <section id="contact" className="section-padding">
      <div className="container-width">
        <div className="mb-12">
          <p className="terminal-font text-sm text-[#39ff88]">
            05 / GET IN TOUCH
          </p>
          <h2 className="mt-3 text-3xl font-bold text-[#e5ede8]">
            Let&apos;s Work Together
          </h2>
          <p className="mt-3 max-w-xl leading-7 text-[#89958e]">
            Have a project in mind, a question, or just want to connect?
            I&apos;d love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          {/* Contact information */}
          <div className="space-y-6 lg:col-span-2">
            <div className="terminal-panel p-6">
              <p className="mb-5 font-mono text-sm text-[#39ff88]">
                $ contact --info
              </p>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <Mail className="mt-1 text-[#39ff88]" size={20} />
                  <div>
                    <p className="font-mono text-xs text-[#89958e]">EMAIL</p>
                    <a
                      href="mailto:aabidh351@gmail.com"
                      className="mt-1 text-sm text-[#e5ede8] hover:text-[#39ff88]"
                    >
                      aabidh351@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="mt-1 text-[#39ff88]" size={20} />
                  <div>
                    <p className="font-mono text-xs text-[#89958e]">LOCATION</p>
                    <p className="mt-1 text-sm text-[#e5ede8]">
                      Chattogram, Bangladesh 
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 border-t border-[#25312b] pt-5">
                <p className="mb-4 font-mono text-xs text-[#89958e]">
                  FIND ME ONLINE
                </p>
                <div className="flex gap-3">
                  <a
                    href="https://github.com/aabidh351"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-[#25312b] px-4 py-2 font-mono text-xs text-[#e5ede8] transition-colors hover:border-[#39ff88] hover:text-[#39ff88]"
                  >
                    GH / GitHub
                  </a>
                  <a
                    href="https://linkedin.com/in/aabidh351"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-[#25312b] px-4 py-2 font-mono text-xs text-[#e5ede8] transition-colors hover:border-[#39ff88] hover:text-[#39ff88]"
                  >
                    IN / LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="terminal-panel p-6 md:p-8 lg:col-span-3">
            <div className="mb-6 flex items-center gap-2 border-b border-[#25312b] pb-4">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-2 font-mono text-xs text-[#89958e]">
                send-message.sh
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block font-mono text-xs text-[#89958e]">
                    NAME
                  </label>
                  <input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-[#25312b] bg-[#0b0f0e] px-4 py-3 text-sm text-[#e5ede8] outline-none transition-colors focus:border-[#39ff88]"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block font-mono text-xs text-[#89958e]">
                    EMAIL
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-[#25312b] bg-[#0b0f0e] px-4 py-3 text-sm text-[#e5ede8] outline-none transition-colors focus:border-[#39ff88]"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="mb-2 block font-mono text-xs text-[#89958e]">
                  SUBJECT
                </label>
                <input
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-[#25312b] bg-[#0b0f0e] px-4 py-3 text-sm text-[#e5ede8] outline-none transition-colors focus:border-[#39ff88]"
                  placeholder="What is this about?"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block font-mono text-xs text-[#89958e]">
                  MESSAGE
                </label>
                <textarea
  id="message"
  name="message"
  value={formData.message}
  onChange={handleChange}
  required
  minLength={10}
  maxLength={5000}
  rows={5}
  className="w-full resize-none rounded-lg border border-[#25312b] bg-[#0b0f0e] px-4 py-3 text-sm text-[#e5ede8] outline-none transition-colors focus:border-[#39ff88]"
  placeholder="Write your message here (at least 10 characters)..."
/>
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="flex items-center gap-2 rounded-lg bg-[#39ff88] px-6 py-3 font-mono text-sm font-bold text-[#0b0f0e] transition-all hover:bg-[#70ffa9] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send size={16} />
                {status === "loading" ? "Sending..." : "Send Message"}
              </button>

              {status === "success" && (
                <p role="status" className="text-sm text-[#39ff88]">
                  Message submitted successfully!
                </p>
              )}

              {status === "error" && (
                <p role="alert" className="text-sm text-red-400">
                  Something went wrong. Please try again.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}


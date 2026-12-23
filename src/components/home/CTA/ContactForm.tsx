"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowUpRight, LoaderCircle } from "lucide-react";
import toast from "react-hot-toast";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const email = String(
      formData.get("email") ?? ""
    ).trim();

    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      toast.error("Enter a valid email address");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          source: window.location.pathname,
        }),
      });

      const data = await res.json();

      if (res.status === 429) {
        toast.error(
          "Too many requests. Please try again later."
        );
        return;
      }

      if (!res.ok) {
        toast.error(
          data.message || "Something went wrong"
        );
        return;
      }

      toast.success("Thanks! I’ll reach out soon.");

      form.reset();

    } catch {
      toast.error("Network error. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-busy={loading}
      className="flex flex-col sm:flex-row gap-3"
    >

      <Input
        name="email"
        type="email"
        aria-label="Your email address"
        placeholder="Your email address..."
        autoComplete="email"
        required
        disabled={loading}
        className="notebook-input flex-1 min-w-0"
      />

      <Button
        type="submit"
        disabled={loading}
        className="
          notebook-button
          min-h-11
          bg-primary
          text-primary-foreground
          hover:bg-primary/90
          px-6
        "
      >

        {loading ? (
          <>
            <LoaderCircle
              size={18}
              className="animate-spin motion-reduce:animate-none"
            />
            Sending...
          </>
        ) : (
          <>
            Connect
            <ArrowUpRight size={18} />
          </>
        )}

      </Button>

    </form>
  );
}
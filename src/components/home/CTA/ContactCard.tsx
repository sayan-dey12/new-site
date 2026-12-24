import ContactForm from "./ContactForm";

import { Mail, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

export default function ContactCard() {
  return (
    <div
      className="
        notebook-card
        contact-letter
        max-w-2xl
        mx-auto
        text-center
        space-y-5
      "
    >

      {/* Decorative Postage Stamp */}

      <div className="letter-stamp" aria-hidden="true">
        <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
      </div>

      {/* Heading */}

      <h3 className="
        font-architect
        text-3xl sm:text-4xl
        text-foreground
      ">

        <span className="sketch-underline">
          Let&apos;s Build Something Together.
        </span>

      </h3>

      {/* Availability */}

      <div className="flex justify-center">

        <span className="
          pencil-badge
          font-handwriting text-lg
          px-3 py-1
          bg-ink-green/10 text-ink-green
          inline-flex items-center gap-2
        ">

          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-ink-green"
          />

          Open to Work

        </span>

      </div>

      {/* Description */}

      <p className="
        font-patrick-hand
        text-lg sm:text-xl
        leading-relaxed
        text-muted-foreground
        max-w-lg mx-auto
      ">
        I&apos;m open to software engineering opportunities,
        meaningful collaborations, and conversations around
        AI, backend systems, and technology.
      </p>

      <p className="
        font-handwriting text-xl
        text-muted-foreground
        max-w-md mx-auto
      ">
        Have an opportunity, an interesting problem, or an idea?
        I&apos;d love to hear from you.
      </p>

      {/* Contact Form */}

      <div className="pt-2">
        <ContactForm />
      </div>

      {/* Alternative Contact Options */}

      <div className="flex items-center gap-4 max-w-md mx-auto">

        <div className="flex-1 border-t border-dashed border-border" />

        <span className="font-handwriting text-lg text-muted-foreground">
          Or find me on
        </span>

        <div className="flex-1 border-t border-dashed border-border" />

      </div>

      {/* Professional Profiles */}

      <div className="flex flex-wrap justify-center gap-3">

        <a
          href="https://www.linkedin.com/in/sayan-dey-b37843378/"
          target="_blank"
          rel="noopener noreferrer"
          className="
            pencil-badge
            inline-flex items-center gap-2
            px-4 py-2
            font-patrick-hand text-lg
            bg-card text-foreground
            hover:bg-ink/10 hover:text-ink
            transition-colors
          "
        >
          <FaLinkedin size={18} />
          LinkedIn
          <ArrowUpRight size={14} />
        </a>

        <a
          href="https://github.com/sayan-dey12"
          target="_blank"
          rel="noopener noreferrer"
          className="
            pencil-badge
            inline-flex items-center gap-2
            px-4 py-2
            font-patrick-hand text-lg
            bg-card text-foreground
            hover:bg-ink/10 hover:text-ink
            transition-colors
          "
        >
          <FaGithub size={18} />
          GitHub
          <ArrowUpRight size={14} />
        </a>

      </div>

      {/* Personal Closing */}

      <div className="pt-3 space-y-1">

        <p className="font-handwriting text-xl text-muted-foreground">
          Looking forward to hearing from you.
        </p>

        <p className="font-kalam-hand text-2xl text-ink">
          — Sayan
        </p>

      </div>

    </div>
  );
}
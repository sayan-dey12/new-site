import ContactForm from "./ContactForm";
import { Mail } from "lucide-react";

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

      {/* Decorative postage stamp */}

      <div className="letter-stamp" aria-hidden="true">
        <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
      </div>

      {/* Heading */}

      <h3 className="font-architect text-3xl sm:text-4xl text-foreground">

        <span className="sketch-underline">
          Let’s Connect!
        </span>

      </h3>

      {/* Description */}

      <p className="font-patrick-hand text-lg sm:text-xl leading-relaxed text-muted-foreground max-w-md mx-auto">
        Whether you have an idea, an opportunity, or just
        want to network and chat — drop your email and
        let’s connect.
      </p>

      {/* Contact Form */}

      <div className="pt-2">
        <ContactForm />
      </div>

      {/* Personal Closing */}

      <p className="font-handwriting text-xl text-ink pt-1">
        Looking forward to hearing from you.
      </p>

    </div>
  );
}
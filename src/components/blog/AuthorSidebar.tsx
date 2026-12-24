import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import ProtectedImage from "./ProtectedImage";

export default function AuthorSidebar() {
  return (
    <div
      className="
        notebook-card
        p-5
        flex flex-col
        items-start
        text-left
        gap-4
        max-w-sm
        mx-auto lg:mx-0
      "
    >
      {/* Profile */}
      <div className="pencil-badge bg-paper p-1">
        <ProtectedImage />
      </div>

      <div className="
        font-patrick-hand text-lg
        leading-relaxed text-muted-foreground space-y-3
      ">

        <p>
          I&apos;m Sayan Dey, a final-year CSE student focused on software engineering,
          applied AI, and scalable backend systems.
        </p>

        <p>
          I write about the problems I solve, the systems I build,
          and the engineering concepts I discover along the way.
        </p>

      </div>

      

      {/* Socials */}
      <div className="flex gap-3 pt-2">
        <a
          href="https://x.com/sayan_dey12"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit Sayan Dey's X profile"
          className="
            pencil-badge
            p-2.5
            bg-card text-ink
            hover:bg-accent
            hover:text-accent-foreground
            transition-colors
          "
        >
          <FaXTwitter size={16} />
        </a>

        <a
          href="https://www.linkedin.com/in/sayan-dey-b37843378/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit Sayan Dey's LinkedIn profile"
          className="
            pencil-badge
            p-2.5
            bg-card text-ink
            hover:bg-accent
            hover:text-accent-foreground
            transition-colors
          "
        >
          <FaLinkedin size={16} />
        </a>

        <a
          href="https://github.com/sayan-dey12"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit Sayan Dey's GitHub profile"
          className="
            pencil-badge
            p-2.5
            bg-card text-ink
            hover:bg-accent
            hover:text-accent-foreground
            transition-colors
          "
        >
          <FaGithub size={16} />
        </a>
      </div>
    </div>
  );
}
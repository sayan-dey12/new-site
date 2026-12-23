import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import ProtectedImage from "./ProtectedImage";

export default function AuthorSidebar() {
  return (
    <div
      className="
        p-6
        bg-transparent
        flex flex-col
        items-start
        text-left
        gap-4
        max-w-sm
      "
    >
      {/* Profile */}
      <ProtectedImage/>

      {/* Bio */}
      <p className="text-md text-muted-foreground font-patrick-hand leading-relaxed">
        Builder, problem solver, and someone who loves turning ideas into fast, real-world products.
        <br />
        I explore full-stack engineering , AI , systems , and everything that helps me become a better developer.
      </p>

      

      {/* Socials */}
      <div className="flex gap-3 pt-2">
        <a
          href="https://x.com/sayan_dey12"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit Sayan Dey's X profile"
          className="p-2 rounded-md border border-border hover:bg-muted transition"
        >
          <FaXTwitter size={16} />
        </a>

        <a
          href="https://www.linkedin.com/in/sayan-dey-b37843378/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit Sayan Dey's LinkedIn profile"
          className="p-2 rounded-md border border-border hover:bg-muted transition"
        >
          <FaLinkedin size={16} />
        </a>

        <a
          href="https://github.com/sayan-dey12"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit Sayan Dey's GitHub profile"
          className="p-2 rounded-md border border-border hover:bg-muted transition"
        >
          <FaGithub size={16} />
        </a>
      </div>
    </div>
  );
}
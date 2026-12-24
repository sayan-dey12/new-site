import ContactCard from "@/components/home/CTA/ContactCard";

export const metadata = {
  title: "Connect with Me | Sayan Builds",
  description:
    "Get in touch with Sayan Dey for collaborations, projects, or networking opportunities.",
};

export default function ConnectPage() {
  return (
    <main className="
      min-h-[80vh]
      flex items-center justify-center
      px-5 py-16
    ">

      <div className="max-w-3xl w-full text-center space-y-10">

        <h1 className="font-architect text-3xl sm:text-4xl text-foreground">

          <span className="sketch-underline">
            Stay in Touch
          </span>

        </h1>

        <ContactCard />

        <p className="
          font-handwriting
          text-xl text-muted-foreground
        ">
          No spam. Just meaningful conversations.
        </p>

      </div>

    </main>
  );
}
import type { Metadata } from "next";
import Link from "next/link";
import { ItemIcon } from "@/components/ItemIcon";
import { Loopie } from "@/components/mascot/Loopie";

export const metadata: Metadata = {
  title: "loopie: a tracker for the chores that keep coming back",
  description: "Loopie remembers when things were last done and sends a Telegram list of what's due.",
};

const EXAMPLES = [
  { icon: "🐱", item: "Litter box", detail: "Wash · 2 days overdue", label: "Overdue", wash: "bg-[url(/icons/wash-overdue.webp)]", soft: "bg-terracotta-soft" },
  { icon: "💧", item: "Water fountain", detail: "Change filter · due today", label: "Due soon", wash: "bg-[url(/icons/wash-due_soon.webp)]", soft: "bg-amber-soft" },
  { icon: "🪴", item: "Monstera", detail: "Water · due in 5 days", label: "On track", wash: "bg-[url(/icons/wash-on_track.webp)]", soft: "bg-sage-soft" },
];

const CARD = "bg-card-bg rounded-2xl border border-[#E9DFD1]";

function Step({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <li className="flex flex-col gap-4">
      <div>
        <h2 className="text-xl font-extrabold">{title}</h2>
        <p className="mt-1">{text}</p>
      </div>
      {children}
    </li>
  );
}

export default function WelcomePage() {
  return (
    <>
      <main className="flex-1 w-full max-w-[1040px] mx-auto px-6 pt-10 pb-12">
        <div className="max-w-[560px] mx-auto text-center">
          <Loopie size={130} />
          <p className="font-wordmark text-5xl text-terracotta mt-2">loopie</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight mt-6 text-balance">
            For the chores that keep coming back
          </h1>
          <p className="text-lg mt-4 text-balance">
            When was the litter box last washed? Loopie remembers, so nobody in my house has to.
          </p>
        </div>

        <ol className="grid gap-12 md:grid-cols-3 md:gap-8 mt-14">
          <Step title="1. Say how often" text="Add it in the app, or send the Telegram bot a message.">
            <p className="self-end rounded-2xl rounded-br-sm bg-sage-soft px-4 py-3 font-semibold">
              🪴 Monstera, Water, weekly
            </p>
          </Step>

          <Step title="2. See what’s due" text="The most overdue things float to the top.">
            <ul className="flex flex-col gap-2">
              {EXAMPLES.map((e) => (
                <li key={e.item} className={`${CARD} flex items-center gap-2.5 pl-2 pr-3 py-2.5`}>
                  <span aria-hidden="true" className={`w-[54px] h-[54px] shrink-0 bg-contain ${e.wash} flex items-center justify-center`}>
                    <ItemIcon icon={e.icon} size={46} />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block font-bold">{e.item}</span>
                    <span className="block text-sm">{e.detail}</span>
                  </span>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold whitespace-nowrap ${e.soft}`}>{e.label}</span>
                </li>
              ))}
            </ul>
          </Step>

          <Step title="3. Get a nudge" text="A daily Telegram list of what’s due. If nothing is due, it stays quiet.">
            <div className={`${CARD} rounded-bl-sm px-4 py-3`}>
              <p className="font-bold">🌀 loopie: 2 things need attention</p>
              <p className="mt-2">🐱 Litter box, Wash (Overdue by 2 days)</p>
              <p>💧 Water fountain, Change filter (Due today)</p>
              {/* Pictures of the bot's buttons, so not real ones */}
              <p className="mt-3 rounded-lg bg-sage-soft px-3 py-2 text-center font-semibold">✅ Litter box</p>
              <p className="mt-1.5 rounded-lg bg-sage-soft px-3 py-2 text-center font-semibold">✅ Water fountain</p>
            </div>
            <p>Tap one and it’s done. No need to open the app.</p>
          </Step>
        </ol>

        <div className="max-w-[560px] mx-auto text-center mt-16">
          <h2 className="text-xl font-extrabold">Want one for your home?</h2>
          <p className="mt-1">
            Loopie only looks after my own household for now, so there’s no sign-up.{" "}
            <a href="https://yuenyimun.netlify.app/#contact" className="underline font-semibold">
              Message me
            </a>{" "}
            if you’d like one too.
          </p>
          <Link
            href="/login"
            className="inline-block mt-5 px-8 py-3.5 rounded-2xl bg-charcoal text-cream font-extrabold focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-charcoal"
          >
            Sign in
          </Link>
        </div>
      </main>
      <footer className="text-center text-sm py-6">
        loopie © 2026 · made by{" "}
        <a href="https://yuenyimun.netlify.app" className="underline font-semibold">
          Yimun Yuen
        </a>
      </footer>
    </>
  );
}

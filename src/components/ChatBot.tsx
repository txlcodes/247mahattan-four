"use client";

import { useEffect, useRef, useState } from "react";
import {
  MessageCircle,
  X,
  Send,
  Phone,
  MessageSquare,
  Mail,
  ChevronLeft,
} from "lucide-react";
import { site } from "@/lib/site";

type Msg = { from: "bot" | "user"; text: string };
type Step =
  | "menu"
  | "emergency"
  | "services"
  | "areas"
  | "lead-name"
  | "lead-phone"
  | "lead-issue"
  | "done";

const QUICK = [
  { key: "emergency", label: "🚨 I have an emergency" },
  { key: "book", label: "📅 Book a service" },
  { key: "services", label: "🔧 What you fix" },
  { key: "areas", label: "📍 Areas you cover" },
  { key: "human", label: "📞 Talk to a human" },
];

const smsHref = "sms:+16465435763";

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("menu");
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      from: "bot",
      text: "👋 Hi! We're 24/7 Manhattan Plumbing — open right now, 24 hours a day. How can we help?",
    },
  ]);
  const [input, setInput] = useState("");
  const [lead, setLead] = useState({ name: "", phone: "", issue: "" });
  const [unread, setUnread] = useState(true);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 9e9, behavior: "smooth" });
  }, [msgs, step]);

  const push = (m: Msg) => setMsgs((p) => [...p, m]);
  const botSay = (text: string) => setMsgs((p) => [...p, { from: "bot", text }]);

  function openChat() {
    setOpen(true);
    setUnread(false);
  }

  function handleQuick(key: string, label: string) {
    push({ from: "user", text: label });
    switch (key) {
      case "emergency":
        setStep("emergency");
        botSay(
          "We handle plumbing emergencies any hour — burst pipes, floods, sewer backups and more. The fastest help is a phone call: we answer 24/7 and dispatch right away. Tap to call below, or leave your details and we'll call you."
        );
        break;
      case "services":
        setStep("services");
        botSay(
          "We do emergency plumbing, drain cleaning, sewer cleaning, pipe & water-heater repairs, fixtures and remodels — for homes, businesses and industrial sites. Want us to take a look at your issue?"
        );
        break;
      case "areas":
        setStep("areas");
        botSay(
          "We cover all of Manhattan from our Midtown (5 W 37th St) and Harlem (3441 Broadway) locations — Midtown, Harlem, the Upper East & West Sides, Chelsea, SoHo, TriBeCa, the Financial District and more. Are you in Manhattan?"
        );
        break;
      case "book":
        setStep("lead-name");
        botSay("Great — let's get you scheduled. What's your name?");
        break;
      case "human":
        setStep("menu");
        botSay(
          "You've got it — the fastest way to a real person is by phone, 24/7. Tap below, or leave your details and we'll reach out."
        );
        break;
    }
  }

  function startLead() {
    setStep("lead-name");
    botSay("Sure! What's your name?");
  }

  function handleSend() {
    const val = input.trim();
    if (!val) return;
    push({ from: "user", text: val });
    setInput("");

    if (step === "lead-name") {
      setLead((l) => ({ ...l, name: val }));
      setStep("lead-phone");
      botSay(`Thanks, ${val}! What's the best number to reach you?`);
    } else if (step === "lead-phone") {
      setLead((l) => ({ ...l, phone: val }));
      setStep("lead-issue");
      botSay("Got it. Briefly, what's the plumbing issue?");
    } else if (step === "lead-issue") {
      setLead((l) => ({ ...l, issue: val }));
      setStep("done");
      botSay(
        "Perfect — thank you! 🙌 Your request is in and we'll reach out fast. For an active emergency, call or text us right now with the buttons below — we're open 24/7."
      );
    } else {
      botSay(
        "Thanks! For the quickest help, tap an option above or call us directly below — we're available 24/7."
      );
    }
  }

  const showInput = step.startsWith("lead-");
  const inLeadFlow = step.startsWith("lead-") || step === "done";

  return (
    <>
      <button
        onClick={() => (open ? setOpen(false) : openChat())}
        aria-label="Open chat"
        className="fixed bottom-5 left-5 z-50 grid place-items-center h-14 w-14 rounded-full bg-grad text-white shadow-[0_12px_30px_-8px_rgba(7,166,110,0.9)] transition-transform hover:scale-105 active:scale-95"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-7 w-7" />}
        {unread && !open && (
          <span className="absolute -top-0.5 -right-0.5 grid place-items-center h-5 w-5 rounded-full bg-amber-cta text-[11px] font-bold text-slate-ink ring-2 ring-white">
            1
          </span>
        )}
      </button>

      <div
        className={`fixed bottom-24 left-5 z-50 w-[calc(100vw-2.5rem)] max-w-[380px] origin-bottom-left transition-all duration-300 ${
          open
            ? "opacity-100 scale-100 pointer-events-auto"
            : "opacity-0 scale-95 pointer-events-none"
        }`}
      >
        <div className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/5 h-[560px] max-h-[75vh]">
          <div className="bg-grad-deep p-4 text-white">
            <div className="flex items-center gap-3">
              <span className="grid place-items-center h-10 w-10 rounded-full bg-white/15">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div className="leading-tight">
                <div className="font-bold font-display">24/7 Manhattan Plumbing</div>
                <div className="flex items-center gap-1.5 text-xs text-em-300">
                  <span className="h-2 w-2 rounded-full bg-em-400 animate-pulsedot" />
                  Online now · open 24/7
                </div>
              </div>
            </div>
          </div>

          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-em-50/40"
          >
            {msgs.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-[14px] leading-relaxed ${
                    m.from === "user"
                      ? "bg-grad text-white rounded-br-sm"
                      : "bg-white text-slate-ink shadow-sm rounded-bl-sm"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {step === "menu" && (
              <div className="flex flex-wrap gap-2 pt-1">
                {QUICK.map((q) => (
                  <button
                    key={q.key}
                    onClick={() => handleQuick(q.key, q.label)}
                    className="rounded-full border border-em-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-em-700 transition-colors hover:bg-em-50"
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            )}

            {(step === "emergency" || step === "services" || step === "areas") && (
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  onClick={startLead}
                  className="rounded-full bg-grad px-4 py-2 text-[13px] font-semibold text-white"
                >
                  ✅ Yes, contact me
                </button>
                <a
                  href={site.phoneHref}
                  className="rounded-full border border-em-200 bg-white px-4 py-2 text-[13px] font-semibold text-em-700"
                >
                  📞 Call now
                </a>
                <button
                  onClick={() => {
                    setStep("menu");
                    botSay("No problem — anything else I can help with?");
                  }}
                  className="rounded-full border border-em-200 bg-white px-4 py-2 text-[13px] font-semibold text-em-700"
                >
                  ← Menu
                </button>
              </div>
            )}

            {step === "done" && (
              <div className="grid grid-cols-1 gap-2 pt-1">
                <a
                  href={site.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-xl bg-grad px-4 py-3 text-sm font-bold text-white"
                >
                  <Phone className="h-4 w-4" /> Call {site.phone}
                </a>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={smsHref}
                    className="flex items-center justify-center gap-2 rounded-xl border border-em-200 bg-white px-4 py-3 text-sm font-bold text-em-700"
                  >
                    <MessageSquare className="h-4 w-4" /> Text
                  </a>
                  <a
                    href={`mailto:${site.email}?subject=Service%20request%20from%20${encodeURIComponent(
                      lead.name
                    )}&body=${encodeURIComponent(
                      `Name: ${lead.name}\nPhone: ${lead.phone}\nIssue: ${lead.issue}`
                    )}`}
                    className="flex items-center justify-center gap-2 rounded-xl border border-em-200 bg-white px-4 py-3 text-sm font-bold text-em-700"
                  >
                    <Mail className="h-4 w-4" /> Email
                  </a>
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-em-100 bg-white px-3 py-2 flex items-center gap-2">
            {inLeadFlow && (
              <button
                onClick={() => {
                  setStep("menu");
                  botSay("Back to the menu — what can I help with?");
                }}
                aria-label="Back to menu"
                className="grid place-items-center h-10 w-10 shrink-0 rounded-full text-em-600 hover:bg-em-50"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}
            {showInput ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex-1 flex items-center gap-2"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  autoFocus
                  placeholder={
                    step === "lead-name"
                      ? "Type your name…"
                      : step === "lead-phone"
                      ? "Type your phone…"
                      : "Describe the issue…"
                  }
                  className="flex-1 rounded-full border border-em-100 bg-em-50/50 px-4 py-2.5 text-sm text-slate-ink outline-none focus:border-em-400 focus:bg-white"
                />
                <button
                  type="submit"
                  aria-label="Send"
                  className="grid place-items-center h-10 w-10 shrink-0 rounded-full bg-grad text-white"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            ) : (
              <a
                href={site.phoneHref}
                className="flex-1 flex items-center justify-center gap-2 rounded-full bg-grad px-4 py-2.5 text-sm font-bold text-white"
              >
                <Phone className="h-4 w-4" /> Call {site.phone} · 24/7
              </a>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

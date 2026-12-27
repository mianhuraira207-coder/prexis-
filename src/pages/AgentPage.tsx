import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Send, CheckCircle2, Clock, Shield, ArrowRight, RotateCcw } from 'lucide-react';
import { usePraxis } from '../context/PraxisContext';

interface AgentMessage {
  id: string;
  sender: 'agent' | 'user';
  text: string;
  timestamp: string;
}

interface QuestionStep {
  key: 'name' | 'discipline' | 'city' | 'craft' | 'alignment';
  prompt: string;
  suggestions: string[];
}

const interviewSteps: QuestionStep[] = [
  {
    key: 'name',
    prompt:
      'Welcome to the Praxis Admissions Agent. Over the next 5–7 minutes, I will profile your craft, values, and alignment for our human admissions committee. To begin, what is your full name?',
    suggestions: ['Alexander Vance', 'Elena Rostova', 'Marcus Thorne'],
  },
  {
    key: 'discipline',
    prompt:
      'Understood. Which primary discipline best describes your work? Praxis prioritizes founders, engineers, researchers, and creatives building enduring institutions.',
    suggestions: [
      'Founder & Systems Architect',
      'AI / Distributed Systems Engineer',
      'Biotech / Frontier Researcher',
      'Classical Architect & Creative',
    ],
  },
  {
    key: 'city',
    prompt:
      'Where are you currently based, and which global Praxis salon city (New York, San Francisco, London, Lisbon, Buenos Aires, Montevideo) is closest to you?',
    suggestions: [
      'New York / Montevideo',
      'San Francisco',
      'London / Lisbon',
      'Buenos Aires',
    ],
  },
  {
    key: 'craft',
    prompt:
      'Tell me about a project, company, or research initiative you are currently building—and what makes it meaningful to a frontier city community.',
    suggestions: [
      'Building sovereign-grade urban energy microgrids and resilient civic software.',
      'Researching longevity therapeutics and open scientific tooling.',
      'Designing classical-modernist limestone architecture and public spaces.',
    ],
  },
  {
    key: 'alignment',
    prompt:
      'Finally, are you interested in participating as a global Nomad member first, or do you intend to pursue a Steel Visa and relocate to +Colonia, Uruguay in 2027?',
    suggestions: [
      'Start as Nomad, then pursue Steel Visa for +Colonia 2027',
      'Global Nomad network, salons, and Collective Action',
      'Direct interest in +Colonia 2027 fellowship & housing',
    ],
  },
];

export const AgentPage: React.FC = () => {
  const { profile, updateProfile, setTier } = usePraxis();
  const [stepIndex, setStepIndex] = useState(0);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [completed, setCompleted] = useState(profile.admissionsCompleted);
  const [messages, setMessages] = useState<AgentMessage[]>([
    {
      id: 'init',
      sender: 'agent',
      text: interviewSteps[0].prompt,
      timestamp: 'Now',
    },
  ]);

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleAnswer = (answerText: string) => {
    const trimmed = answerText.trim();
    if (!trimmed || isTyping || completed) return;

    const currentStep = interviewSteps[stepIndex];
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: trimmed, timestamp: now },
    ]);
    setInput('');
    setIsTyping(true);

    if (currentStep.key === 'name') updateProfile({ name: trimmed });
    if (currentStep.key === 'discipline') updateProfile({ discipline: trimmed });
    if (currentStep.key === 'city') updateProfile({ city: trimmed });
    if (currentStep.key === 'craft') updateProfile({ summary: trimmed });

    setTimeout(() => {
      const nextIndex = stepIndex + 1;
      if (nextIndex < interviewSteps.length) {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            sender: 'agent',
            text: interviewSteps[nextIndex].prompt,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
        setStepIndex(nextIndex);
      } else {
        const dossierCode = `PRX-${Math.floor(1000 + Math.random() * 8999)}-COL`;
        updateProfile({ dossierId: dossierCode, admissionsCompleted: true });
        setTier('Nomad');
        setCompleted(true);
        setMessages((prev) => [
          ...prev,
          {
            id: `a-done-${Date.now()}`,
            sender: 'agent',
            text: `Thank you, ${currentStep.key === 'name' ? trimmed : profile.name}. Your Admissions Dossier (${dossierCode}) has been compiled and transmitted to human reviewers. You have been granted provisional Nomad Status—giving you immediate access to app.prx.city, encrypted channels, and global salons.`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
      }
      setIsTyping(false);
    }, 600);
  };

  const resetInterview = () => {
    setStepIndex(0);
    setCompleted(false);
    updateProfile({ admissionsCompleted: false });
    setMessages([
      { id: 'init-reset', sender: 'agent', text: interviewSteps[0].prompt, timestamp: 'Now' },
    ]);
  };

  const progressPct = completed ? 100 : Math.round((stepIndex / interviewSteps.length) * 100);

  return (
    <div className="min-h-[calc(100vh-94px)] bg-[#fafbfb] px-[4.5%] py-14 text-[#17191a]">
      <div className="flex flex-col justify-between gap-4 border-b border-[#dedfe0] pb-8 md:flex-row md:items-end">
        <div>
          <div className="eyebrow">praxisnation.com/agent · Guided Screening</div>
          <h1 className="section-heading mt-2 text-3xl sm:text-4xl">
            PRAXIS AI ADMISSIONS AGENT
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 border border-[#dedfe0] bg-white px-3.5 py-2 font-mono-chivo text-[11px] text-[#565b5e]">
            <Clock className="h-3.5 w-3.5 text-[#17191a]" />
            <span>5–7 Min Conversational Profile</span>
          </div>
          <button
            type="button"
            onClick={resetInterview}
            className="inline-flex items-center gap-1.5 border border-[#dedfe0] bg-white px-3.5 py-2 font-mono-chivo text-[11px] text-[#565b5e] hover:border-[#17191a] hover:text-[#17191a] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Restart</span>
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="flex h-[600px] flex-col border border-[#dedfe0] bg-white lg:col-span-8">
          <div className="border-b border-[#dedfe0] px-6 py-3">
            <div className="flex items-center justify-between font-mono-chivo text-[10px] uppercase tracking-[0.18em] text-[#777a7c]">
              <span>
                {completed
                  ? 'Screening Complete · Dossier Filed'
                  : `Stage ${stepIndex + 1} of ${interviewSteps.length}`}
              </span>
              <span>{progressPct}%</span>
            </div>
            <div className="mt-2 h-1 w-full bg-[#e3e5e6]">
              <div
                className="h-full bg-[#17191a] transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto p-6">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[82%] p-4 ${
                    msg.sender === 'user'
                      ? 'bg-[#17191a] text-white'
                      : 'border border-[#dedfe0] bg-[#fafbfb] text-[#17191a]'
                  }`}
                >
                  <div className="mb-1 flex items-center justify-between gap-4 font-mono-chivo text-[10px] uppercase tracking-widest opacity-65">
                    <span>{msg.sender === 'agent' ? 'PRAXIS ADMISSIONS AI' : 'APPLICANT'}</span>
                    <span>{msg.timestamp}</span>
                  </div>
                  <p className="text-sm leading-relaxed">{msg.text}</p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="border border-[#dedfe0] bg-[#fafbfb] px-4 py-3 font-mono-chivo text-xs text-[#777a7c] w-fit">
                Analyzing profile &amp; alignment...
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {!completed ? (
            <div className="border-t border-[#dedfe0] bg-[#fafbfb] p-4">
              <div className="mb-3 flex flex-wrap gap-2">
                {interviewSteps[stepIndex].suggestions.map((sug) => (
                  <button
                    key={sug}
                    type="button"
                    onClick={() => handleAnswer(sug)}
                    className="border border-[#dedfe0] bg-white px-3 py-1.5 text-left text-xs text-[#565b5e] hover:border-[#17191a] hover:text-[#17191a] cursor-pointer"
                  >
                    {sug}
                  </button>
                ))}
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleAnswer(input);
                }}
                className="flex gap-3"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your response..."
                  className="flex-1 border border-[#dedfe0] bg-white px-4 py-2.5 text-sm text-[#17191a] placeholder-[#929597] focus:border-[#17191a] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#17191a] px-6 py-2.5 text-[11px] uppercase tracking-[0.16em] text-white hover:bg-[#383b3d] cursor-pointer"
                >
                  <span>Send</span>
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#dedfe0] bg-[#fafbfb] p-5">
              <div className="flex items-center gap-2 text-sm text-[#17191a]">
                <CheckCircle2 className="h-5 w-5 text-[#17191a]" />
                <span>Nomad Status Unlocked · Human Review Queued</span>
              </div>
              <div className="flex gap-3">
                <Link
                  to="/app"
                  className="inline-flex items-center gap-2 bg-[#17191a] px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] text-white"
                >
                  <span>Enter app.prx.city</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/neighborhood"
                  className="border border-[#17191a] px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] text-[#17191a]"
                >
                  Pick +Colonia Plot
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Live Candidate Dossier */}
        <div className="flex flex-col justify-between border border-[#dedfe0] bg-white p-6 lg:col-span-4">
          <div>
            <div className="flex items-center justify-between border-b border-[#dedfe0] pb-4">
              <span className="eyebrow">Live Candidate Dossier</span>
              <Shield className="h-4 w-4 text-[#17191a]" />
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <div className="font-mono-chivo text-[10px] uppercase tracking-widest text-[#777a7c]">
                  Dossier Reference
                </div>
                <div className="mt-1 font-mono-chivo text-sm text-[#17191a]">{profile.dossierId}</div>
              </div>
              <div>
                <div className="font-mono-chivo text-[10px] uppercase tracking-widest text-[#777a7c]">
                  Applicant Name
                </div>
                <div className="mt-1 font-serif-garamond text-2xl text-[#17191a]">{profile.name}</div>
              </div>
              <div>
                <div className="font-mono-chivo text-[10px] uppercase tracking-widest text-[#777a7c]">
                  Primary Discipline
                </div>
                <div className="mt-1 text-sm text-[#565b5e]">{profile.discipline}</div>
              </div>
              <div>
                <div className="font-mono-chivo text-[10px] uppercase tracking-widest text-[#777a7c]">
                  Base / Salon Hub
                </div>
                <div className="mt-1 text-sm text-[#565b5e]">{profile.city}</div>
              </div>
              <div>
                <div className="font-mono-chivo text-[10px] uppercase tracking-widest text-[#777a7c]">
                  Craft &amp; Mission Summary
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#565b5e]">{profile.summary}</p>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-[#dedfe0] pt-5 text-xs leading-relaxed text-[#777a7c]">
            Human reviewers evaluate your AI dossier to Accept (Nomad Tier), Waitlist, or Decline. Accepted Nomads may later apply for Steel Visa / Citizen status.
          </div>
        </div>
      </div>
    </div>
  );
};

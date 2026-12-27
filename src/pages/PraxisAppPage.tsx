import React, { useState } from 'react';
import {
  Sparkles,
  Lock,
  Layers,
  Calendar,
  ShieldCheck,
  Check,
  X,
  Send,
  MapPin,
  Users,
  Award,
  ArrowUpRight,
} from 'lucide-react';
import { usePraxis } from '../context/PraxisContext';
import { AuthPage } from './AuthPage';

type AppTab = 'matchmaking' | 'messaging' | 'campaigns' | 'events';

const matches = [
  {
    id: 'match-1',
    name: 'Aria Chen',
    tier: 'Steel Visa · Citizen',
    discipline: 'AI Governance Researcher',
    city: 'San Francisco / +Colonia',
    sharedGoal: 'Civic coordination primitives & digital nation charters',
    rationale:
      'Superintelligence Match (96% alignment): Both exploring cryptographic identity and resilient urban governance for +Colonia Phase I.',
  },
  {
    id: 'match-2',
    name: 'Mateo Alvarez',
    tier: 'Nomad',
    discipline: 'Clean Energy & Microgrid Founder',
    city: 'Buenos Aires / Colonia',
    sharedGoal: 'Autonomous solar + storage for coastal neighborhoods',
    rationale:
      'Superintelligence Match (92% alignment): Complementary infrastructure focus with immediate proximity to Rio de la Plata.',
  },
  {
    id: 'match-3',
    name: 'Clara Vonnegut',
    tier: 'Steel Visa · Citizen',
    discipline: 'Neoclassical Urban Architect',
    city: 'Lisbon / New York',
    sharedGoal: 'Limestone courtyard housing & walkable agora design',
    rationale:
      'Superintelligence Match (89% alignment): Directly designing residential typologies featured in the Neighborhood Builder.',
  },
];

const campaigns = [
  {
    id: 'camp-charter',
    category: 'Policy Research',
    title: 'Uruguayan Residency & Talent Visa Dossier',
    summary:
      'Compiling a streamlined legal & tax residency playbook for founders and researchers relocating to +Colonia in 2027.',
    goal: 60000,
    members: 34,
  },
  {
    id: 'camp-microgrid',
    category: 'City-Building',
    title: '+Colonia Phase I Solar Microgrid & Fiber Ring',
    summary:
      'Co-funding resilient off-grid energy backup and redundant dark fiber for the early-resident apartments and Agora coworking hall.',
    goal: 120000,
    members: 51,
  },
  {
    id: 'camp-fellowship',
    category: 'Fellowships',
    title: '2027 Classical Architecture & AI Fellowship',
    summary:
      'Sponsoring 12 fellows to spend 6 months in +Colonia prototyping civic architecture, civic AI tools, and local cultural salons.',
    goal: 80000,
    members: 22,
  },
];

const events = [
  {
    id: 'evt-nyc-salon',
    city: 'New York',
    title: 'Tribeca Candlelight Salon: Frontier Cities & Classical Virtue',
    date: 'Thu, Dec 3 · 19:30 EST',
    host: 'Soren Lindqvist (Nomad)',
    spots: '18 / 24 Confirmed',
  },
  {
    id: 'evt-ba-dinner',
    city: 'Buenos Aires',
    title: 'Ferry & +Colonia Site Briefing Dinner',
    date: 'Sat, Dec 12 · 20:00 ART',
    host: 'Elena Vance (Steel Visa)',
    spots: '14 / 20 Confirmed',
  },
  {
    id: 'evt-lisbon-meetup',
    city: 'Lisbon',
    title: 'Founders & Architects Coffee Morning',
    date: 'Wed, Dec 16 · 09:30 WET',
    host: 'Clara Vonnegut (Citizen)',
    spots: '11 / 16 Confirmed',
  },
  {
    id: 'evt-london-debate',
    city: 'London',
    title: 'Mayfair Policy Roundtable: Sovereign Infrastructure',
    date: 'Fri, Dec 18 · 18:30 GMT',
    host: 'Marcus Thorne (Citizen)',
    spots: '20 / 25 Confirmed',
  },
];

export const PraxisAppPage: React.FC = () => {
  const {
    isAuthenticated,
    tier,
    setTier,
    profile,
    updateProfile,
    plotSelection,
    rsvpedEventIds,
    toggleRsvp,
    joinedCampaignIds,
    toggleJoinCampaign,
    campaignFunding,
    fundCampaign,
    matchDecisions,
    decideMatch,
    threads,
    sendMessage,
  } = usePraxis();

  const [activeTab, setActiveTab] = useState<AppTab>('matchmaking');
  const [activeThread, setActiveThread] = useState<string>('colonia-builders');
  const [chatInput, setChatInput] = useState('');
  const [cityFilter, setCityFilter] = useState<string>('All');
  const [showPledgeModal, setShowPledgeModal] = useState(false);

  const filteredEvents =
    cityFilter === 'All' ? events : events.filter((e) => e.city === cityFilter);

  const handleSignPledge = () => {
    updateProfile({ pledgeSigned: true });
    setTier('Steel Visa / Citizen');
    setShowPledgeModal(false);
  };

  if (!isAuthenticated) {
    return <AuthPage />;
  }

  return (
    <div className="min-h-[calc(100vh-94px)] bg-[#fafbfb] text-[#17191a]">
      <div className="border-b border-[#dedfe0] bg-white px-[4.5%] py-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-2 w-2 rounded-full bg-emerald-600" />
            <span className="font-mono-chivo text-xs uppercase tracking-[0.18em] text-[#17191a]">
              app.prx.city · Private Member Platform (Web &amp; iOS)
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono-chivo text-[11px] text-[#777a7c]">Identity Tier:</span>
            <span className="border border-[#dedfe0] bg-[#fafbfb] px-3 py-1 font-mono-chivo text-xs text-[#17191a]">
              {tier}
            </span>
            {tier !== 'Steel Visa / Citizen' && (
              <button
                type="button"
                onClick={() => setShowPledgeModal(true)}
                className="inline-flex items-center gap-1.5 bg-[#17191a] px-3 py-1.5 font-mono-chivo text-[11px] uppercase tracking-wider text-white hover:bg-[#383b3d] cursor-pointer"
              >
                <Award className="h-3.5 w-3.5" />
                <span>Upgrade to Steel Visa</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="grid gap-8 px-[4.5%] py-8 lg:grid-cols-12">
        <aside className="space-y-6 lg:col-span-3">
          <div className="border border-[#dedfe0] bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="eyebrow">Member Credential</span>
              <ShieldCheck className="h-4 w-4 text-[#17191a]" />
            </div>

            <div className="mt-4 font-serif-garamond text-2xl text-[#17191a]">
              {profile.name}
            </div>
            <div className="mt-1 text-xs text-[#565b5e]">{profile.discipline}</div>

            <div className="mt-4 space-y-2 border-t border-[#dedfe0] pt-4 font-mono-chivo text-[11px]">
              <div className="flex justify-between">
                <span className="text-[#777a7c]">Status</span>
                <span className="text-[#17191a]">{tier}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#777a7c]">Pledge</span>
                <span className="text-[#17191a]">{profile.pledgeSigned ? 'Signed' : 'Pending'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#777a7c]">Contributions</span>
                <span className="text-[#17191a]">{profile.contributions}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#777a7c]">+Colonia Plot</span>
                <span className="text-[#17191a]">{plotSelection.plotId}</span>
              </div>
            </div>
          </div>

          <nav className="space-y-1.5">
            {[
              { id: 'matchmaking', label: 'AI Matchmaking', icon: Sparkles },
              { id: 'messaging', label: 'E2EE Messaging', icon: Lock },
              { id: 'campaigns', label: 'Collective Action', icon: Layers },
              { id: 'events', label: 'Events & Salons', icon: Calendar },
            ].map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              if (!isAuthenticated) {
    return <AuthPage />;
  }

  return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id as AppTab)}
                  className={`flex w-full items-center gap-3 border px-4 py-3 text-left text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                    active
                      ? 'border-[#17191a] bg-[#17191a] text-white'
                      : 'border-[#dedfe0] bg-white text-[#565b5e] hover:border-[#17191a] hover:text-[#17191a]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        <main className="lg:col-span-9">
          {activeTab === 'matchmaking' && (
            <div className="space-y-6">
              <div className="border-b border-[#dedfe0] pb-4">
                <h2 className="font-serif-garamond text-3xl text-[#17191a]">
                  AI “Superintelligence” Matchmaking
                </h2>
                <p className="mt-1 text-sm text-[#565b5e]">
                  Double opt-in introductions curated from member profiles, research goals, and +Colonia initiatives.
                </p>
              </div>

              <div className="grid gap-5">
                {matches.map((m) => {
                  const decision = matchDecisions[m.id];
                  if (!isAuthenticated) {
    return <AuthPage />;
  }

  return (
                    <div key={m.id} className="border border-[#dedfe0] bg-white p-6">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-3">
                            <h3 className="font-serif-garamond text-2xl text-[#17191a]">{m.name}</h3>
                            <span className="border border-[#dedfe0] bg-[#fafbfb] px-2.5 py-0.5 font-mono-chivo text-[10px] uppercase tracking-wider text-[#565b5e]">
                              {m.tier}
                            </span>
                          </div>
                          <div className="mt-1 font-mono-chivo text-xs text-[#777a7c]">
                            {m.discipline} · {m.city}
                          </div>
                        </div>

                        {decision ? (
                          <span className="border border-[#dedfe0] bg-[#fafbfb] px-3 py-1 font-mono-chivo text-xs uppercase text-[#17191a]">
                            {decision === 'accepted' ? 'Intro Accepted (Opt-In Sent)' : 'Passed'}
                          </span>
                        ) : (
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => decideMatch(m.id, 'passed')}
                              className="inline-flex items-center gap-1.5 border border-[#dedfe0] px-3.5 py-2 text-xs uppercase tracking-wider text-[#565b5e] hover:border-[#17191a] cursor-pointer"
                            >
                              <X className="h-3.5 w-3.5" />
                              <span>Pass</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => decideMatch(m.id, 'accepted')}
                              className="inline-flex items-center gap-1.5 bg-[#17191a] px-4 py-2 text-xs uppercase tracking-wider text-white hover:bg-[#383b3d] cursor-pointer"
                            >
                              <Check className="h-3.5 w-3.5" />
                              <span>Opt-In Intro</span>
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="mt-4 border-l-2 border-[#17191a] pl-4">
                        <div className="font-mono-chivo text-[10px] uppercase tracking-widest text-[#777a7c]">
                          Shared Objective: {m.sharedGoal}
                        </div>
                        <p className="mt-1.5 text-sm text-[#565b5e]">{m.rationale}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'messaging' && (
            <div className="grid h-[580px] border border-[#dedfe0] bg-white md:grid-cols-12">
              <div className="border-b border-[#dedfe0] md:col-span-4 md:border-b-0 md:border-r">
                <div className="border-b border-[#dedfe0] px-4 py-3 eyebrow">
                  Encrypted Channels &amp; DMs
                </div>
                <div className="divide-y divide-[#dedfe0]">
                  {[
                    { id: 'colonia-builders', name: '# +colonia-builders', sub: 'Group · 48 members' },
                    { id: 'nyc-salon', name: '# nyc-salons', sub: 'Group · 112 members' },
                    { id: 'dm-aria', name: 'Aria Chen', sub: 'Direct · Steel Visa' },
                  ].map((ch) => (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => setActiveThread(ch.id)}
                      className={`w-full px-4 py-3.5 text-left transition-colors cursor-pointer ${
                        activeThread === ch.id
                          ? 'bg-[#fafbfb] text-[#17191a] font-medium'
                          : 'text-[#565b5e] hover:bg-[#fafbfb]'
                      }`}
                    >
                      <div className="text-sm">{ch.name}</div>
                      <div className="mt-0.5 font-mono-chivo text-[10px] text-[#777a7c]">{ch.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col md:col-span-8">
                <div className="flex items-center justify-between border-b border-[#dedfe0] px-5 py-3">
                  <span className="font-mono-chivo text-xs text-[#17191a]">
                    {activeThread === 'dm-aria' ? 'Aria Chen' : `#${activeThread}`}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono-chivo text-[10px] uppercase tracking-wider text-emerald-700">
                    <Lock className="h-3 w-3" />
                    <span>E2EE Verified</span>
                  </span>
                </div>

                <div className="flex-1 space-y-4 overflow-y-auto p-5">
                  {(threads[activeThread] || []).map((msg) => (
                    <div
                      key={msg.id}
                      className={`border p-3.5 ${
                        msg.isOwn
                          ? 'ml-10 border-[#17191a] bg-[#fafbfb]'
                          : 'mr-10 border-[#dedfe0] bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono-chivo text-[10px] text-[#777a7c]">
                        <span className="text-[#17191a]">
                          {msg.sender} · {msg.role}
                        </span>
                        <span>{msg.timestamp}</span>
                      </div>
                      <p className="mt-1.5 text-sm text-[#17191a]">{msg.content}</p>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendMessage(activeThread, chatInput);
                    setChatInput('');
                  }}
                  className="flex gap-2 border-t border-[#dedfe0] p-3"
                >
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Send encrypted message..."
                    className="flex-1 border border-[#dedfe0] bg-[#fafbfb] px-3.5 py-2 text-sm text-[#17191a] focus:border-[#17191a] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 bg-[#17191a] px-4 py-2 text-xs uppercase tracking-wider text-white cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Send</span>
                  </button>
                </form>
              </div>
            </div>
          )}

          {activeTab === 'campaigns' && (
            <div className="space-y-6">
              <div className="border-b border-[#dedfe0] pb-4">
                <h2 className="font-serif-garamond text-3xl text-[#17191a]">
                  Collective Action Campaigns
                </h2>
                <p className="mt-1 text-sm text-[#565b5e]">
                  Organize, fund, and contribute to policy research, city-building infrastructure, and +Colonia fellowships. Official Binance Pay ID: <span className="font-mono-chivo text-[#17191a]">1296270793</span>
                </p>
              </div>

              <div className="grid gap-5">
                {campaigns.map((camp) => {
                  const raised = campaignFunding[camp.id] || 0;
                  const pct = Math.min(100, Math.round((raised / camp.goal) * 100));
                  const joined = joinedCampaignIds.includes(camp.id);

                  if (!isAuthenticated) {
    return <AuthPage />;
  }

  return (
                    <div key={camp.id} className="border border-[#dedfe0] bg-white p-6">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="max-w-xl">
                          <span className="eyebrow">{camp.category}</span>
                          <h3 className="mt-1.5 font-serif-garamond text-2xl text-[#17191a]">
                            {camp.title}
                          </h3>
                          <p className="mt-2 text-sm text-[#565b5e]">{camp.summary}</p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => toggleJoinCampaign(camp.id)}
                            className={`border px-4 py-2 text-xs uppercase tracking-wider cursor-pointer ${
                              joined
                                ? 'border-[#17191a] bg-[#fafbfb] text-[#17191a] font-medium'
                                : 'border-[#dedfe0] text-[#565b5e] hover:border-[#17191a]'
                            }`}
                          >
                            {joined ? 'Joined Initiative' : 'Collaborate'}
                          </button>
                          <button
                            type="button"
                            onClick={() => fundCampaign(camp.id, 1000)}
                            className="bg-[#17191a] px-4 py-2 text-xs uppercase tracking-wider text-white hover:bg-[#383b3d] cursor-pointer"
                          >
                            Pledge $1,000
                          </button>
                        </div>
                      </div>

                      <div className="mt-5">
                        <div className="flex justify-between font-mono-chivo text-xs text-[#565b5e]">
                          <span>
                            ${raised.toLocaleString()} raised of ${camp.goal.toLocaleString()}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Users className="h-3.5 w-3.5" />
                            {camp.members + (joined ? 1 : 0)} contributors
                          </span>
                        </div>
                        <div className="mt-2 h-1.5 w-full bg-[#e3e5e6]">
                          <div
                            className="h-full bg-[#17191a] transition-all duration-300"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'events' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#dedfe0] pb-4">
                <div>
                  <h2 className="font-serif-garamond text-3xl text-[#17191a]">
                    Events &amp; Local Spaces Directory
                  </h2>
                  <p className="mt-1 text-sm text-[#565b5e]">
                    Member-hosted dinners, intellectual salons, and +Colonia briefings worldwide.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {['All', 'New York', 'Buenos Aires', 'Lisbon', 'London'].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCityFilter(c)}
                      className={`border px-3 py-1.5 font-mono-chivo text-[11px] uppercase tracking-wider cursor-pointer ${
                        cityFilter === c
                          ? 'border-[#17191a] bg-[#17191a] text-white'
                          : 'border-[#dedfe0] bg-white text-[#565b5e] hover:border-[#17191a]'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {filteredEvents.map((evt) => {
                  const isGoing = rsvpedEventIds.includes(evt.id);
                  if (!isAuthenticated) {
    return <AuthPage />;
  }

  return (
                    <div key={evt.id} className="flex flex-col justify-between border border-[#dedfe0] bg-white p-6">
                      <div>
                        <div className="flex items-center justify-between font-mono-chivo text-[10px] uppercase tracking-widest text-[#777a7c]">
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {evt.city}
                          </span>
                          <span>{evt.spots}</span>
                        </div>
                        <h3 className="mt-3 font-serif-garamond text-2xl text-[#17191a]">
                          {evt.title}
                        </h3>
                        <div className="mt-2 font-mono-chivo text-xs text-[#565b5e]">{evt.date}</div>
                        <div className="mt-1 text-xs text-[#777a7c]">Host: {evt.host}</div>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleRsvp(evt.id)}
                        className={`mt-6 flex w-full items-center justify-center gap-2 border py-2.5 text-xs uppercase tracking-widest transition-colors cursor-pointer ${
                          isGoing
                            ? 'border-[#17191a] bg-[#fafbfb] text-[#17191a] font-medium'
                            : 'border-[#17191a] bg-[#17191a] text-white hover:bg-[#383b3d]'
                        }`}
                      >
                        {isGoing ? (
                          <>
                            <Check className="h-4 w-4" />
                            <span>RSVP Confirmed</span>
                          </>
                        ) : (
                          <>
                            <span>RSVP to Salon</span>
                            <ArrowUpRight className="h-4 w-4" />
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </main>
      </div>

      {showPledgeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg border border-[#dedfe0] bg-white p-8 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#dedfe0] pb-4">
              <span className="eyebrow">Steel Visa / Citizen Upgrade</span>
              <button
                type="button"
                onClick={() => setShowPledgeModal(false)}
                className="text-[#777a7c] hover:text-[#17191a]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <h3 className="mt-5 font-serif-garamond text-3xl text-[#17191a]">
              The Praxis Citizen Pledge
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#565b5e]">
              Active Nomad members who contribute to Collective Action, attend salons, and affirm the Praxis Citizen Pledge upgrade to Steel Visa / Citizen status—unlocking priority access to +Colonia housing and fellowships.
            </p>

            <div className="mt-5 border border-[#dedfe0] bg-[#fafbfb] p-4 font-serif-garamond italic text-base text-[#17191a]">
              “I pledge to build enduring institutions with integrity, uphold classical civic standards, and contribute constructively to the Praxis community and +Colonia settlement.”
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowPledgeModal(false)}
                className="border border-[#dedfe0] px-4 py-2.5 text-xs uppercase tracking-wider text-[#565b5e]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSignPledge}
                className="bg-[#17191a] px-5 py-2.5 text-xs uppercase tracking-wider text-white hover:bg-[#383b3d]"
              >
                Sign Pledge &amp; Activate Steel Visa
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

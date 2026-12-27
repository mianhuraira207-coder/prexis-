import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export type MembershipTier = 'Applicant' | 'Nomad' | 'Steel Visa / Citizen';

export interface UserAccount {
  firstName: string;
  surname: string;
  email: string;
  phoneCode: string;
  phone: string;
  password: string;
  ctmAgreed: boolean;
  createdAt: string;
}

export interface ApplicantProfile {
  name: string;
  discipline: string;
  city: string;
  summary: string;
  dossierId: string;
  admissionsCompleted: boolean;
  pledgeSigned: boolean;
  contributions: number;
}

export interface PlotSelection {
  plotId: string;
  residenceStyle: 'Limestone Villa' | 'Colonnade Townhouse' | 'Glass Pavilion' | 'Courtyard Atelier';
  facadeFinish: 'Honed Travertine' | 'Carrara Monochrome' | 'Basalt & Limestone';
  courtyardFeature: 'Olive Grove' | 'Reflecting Pool' | 'Sculpture Atrium';
  ownerLabel: string;
  invitedNeighbors: string[];
}

export interface ChatMessage {
  id: string;
  sender: string;
  role: string;
  content: string;
  timestamp: string;
  isOwn?: boolean;
}

export interface PlotBooking {
  id: string;
  plotId: string;
  residenceStyle: string;
  facadeFinish: string;
  fullName: string;
  email: string;
  amountUsdt: number;
  paymentMethod: 'Binance Pay' | 'USDT Wallet';
  network: string;
  binanceTxId: string;
  status: 'Pending Verification' | 'Confirmed';
  createdAt: string;
}

interface PraxisContextValue {
  isAuthenticated: boolean;
  isSupabaseConnected: boolean;
  currentUser: UserAccount | null;
  createAccount: (data: Omit<UserAccount, 'createdAt'>) => Promise<{ ok: boolean; error?: string }>;
  signIn: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  signOut: () => Promise<void>;
  tier: MembershipTier;
  setTier: (tier: MembershipTier) => void;
  profile: ApplicantProfile;
  updateProfile: (partial: Partial<ApplicantProfile>) => void;
  plotSelection: PlotSelection;
  updatePlotSelection: (partial: Partial<PlotSelection>) => void;
  rsvpedEventIds: string[];
  toggleRsvp: (eventId: string) => void;
  joinedCampaignIds: string[];
  toggleJoinCampaign: (campaignId: string) => void;
  campaignFunding: Record<string, number>;
  fundCampaign: (campaignId: string, amount: number) => void;
  matchDecisions: Record<string, 'accepted' | 'passed'>;
  decideMatch: (matchId: string, decision: 'accepted' | 'passed') => void;
  threads: Record<string, ChatMessage[]>;
  sendMessage: (threadId: string, content: string) => void;
  bookings: PlotBooking[];
  createBooking: (booking: Omit<PlotBooking, 'id' | 'status' | 'createdAt'>) => Promise<{ ok: boolean; error?: string }>;
}

const initialThreads: Record<string, ChatMessage[]> = {
  'colonia-builders': [
    {
      id: 'm1',
      sender: 'Elena Vance',
      role: 'Steel Visa · Urban Architect',
      content: 'Reviewed the +Colonia Phase I coastal setback schematics. Limestone promenade grades are finalized for Q2 2027.',
      timestamp: '09:14',
    },
    {
      id: 'm2',
      sender: 'Marcus Thorne',
      role: 'Citizen · Energy Systems',
      content: 'Microgrid solar + battery storage specs are uploaded to the Collective Action board. Looking for two civil engineers.',
      timestamp: '09:28',
    },
  ],
  'nyc-salon': [
    {
      id: 'm3',
      sender: 'Soren Lindqvist',
      role: 'Nomad · Bio-Founder',
      content: 'Hosting a private classical philosophy & frontier cities salon in Tribeca this Thursday at 19:30.',
      timestamp: 'Yesterday',
    },
  ],
  'dm-aria': [
    {
      id: 'm4',
      sender: 'Aria Chen',
      role: 'Steel Visa · AI Researcher',
      content: 'Saw our Superintelligence Matchmaking intro—would love to compare notes on civic governance primitives before the Lisbon salon.',
      timestamp: '14:02',
    },
  ],
};

const PraxisContext = createContext<PraxisContextValue | undefined>(undefined);

const ACCOUNTS_KEY = 'praxis_accounts_v1';
const SESSION_KEY = 'praxis_session_v1';
const BOOKINGS_KEY = 'praxis_bookings_v1';

export const PraxisProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [accounts, setAccounts] = useState<UserAccount[]>(() => {
    try {
      const raw = localStorage.getItem(ACCOUNTS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() => {
    try {
      const email = localStorage.getItem(SESSION_KEY);
      if (!email) return null;
      const raw = localStorage.getItem(ACCOUNTS_KEY);
      const list: UserAccount[] = raw ? JSON.parse(raw) : [];
      return list.find((a) => a.email.toLowerCase() === email.toLowerCase()) || null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
    } catch {
      // ignore storage errors
    }
  }, [accounts]);

  const [tier, setTier] = useState<MembershipTier>('Nomad');
  const [profile, setProfile] = useState<ApplicantProfile>(() => ({
    name: currentUser ? `${currentUser.firstName} ${currentUser.surname}` : 'Alexander Vance',
    discipline: 'Founder & Systems Architect',
    city: 'New York / Montevideo',
    summary: 'Building resilient urban infrastructure and sovereign-grade digital coordination tools.',
    dossierId: 'PRX-8841-COL',
    admissionsCompleted: false,
    pledgeSigned: false,
    contributions: 4,
  }));

  const [plotSelection, setPlotSelection] = useState<PlotSelection>({
    plotId: 'A-04',
    residenceStyle: 'Limestone Villa',
    facadeFinish: 'Honed Travertine',
    courtyardFeature: 'Reflecting Pool',
    ownerLabel: 'Vance Residence',
    invitedNeighbors: ['aria.chen@prx.city'],
  });

  const [rsvpedEventIds, setRsvpedEventIds] = useState<string[]>(['evt-nyc-salon']);
  const [joinedCampaignIds, setJoinedCampaignIds] = useState<string[]>(['camp-charter']);
  const [campaignFunding, setCampaignFunding] = useState<Record<string, number>>({
    'camp-charter': 42000,
    'camp-microgrid': 86500,
    'camp-fellowship': 29000,
  });
  const [matchDecisions, setMatchDecisions] = useState<Record<string, 'accepted' | 'passed'>>({});
  const [threads, setThreads] = useState<Record<string, ChatMessage[]>>(initialThreads);
  const [bookings, setBookings] = useState<PlotBooking[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKINGS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
    } catch {
      // ignore storage errors
    }
  }, [bookings]);

  const createAccount = async (data: Omit<UserAccount, 'createdAt'>) => {
    const emailNorm = data.email.trim().toLowerCase();

    if (isSupabaseConfigured && supabase) {
      const { data: authData, error: authErr } = await supabase.auth.signUp({
        email: emailNorm,
        password: data.password,
        options: {
          data: {
            first_name: data.firstName,
            surname: data.surname,
            phone_code: data.phoneCode,
            phone: data.phone,
          },
        },
      });
      if (authErr) return { ok: false, error: authErr.message };
      if (authData.user) {
        await supabase.from('profiles').upsert({
          id: authData.user.id,
          first_name: data.firstName,
          surname: data.surname,
          email: emailNorm,
          phone_code: data.phoneCode,
          phone: data.phone,
          ctm_agreed: data.ctmAgreed,
          tier: 'Nomad',
        });
      }
    }

    if (accounts.some((a) => a.email.toLowerCase() === emailNorm)) {
      return { ok: false, error: 'An account with this email already exists. Please sign in.' };
    }
    const newAcc: UserAccount = {
      ...data,
      email: emailNorm,
      createdAt: new Date().toISOString(),
    };
    setAccounts((prev) => [...prev, newAcc]);
    setCurrentUser(newAcc);
    localStorage.setItem(SESSION_KEY, emailNorm);
    setProfile((p) => ({
      ...p,
      name: `${newAcc.firstName} ${newAcc.surname}`.trim(),
    }));
    setTier('Nomad');
    return { ok: true };
  };

  const signIn = async (email: string, password: string) => {
    const emailNorm = email.trim().toLowerCase();

    if (isSupabaseConfigured && supabase) {
      const { data: authData, error: authErr } = await supabase.auth.signInWithPassword({
        email: emailNorm,
        password,
      });
      if (authErr) return { ok: false, error: authErr.message };
      if (authData.user) {
        const { data: prof } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', authData.user.id)
          .single();
        const acc: UserAccount = {
          firstName: prof?.first_name || 'Member',
          surname: prof?.surname || '',
          email: emailNorm,
          phoneCode: prof?.phone_code || '+1',
          phone: prof?.phone || '',
          password: '',
          ctmAgreed: Boolean(prof?.ctm_agreed),
          createdAt: prof?.created_at || new Date().toISOString(),
        };
        setCurrentUser(acc);
        localStorage.setItem(SESSION_KEY, emailNorm);
        setProfile((p) => ({
          ...p,
          name: `${acc.firstName} ${acc.surname}`.trim(),
        }));
        return { ok: true };
      }
    }

    const found = accounts.find((a) => a.email.toLowerCase() === emailNorm);
    if (!found) {
      return { ok: false, error: 'No account found for this email. Create an account first.' };
    }
    if (found.password !== password) {
      return { ok: false, error: 'Incorrect password. Please try again.' };
    }
    setCurrentUser(found);
    localStorage.setItem(SESSION_KEY, emailNorm);
    setProfile((p) => ({
      ...p,
      name: `${found.firstName} ${found.surname}`.trim(),
    }));
    return { ok: true };
  };

  const signOut = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setCurrentUser(null);
    localStorage.removeItem(SESSION_KEY);
  };

  const updateProfile = (partial: Partial<ApplicantProfile>) => {
    setProfile((prev) => ({ ...prev, ...partial }));
  };

  const updatePlotSelection = (partial: Partial<PlotSelection>) => {
    setPlotSelection((prev) => ({ ...prev, ...partial }));
  };

  const toggleRsvp = (eventId: string) => {
    setRsvpedEventIds((prev) =>
      prev.includes(eventId) ? prev.filter((id) => id !== eventId) : [...prev, eventId]
    );
  };

  const toggleJoinCampaign = (campaignId: string) => {
    setJoinedCampaignIds((prev) => {
      const exists = prev.includes(campaignId);
      if (!exists) {
        setProfile((p) => ({ ...p, contributions: p.contributions + 1 }));
      }
      return exists ? prev.filter((id) => id !== campaignId) : [...prev, campaignId];
    });
  };

  const fundCampaign = (campaignId: string, amount: number) => {
    setCampaignFunding((prev) => ({
      ...prev,
      [campaignId]: (prev[campaignId] || 0) + amount,
    }));
    setProfile((p) => ({ ...p, contributions: p.contributions + 1 }));
  };

  const decideMatch = (matchId: string, decision: 'accepted' | 'passed') => {
    setMatchDecisions((prev) => ({ ...prev, [matchId]: decision }));
  };

  const sendMessage = (threadId: string, content: string) => {
    if (!content.trim()) return;
    const now = new Date();
    const timestamp = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const msg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: profile.name,
      role: `${tier} · ${profile.discipline.split(' ')[0]}`,
      content: content.trim(),
      timestamp,
      isOwn: true,
    };
    setThreads((prev) => ({
      ...prev,
      [threadId]: [...(prev[threadId] || []), msg],
    }));
  };

  const createBooking = async (
    data: Omit<PlotBooking, 'id' | 'status' | 'createdAt'>
  ): Promise<{ ok: boolean; error?: string }> => {
    if (!data.binanceTxId.trim()) {
      return { ok: false, error: 'Please enter your Binance Order ID or Transaction Hash (TxID).' };
    }

    if (isSupabaseConfigured && supabase) {
      const { data: userRes } = await supabase.auth.getUser();
      const { error } = await supabase.from('plot_bookings').insert({
        user_id: userRes?.user?.id || null,
        plot_id: data.plotId,
        residence_style: data.residenceStyle,
        facade_finish: data.facadeFinish,
        full_name: data.fullName,
        email: data.email,
        amount_usdt: data.amountUsdt,
        payment_method: data.paymentMethod,
        network: data.network,
        binance_tx_id: data.binanceTxId.trim(),
        status: 'Pending Verification',
      });
      if (error) return { ok: false, error: error.message };
    }

    const newBooking: PlotBooking = {
      ...data,
      id: `BK-${Math.floor(10000 + Math.random() * 89999)}`,
      status: 'Pending Verification',
      createdAt: new Date().toISOString(),
    };
    setBookings((prev) => [newBooking, ...prev]);
    return { ok: true };
  };

  return (
    <PraxisContext.Provider
      value={{
        isAuthenticated: Boolean(currentUser),
        isSupabaseConnected: isSupabaseConfigured,
        currentUser,
        createAccount,
        signIn,
        signOut,
        tier,
        setTier,
        profile,
        updateProfile,
        plotSelection,
        updatePlotSelection,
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
        bookings,
        createBooking,
      }}
    >
      {children}
    </PraxisContext.Provider>
  );
};

export const usePraxis = (): PraxisContextValue => {
  const ctx = useContext(PraxisContext);
  if (!ctx) throw new Error('usePraxis must be used within PraxisProvider');
  return ctx;
};

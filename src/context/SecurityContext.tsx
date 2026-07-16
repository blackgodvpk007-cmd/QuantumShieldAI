import React, { createContext, useContext, useState } from 'react';

export interface Alert {
  id: string;
  user: string;
  account: string;
  riskScore: number;
  threat: string;
  location: string;
  device: string;
  time: string;
  status: 'Open' | 'Investigating' | 'Resolved' | 'Dismissed';
  deviceFingerprint: string;
  beneficiary: string;
  merchant: string;
  ip: string;
  amount: string;
  reasonCards: string[];
  aiConfidence: number;
  latitude: number;
  longitude: number;
}

export interface SecurityContextType {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: { name: string; role: string; avatar: string } | null;
  login: (username: string) => boolean;
  logout: () => void;
  alerts: Alert[];
  updateAlertStatus: (id: string, status: Alert['status']) => void;
  selectedAlertId: string | null;
  setSelectedAlertId: (id: string | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  riskFilter: string;
  setRiskFilter: (filter: string) => void;
  locationFilter: string;
  setLocationFilter: (filter: string) => void;
  threatFilter: string;
  setThreatFilter: (filter: string) => void;
  notifications: string[];
  addNotification: (message: string) => void;
  settings: {
    mfaEnabled: boolean;
    apiLogging: boolean;
    aiAutomationLevel: number;
    siemIntegration: string;
  };
  updateSettings: (key: string, value: any) => void;
}

const initialAlerts: Alert[] = [
  {
    id: "QS-2026-904",
    user: "Sarah Jenkins",
    account: "9021-3829-10",
    riskScore: 94,
    threat: "API Credential Abuse & VPN Detected",
    location: "Frankfurt, Germany",
    device: "Linux / Firefox (Headless)",
    time: "10 mins ago",
    status: "Open",
    deviceFingerprint: "DEV-8392",
    beneficiary: "Quantum Escrow Inc",
    merchant: "Crypto-pay Settlement",
    ip: "193.109.84.12",
    amount: "$240,000",
    reasonCards: ["VPN Detected", "New Device", "High Amount", "Failed Logins", "New Beneficiary"],
    aiConfidence: 98.4,
    latitude: 50.1107,
    longitude: 8.6821
  },
  {
    id: "QS-2026-903",
    user: "Michael Chang",
    account: "8472-1029-44",
    riskScore: 82,
    threat: "Session Hijacking / Location Jump",
    location: "Shenzhen, China",
    device: "Windows 11 / Chrome",
    time: "23 mins ago",
    status: "Investigating",
    deviceFingerprint: "DEV-1029",
    beneficiary: "Zhejiang Export Ltd",
    merchant: "Direct Clearing",
    ip: "220.181.108.5",
    amount: "$1,250,000",
    reasonCards: ["Foreign Login", "VPN Detected", "High Amount"],
    aiConfidence: 89.2,
    latitude: 22.5431,
    longitude: 114.0579
  },
  {
    id: "QS-2026-902",
    user: "Elena Rostova",
    account: "3381-4920-55",
    riskScore: 71,
    threat: "Multiple Failed Logins / Account Lockout Attempt",
    location: "Moscow, Russia",
    device: "Android 14 / Banking App v4.2",
    time: "45 mins ago",
    status: "Open",
    deviceFingerprint: "DEV-7729",
    beneficiary: "Personal Wallet 9",
    merchant: "Qiwi Transfer",
    ip: "95.105.10.84",
    amount: "$12,500",
    reasonCards: ["Failed Logins", "New Device", "VPN Detected"],
    aiConfidence: 91.5,
    latitude: 55.7558,
    longitude: 37.6173
  },
  {
    id: "QS-2026-901",
    user: "David Miller",
    account: "1192-3849-02",
    riskScore: 89,
    threat: "Privilege Escalation & Wire Fraud Bypass",
    location: "New York, USA",
    device: "macOS Sonoma / Safari",
    time: "1 hour ago",
    status: "Open",
    deviceFingerprint: "DEV-0492",
    beneficiary: "Direct Transfer",
    merchant: "ACH Auto-Debit",
    ip: "72.229.28.18",
    amount: "$450,000",
    reasonCards: ["New Beneficiary", "High Amount", "New Device", "Failed Logins"],
    aiConfidence: 94.1,
    latitude: 40.7128,
    longitude: -74.0060
  },
  {
    id: "QS-2026-900",
    user: "Amara Nwosu",
    account: "7729-1039-84",
    riskScore: 45,
    threat: "Anomalous Wire Transfer Request",
    location: "Lagos, Nigeria",
    device: "iOS 17 / iPhone 15",
    time: "2 hours ago",
    status: "Resolved",
    deviceFingerprint: "DEV-1182",
    beneficiary: "Local Clearing Account",
    merchant: "E-Commerce Gateway",
    ip: "102.89.2.14",
    amount: "$65,000",
    reasonCards: ["Foreign Login", "New Device"],
    aiConfidence: 62.0,
    latitude: 6.5244,
    longitude: 3.3792
  },
  {
    id: "QS-2026-899",
    user: "Liam O'Connor",
    account: "2019-3382-77",
    riskScore: 15,
    threat: "Minor Login Discrepancy",
    location: "Dublin, Ireland",
    device: "macOS / Chrome",
    time: "4 hours ago",
    status: "Dismissed",
    deviceFingerprint: "DEV-4920",
    beneficiary: "Internal Checking",
    merchant: "Quantum Brokerage",
    ip: "185.12.14.88",
    amount: "$5,000",
    reasonCards: ["VPN Detected"],
    aiConfidence: 18.2,
    latitude: 53.3498,
    longitude: -6.2603
  },
  {
    id: "QS-2026-898",
    user: "Yuki Tanaka",
    account: "6628-9920-11",
    riskScore: 96,
    threat: "Sim Swap & Hostile Account Takeover",
    location: "Tokyo, Japan",
    device: "Unknown Mobile / API Node",
    time: "5 hours ago",
    status: "Open",
    deviceFingerprint: "DEV-9920",
    beneficiary: "Panama Trust Co",
    merchant: "Offshore Clearing",
    ip: "118.103.44.91",
    amount: "$3,800,000",
    reasonCards: ["New Device", "Foreign Login", "High Amount", "New Beneficiary", "Failed Logins"],
    aiConfidence: 99.8,
    latitude: 35.6762,
    longitude: 139.6503
  },
  {
    id: "QS-2026-897",
    user: "Marcus Aurelius",
    account: "4491-0392-88",
    riskScore: 68,
    threat: "Credential Stuffing Attempt",
    location: "Rome, Italy",
    device: "Windows 10 / Firefox",
    time: "6 hours ago",
    status: "Resolved",
    deviceFingerprint: "DEV-4328",
    beneficiary: "Roma Brokerage",
    merchant: "Vatican Securities",
    ip: "82.112.93.10",
    amount: "$88,000",
    reasonCards: ["Failed Logins", "VPN Detected"],
    aiConfidence: 74.5,
    latitude: 41.9028,
    longitude: 12.4964
  }
];

const SecurityContext = createContext<SecurityContextType | undefined>(undefined);

export const SecurityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<string>('Dashboard');
  const [user, setUser] = useState<SecurityContextType['user']>(null);
  const [alerts, setAlerts] = useState<Alert[]>(initialAlerts);
  const [selectedAlertId, setSelectedAlertId] = useState<string | null>(initialAlerts[0].id); // default to first alert
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [riskFilter, setRiskFilter] = useState<string>('All');
  const [locationFilter, setLocationFilter] = useState<string>('All');
  const [threatFilter, setThreatFilter] = useState<string>('All');
  const [notifications, setNotifications] = useState<string[]>([
    "CRITICAL: Alert QS-2026-904 high risk action detected (94/100)",
    "WARNING: Failed login limit exceeded for Sarah Jenkins",
    "INFO: Global SOC threat sync complete"
  ]);
  const [settings, setSettings] = useState({
    mfaEnabled: true,
    apiLogging: true,
    aiAutomationLevel: 85,
    siemIntegration: "CrowdStrike Falcon"
  });

  const login = (username: string): boolean => {
    // Simply check for mock credentials
    if (username.trim()) {
      setUser({
        name: username,
        role: "Tier 3 Threat Analyst",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop"
      });
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    setActiveTab('Dashboard');
  };

  const updateAlertStatus = (id: string, status: Alert['status']) => {
    setAlerts(prevAlerts =>
      prevAlerts.map(alert =>
        alert.id === id ? { ...alert, status } : alert
      )
    );
    addNotification(`Alert ${id} status updated to ${status}`);
  };

  const addNotification = (message: string) => {
    setNotifications(prev => [message, ...prev.slice(0, 19)]);
  };

  const updateSettings = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    addNotification(`System settings updated: ${key} = ${value}`);
  };

  return (
    <SecurityContext.Provider
      value={{
        activeTab,
        setActiveTab,
        user,
        login,
        logout,
        alerts,
        updateAlertStatus,
        selectedAlertId,
        setSelectedAlertId,
        searchQuery,
        setSearchQuery,
        riskFilter,
        setRiskFilter,
        locationFilter,
        setLocationFilter,
        threatFilter,
        setThreatFilter,
        notifications,
        addNotification,
        settings,
        updateSettings
      }}
    >
      {children}
    </SecurityContext.Provider>
  );
};

export const useSecurity = () => {
  const context = useContext(SecurityContext);
  if (!context) {
    throw new Error('useSecurity must be used within a SecurityProvider');
  }
  return context;
};

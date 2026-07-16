import React, { createContext, useContext, useState, useEffect } from 'react';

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

export interface DashboardStats {
  total_transactions: number;
  fraud_alerts: number;
  blocked_attacks: number;
  high_risk_accounts: number;
}

export interface SecurityContextType {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: { name: string; role: string; avatar: string } | null;
  login: (username: string) => boolean;
  logout: () => void;
  alerts: Alert[];
  addAlert: (alert: Alert) => void;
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
  dashboardStats: DashboardStats | null;
  fetchDashboardStats: () => void;
  fetchAlerts: () => void;
}

const SecurityContext = createContext<SecurityContextType | undefined>(undefined);

export const SecurityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<string>('Dashboard');
  const [user, setUser] = useState<SecurityContextType['user']>(null);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [selectedAlertId, setSelectedAlertId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [riskFilter, setRiskFilter] = useState<string>('All');
  const [locationFilter, setLocationFilter] = useState<string>('All');
  const [threatFilter, setThreatFilter] = useState<string>('All');
  const [notifications, setNotifications] = useState<string[]>([]);
  const [settings, setSettings] = useState({
    mfaEnabled: true,
    apiLogging: true,
    aiAutomationLevel: 85,
    siemIntegration: "CrowdStrike Falcon"
  });
  const [dashboardStats, setDashboardStats] = useState<DashboardStats | null>(null);

  const fetchAlerts = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/alerts?limit=50');
      const data = await res.json();
      if (data.alerts) {
        const mappedAlerts = data.alerts.map((a: any) => ({
          id: a.id,
          user: a.user_id,
          account: `ACC-${a.user_id}`,
          riskScore: a.risk_score,
          threat: a.message || "Fraud Alert",
          location: "Unknown",
          device: "Unknown",
          time: a.created_at,
          status: a.status === 'OPEN' ? 'Open' : a.status === 'UNDER_INVESTIGATION' ? 'Investigating' : 'Resolved',
          deviceFingerprint: "DEV-XX",
          beneficiary: "Unknown",
          merchant: "Unknown",
          ip: "0.0.0.0",
          amount: "$0.00",
          reasonCards: [],
          aiConfidence: a.risk_score,
          latitude: 0,
          longitude: 0
        }));
        setAlerts(mappedAlerts);
        if (mappedAlerts.length > 0 && !selectedAlertId) setSelectedAlertId(mappedAlerts[0].id);
      }
    } catch (error) {
      console.error('Failed to fetch alerts', error);
    }
  };

  const fetchDashboardStats = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/dashboard');
      const data = await res.json();
      if (!data.error) {
        setDashboardStats(data);
      }
    } catch (error) {
      console.error('Failed to fetch dashboard stats', error);
    }
  };

  useEffect(() => {
    fetchAlerts();
    fetchDashboardStats();
    const interval = setInterval(() => {
        fetchAlerts();
        fetchDashboardStats();
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  const login = (username: string): boolean => {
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

  const addAlert = (alert: Alert) => {
    setAlerts(prev => [alert, ...prev]);
    addNotification(`NEW ALERT: ${alert.id} - ${alert.threat}`);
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
        addAlert,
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
        updateSettings,
        dashboardStats,
        fetchDashboardStats,
        fetchAlerts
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

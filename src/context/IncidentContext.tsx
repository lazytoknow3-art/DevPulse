import React, { createContext, useContext, useState, useEffect } from 'react';
import { Incident, IncidentSeverity, IncidentStatus } from '../types';
import { mockIncidents as initialIncidents } from '../services/mockData';

interface IncidentContextType {
  incidents: Incident[];
  addIncident: (incident: Omit<Incident, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateIncident: (id: string, updates: Partial<Incident>) => Promise<void>;
  deleteIncident: (id: string) => Promise<void>;
}

const IncidentContext = createContext<IncidentContextType | undefined>(undefined);

export function IncidentProvider({ children }: { children: React.ReactNode }) {
  const [incidents, setIncidents] = useState<Incident[]>(() => {
    const saved = localStorage.getItem('devpulse_incidents');
    return saved ? JSON.parse(saved) : initialIncidents;
  });

  useEffect(() => {
    localStorage.setItem('devpulse_incidents', JSON.stringify(incidents));
  }, [incidents]);

  const addIncident = async (incidentData: Omit<Incident, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newIncident: Incident = {
      ...incidentData,
      id: `INC-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setIncidents(prev => [newIncident, ...prev]);
  };

  const updateIncident = async (id: string, updates: Partial<Incident>) => {
    setIncidents(prev => prev.map(inc => 
      inc.id === id ? { ...inc, ...updates, updatedAt: new Date().toISOString() } : inc
    ));
  };

  const deleteIncident = async (id: string) => {
    setUsers(prev => prev.filter(inc => inc.id !== id));
  };

  return (
    <IncidentContext.Provider value={{ incidents, addIncident, updateIncident, deleteIncident }}>
      {children}
    </IncidentContext.Provider>
  );
}

export function useIncidents() {
  const context = useContext(IncidentContext);
  if (context === undefined) {
    throw new Error('useIncidents must be used within an IncidentProvider');
  }
  return context;
}

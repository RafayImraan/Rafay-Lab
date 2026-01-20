'use client';

import { useState, useEffect, useCallback } from 'react';

interface InteractionRecord {
  serviceId: string;
  timestamp: number;
  action: 'hover' | 'click' | 'voice' | 'chat';
  duration?: number;
}

interface InteractionHistory {
  interactions: InteractionRecord[];
  addInteraction: (serviceId: string, action: 'hover' | 'click' | 'voice' | 'chat', duration?: number) => void;
  getServicePriority: (serviceId: string) => number;
  getRecentInteractions: (limit?: number) => InteractionRecord[];
  clearHistory: () => void;
}

const STORAGE_KEY = 'service-interactions';

export function useInteractionHistory(): InteractionHistory {
  const [interactions, setInteractions] = useState<InteractionRecord[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setInteractions(parsed);
      }
    } catch (error) {
      console.warn('Failed to load interaction history:', error);
    }
  }, []);

  // Save to localStorage whenever interactions change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(interactions));
    } catch (error) {
      console.warn('Failed to save interaction history:', error);
    }
  }, [interactions]);

  const addInteraction = useCallback((serviceId: string, action: 'hover' | 'click' | 'voice' | 'chat', duration?: number) => {
    const newInteraction: InteractionRecord = {
      serviceId,
      timestamp: Date.now(),
      action,
      duration,
    };

    setInteractions(prev => {
      // Keep only last 100 interactions to prevent storage bloat
      const updated = [newInteraction, ...prev].slice(0, 100);
      return updated;
    });
  }, []);

  const getServicePriority = useCallback((serviceId: string): number => {
    const serviceInteractions = interactions.filter(i => i.serviceId === serviceId);
    if (serviceInteractions.length === 0) return 0;

    // Calculate priority based on recency and frequency
    const now = Date.now();
    const recentInteractions = serviceInteractions.filter(i => now - i.timestamp < 7 * 24 * 60 * 60 * 1000); // Last 7 days

    let priority = 0;
    recentInteractions.forEach(interaction => {
      const age = (now - interaction.timestamp) / (24 * 60 * 60 * 1000); // Age in days
      const recencyScore = Math.max(0, 1 - age / 7); // Higher for more recent
      const actionWeight = interaction.action === 'click' ? 3 : interaction.action === 'voice' ? 2 : 1;
      priority += recencyScore * actionWeight;
    });

    return priority;
  }, [interactions]);

  const getRecentInteractions = useCallback((limit: number = 10): InteractionRecord[] => {
    return interactions.slice(0, limit);
  }, [interactions]);

  const clearHistory = useCallback(() => {
    setInteractions([]);
  }, []);

  return {
    interactions,
    addInteraction,
    getServicePriority,
    getRecentInteractions,
    clearHistory,
  };
}

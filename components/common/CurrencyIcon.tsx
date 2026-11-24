"use client";

import React from 'react';
import { DollarSign, Euro, PoundSterling } from 'lucide-react';
import { useSettings } from '@/context/SettingsContext';

interface CurrencyIconProps {
  className?: string;
}

export default function CurrencyIcon({ className = "w-4 h-4" }: CurrencyIconProps) {
  const { settings } = useSettings();

  switch (settings.currency) {
    case 'EUR':
      return <Euro className={className} />;
    case 'GBP':
      return <PoundSterling className={className} />;
    case 'USD':
    case 'CAD':
    case 'AUD':
    default:
      return <DollarSign className={className} />;
  }
}

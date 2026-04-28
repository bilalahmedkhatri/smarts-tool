"use client";

import { useSettings, Currency, Theme, DefaultUnit, NumberFormat } from '../context/SettingsContext';
import { X, DollarSign, Globe, Moon, Sun, Monitor, Ruler, Hash, Check, Zap, Gauge } from 'lucide-react';

interface OptionBtnProps {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

function OptionBtn({ active, onClick, children }: OptionBtnProps) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-bold transition-all ${
        active
          ? 'bg-white text-slate-900 shadow-sm ring-1 ring-slate-200'
          : 'text-slate-500 hover:text-slate-700'
      }`}
    >
      {active && <Check className="w-3 h-3 text-blue-500 shrink-0" />}
      {children}
    </button>
  );
}

function SettingRow({ label, hint, icon, children }: {
  label: string;
  hint?: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
          {icon}
        </div>
        <div>
          <p className="text-sm font-bold text-slate-800">{label}</p>
          {hint && <p className="text-[10px] text-slate-400 font-medium">{hint}</p>}
        </div>
      </div>
      <div className="flex bg-slate-100 p-1 rounded-xl gap-0.5 ml-1">
        {children}
      </div>
    </div>
  );
}

export default function SettingsPanel() {
  const { settings, update, settingsOpen, setSettingsOpen } = useSettings();

  return (
    <>
      {/* Backdrop */}
      {settingsOpen && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition-opacity"
          onClick={() => setSettingsOpen(false)}
        />
      )}

      {/* Drawer */}
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white shadow-2xl z-50 flex flex-col transition-transform duration-300 ease-out ${
          settingsOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-black text-slate-900">Preferences</h2>
            <p className="text-xs text-slate-400 font-medium mt-0.5">Customize your experience</p>
          </div>
          <button
            onClick={() => setSettingsOpen(false)}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-all"
            aria-label="Close settings"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Settings */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-7">

          {/* Theme */}
          <SettingRow
            label="Appearance"
            hint="Light, dark, or follow your system"
            icon={<Sun className="w-4 h-4" />}
          >
            <OptionBtn active={settings.theme === 'light'} onClick={() => update({ theme: 'light' as Theme })}>
              <Sun className="w-3.5 h-3.5" /> Light
            </OptionBtn>
            <OptionBtn active={settings.theme === 'dark'} onClick={() => update({ theme: 'dark' as Theme })}>
              <Moon className="w-3.5 h-3.5" /> Dark
            </OptionBtn>
            <OptionBtn active={settings.theme === 'system'} onClick={() => update({ theme: 'system' as Theme })}>
              <Monitor className="w-3.5 h-3.5" /> System
            </OptionBtn>
          </SettingRow>

          <div className="border-t border-slate-100" />

          {/* Currency */}
          <SettingRow
            label="Currency"
            hint="Used in all money calculations"
            icon={<DollarSign className="w-4 h-4" />}
          >
            {(['USD', 'EUR', 'GBP', 'CAD', 'AUD'] as Currency[]).map((c) => (
              <OptionBtn key={c} active={settings.currency === c} onClick={() => update({ currency: c })}>
                {c}
              </OptionBtn>
            ))}
          </SettingRow>

          <div className="border-t border-slate-100" />

          {/* Number Format */}
          <SettingRow
            label="Number Format"
            hint="How numbers are formatted in results"
            icon={<Globe className="w-4 h-4" />}
          >
            <OptionBtn active={settings.numberFormat === 'us'} onClick={() => update({ numberFormat: 'us' as NumberFormat })}>
              1,234.56
            </OptionBtn>
            <OptionBtn active={settings.numberFormat === 'eu'} onClick={() => update({ numberFormat: 'eu' as NumberFormat })}>
              1.234,56
            </OptionBtn>
            <OptionBtn active={settings.numberFormat === 'in'} onClick={() => update({ numberFormat: 'in' as NumberFormat })}>
              1,23,456
            </OptionBtn>
          </SettingRow>

          <div className="border-t border-slate-100" />

          {/* Compact Numbers */}
          <SettingRow
            label="Compact Numbers"
            hint="Show $1.2M instead of $1,200,000"
            icon={<Hash className="w-4 h-4" />}
          >
            <OptionBtn active={!settings.compactNumbers} onClick={() => update({ compactNumbers: false })}>
              Full
            </OptionBtn>
            <OptionBtn active={settings.compactNumbers} onClick={() => update({ compactNumbers: true })}>
              Compact
            </OptionBtn>
          </SettingRow>

          <div className="border-t border-slate-100" />

          {/* Default Unit System */}
          <SettingRow
            label="Default Units"
            hint="Default system for BMI calculator"
            icon={<Ruler className="w-4 h-4" />}
          >
            <OptionBtn active={settings.defaultUnit === 'imperial'} onClick={() => update({ defaultUnit: 'imperial' as DefaultUnit })}>
              Imperial
            </OptionBtn>
            <OptionBtn active={settings.defaultUnit === 'metric'} onClick={() => update({ defaultUnit: 'metric' as DefaultUnit })}>
              Metric
            </OptionBtn>
          </SettingRow>

          <div className="border-t border-slate-100" />

          {/* Expert Mode */}
          <SettingRow
            label="Expert Mode"
            hint="Hide detailed instructions and SEO content"
            icon={<Zap className="w-4 h-4" />}
          >
            <OptionBtn active={!settings.expertMode} onClick={() => update({ expertMode: false })}>
              Standard
            </OptionBtn>
            <OptionBtn active={settings.expertMode} onClick={() => update({ expertMode: true })}>
              Expert
            </OptionBtn>
          </SettingRow>

          <div className="border-t border-slate-100" />

          {/* Precision */}
          <SettingRow
            label="Precision"
            hint="Decimal places in calculations"
            icon={<Gauge className="w-4 h-4" />}
          >
            <OptionBtn active={settings.rounding === 'low'} onClick={() => update({ rounding: 'low' })}>
              Low
            </OptionBtn>
            <OptionBtn active={settings.rounding === 'standard'} onClick={() => update({ rounding: 'standard' })}>
              Auto
            </OptionBtn>
            <OptionBtn active={settings.rounding === 'high'} onClick={() => update({ rounding: 'high' })}>
              High
            </OptionBtn>
          </SettingRow>
        </div>

        {/* Footer */}
        <div className="px-6 py-5 border-t border-slate-100 bg-slate-50/50">
          <p className="text-[10px] text-slate-400 text-center leading-relaxed font-medium">
            Settings are saved automatically in your browser.
            <br />All calculations are for informational purposes only.
          </p>
        </div>
      </aside>
    </>
  );
}

import React from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  description?: string;
  rightElement?: React.ReactNode;
}

export default function SectionHeader({ title, subtitle, description, rightElement }: SectionHeaderProps) {
  return (
    <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-5">
      <div>
        <h2 className="text-3xl font-black text-slate-900 mb-2 tracking-tight">{title}</h2>
        {(subtitle || description) && (
          <p className="text-slate-600 font-medium max-w-2xl leading-relaxed">
            {subtitle || description}
          </p>
        )}
      </div>
      {rightElement && <div>{rightElement}</div>}
    </div>
  );
}

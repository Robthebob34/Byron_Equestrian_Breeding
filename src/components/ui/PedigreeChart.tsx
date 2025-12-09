'use client';

import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import { Pedigree } from '@/types/horse';

interface PedigreeChartProps {
  sire: string;
  dam: string;
  pedigree: Pedigree;
}

export default function PedigreeChart({ sire, dam, pedigree }: PedigreeChartProps) {
  const { theme } = useTheme();

  const boxStyle = {
    backgroundColor: theme.backgroundAlt,
    border: `1px solid ${theme.cardBorder}`,
  };

  const labelStyle = {
    color: theme.textMuted,
  };

  const nameStyle = {
    color: theme.text,
  };

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[600px] p-4">
        <div className="grid grid-cols-4 gap-2">
          {/* Generation 1 - Parents */}
          <div className="col-span-2 row-span-2 flex items-center">
            <div className="w-full p-4 rounded-lg" style={boxStyle}>
              <p className="text-xs uppercase tracking-wider mb-1" style={labelStyle}>
                Sire
              </p>
              <p className="font-semibold" style={nameStyle}>
                {sire}
              </p>
            </div>
          </div>
          
          {/* Generation 2 - Sire's Parents */}
          <div className="p-3 rounded-lg" style={boxStyle}>
            <p className="text-xs uppercase tracking-wider mb-1" style={labelStyle}>
              Sire of Sire
            </p>
            <p className="text-sm font-medium" style={nameStyle}>
              {pedigree.sireOfSire}
            </p>
          </div>
          <div className="p-3 rounded-lg opacity-60" style={boxStyle}>
            <p className="text-xs" style={labelStyle}>—</p>
          </div>
          
          <div className="p-3 rounded-lg" style={boxStyle}>
            <p className="text-xs uppercase tracking-wider mb-1" style={labelStyle}>
              Dam of Sire
            </p>
            <p className="text-sm font-medium" style={nameStyle}>
              {pedigree.damOfSire}
            </p>
          </div>
          <div className="p-3 rounded-lg opacity-60" style={boxStyle}>
            <p className="text-xs" style={labelStyle}>—</p>
          </div>

          {/* Generation 1 - Dam */}
          <div className="col-span-2 row-span-2 flex items-center">
            <div className="w-full p-4 rounded-lg" style={boxStyle}>
              <p className="text-xs uppercase tracking-wider mb-1" style={labelStyle}>
                Dam
              </p>
              <p className="font-semibold" style={nameStyle}>
                {dam}
              </p>
            </div>
          </div>
          
          {/* Generation 2 - Dam's Parents */}
          <div className="p-3 rounded-lg" style={boxStyle}>
            <p className="text-xs uppercase tracking-wider mb-1" style={labelStyle}>
              Sire of Dam
            </p>
            <p className="text-sm font-medium" style={nameStyle}>
              {pedigree.sireOfDam}
            </p>
          </div>
          <div className="p-3 rounded-lg opacity-60" style={boxStyle}>
            <p className="text-xs" style={labelStyle}>—</p>
          </div>
          
          <div className="p-3 rounded-lg" style={boxStyle}>
            <p className="text-xs uppercase tracking-wider mb-1" style={labelStyle}>
              Dam of Dam
            </p>
            <p className="text-sm font-medium" style={nameStyle}>
              {pedigree.damOfDam}
            </p>
          </div>
          <div className="p-3 rounded-lg opacity-60" style={boxStyle}>
            <p className="text-xs" style={labelStyle}>—</p>
          </div>
        </div>
      </div>
    </div>
  );
}

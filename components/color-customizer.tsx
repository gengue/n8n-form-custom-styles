'use client';

import React from 'react';

interface ColorCustomizerProps {
  colors: Record<string, string>;
  onColorChange: (variable: string, value: string) => void;
}

interface ColorGroup {
  title: string;
  variables: Array<{
    name: string;
    label: string;
    defaultValue: string;
  }>;
}

const colorGroups: ColorGroup[] = [
  {
    title: 'General Colors',
    variables: [
      { name: '--color-background', label: 'Background', defaultValue: '#f5f5f5' },
      { name: '--color-card-bg', label: 'Card Background', defaultValue: '#ffffff' },
      { name: '--color-card-border', label: 'Card Border', defaultValue: '#d1d5db' },
      { name: '--color-card-shadow', label: 'Card Shadow', defaultValue: 'rgba(0, 0, 0, 0.1)' },
    ],
  },
  {
    title: 'Typography',
    variables: [
      { name: '--color-header', label: 'Header Text', defaultValue: '#1a1a1a' },
      { name: '--color-header-subtext', label: 'Header Subtext', defaultValue: '#4a4a4a' },
      { name: '--color-label', label: 'Label Text', defaultValue: '#1a1a1a' },
      { name: '--color-input-text', label: 'Input Text', defaultValue: '#1a1a1a' },
      { name: '--color-html-text', label: 'HTML Text', defaultValue: '#1a1a1a' },
    ],
  },
  {
    title: 'Form Elements',
    variables: [
      { name: '--color-input-border', label: 'Input Border', defaultValue: '#d1d5db' },
      { name: '--color-focus-border', label: 'Focus Border', defaultValue: 'rgb(90, 76, 194)' },
      { name: '--color-submit-btn-bg', label: 'Submit Button Background', defaultValue: '#ff6d5a' },
      { name: '--color-submit-btn-text', label: 'Submit Button Text', defaultValue: '#ffffff' },
      { name: '--color-clear-button-bg', label: 'Clear Button Background', defaultValue: '#6b7280' },
    ],
  },
  {
    title: 'States & Indicators',
    variables: [
      { name: '--color-error', label: 'Error Message', defaultValue: '#ea1f30' },
      { name: '--color-required', label: 'Required Indicator', defaultValue: '#ff6d5a' },
      { name: '--color-link', label: 'Link', defaultValue: '#4a4a4a' },
      { name: '--color-html-link', label: 'HTML Link', defaultValue: '#ff6d5a' },
    ],
  },
  {
    title: 'Test Notice',
    variables: [
      { name: '--color-test-notice-text', label: 'Test Notice Text', defaultValue: '#b45309' },
      { name: '--color-test-notice-bg', label: 'Test Notice Background', defaultValue: '#fef3c7' },
      { name: '--color-test-notice-border', label: 'Test Notice Border', defaultValue: '#f59e0b' },
    ],
  },
];

export default function ColorCustomizer({ colors, onColorChange }: ColorCustomizerProps) {
  const handleColorChange = (variable: string, value: string) => {
    onColorChange(variable, value);
  };

  const handleReset = () => {
    colorGroups.forEach(group => {
      group.variables.forEach(variable => {
        onColorChange(variable.name, variable.defaultValue);
      });
    });
  };

  const isHexColor = (color: string): boolean => {
    return /^#[0-9A-F]{6}$/i.test(color);
  };

  return (
    <div className="color-customizer">
      <div className="customizer-header">
        <h2 className="text-xl font-bold mb-2">Customize Colors</h2>
        <button
          onClick={handleReset}
          className="text-sm text-blue-600 hover:text-blue-800 mb-4"
        >
          Reset to defaults
        </button>
      </div>

      <div className="color-groups">
        {colorGroups.map((group, groupIndex) => (
          <div key={groupIndex} className="color-group mb-6">
            <h3 className="text-lg font-semibold mb-3">{group.title}</h3>
            <div className="space-y-3">
              {group.variables.map((variable, index) => (
                <div key={index} className="color-control flex items-center justify-between">
                  <label htmlFor={`${variable.name}-${index}`} className="text-sm">
                    {variable.label}
                  </label>
                  <div className="flex items-center gap-2">
                    {isHexColor(colors[variable.name] || variable.defaultValue) && (
                      <input
                        type="color"
                        id={`${variable.name}-${index}`}
                        value={colors[variable.name] || variable.defaultValue}
                        onChange={(e) => handleColorChange(variable.name, e.target.value)}
                        className="w-10 h-10 border border-gray-300 rounded cursor-pointer"
                      />
                    )}
                    <input
                      type="text"
                      value={colors[variable.name] || variable.defaultValue}
                      onChange={(e) => handleColorChange(variable.name, e.target.value)}
                      className="w-28 px-2 py-1 text-xs border border-gray-300 rounded"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
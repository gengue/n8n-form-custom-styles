'use client';

import React, { useState, useEffect } from 'react';
import MockN8nForm from '../../components/mock-n8n-form';
import ColorCustomizer from '../../components/color-customizer';
import ExportCSS from '../../components/export-css';

const defaultColors: Record<string, string> = {
  '--color-background': '#f5f5f5',
  '--color-test-notice-text': '#b45309',
  '--color-test-notice-bg': '#fef3c7',
  '--color-test-notice-border': '#f59e0b',
  '--color-card-bg': '#ffffff',
  '--color-card-border': '#d1d5db',
  '--color-card-shadow': 'rgba(0, 0, 0, 0.1)',
  '--color-link': '#4a4a4a',
  '--color-header': '#1a1a1a',
  '--color-label': '#1a1a1a',
  '--color-input-border': '#d1d5db',
  '--color-input-text': '#1a1a1a',
  '--color-focus-border': 'rgb(90, 76, 194)',
  '--color-submit-btn-bg': '#ff6d5a',
  '--color-submit-btn-text': '#ffffff',
  '--color-error': '#ea1f30',
  '--color-required': '#ff6d5a',
  '--color-clear-button-bg': '#6b7280',
  '--color-html-text': '#1a1a1a',
  '--color-html-link': '#ff6d5a',
  '--color-header-subtext': '#4a4a4a',
};

const defaultVariables: Record<string, string> = {
  ...defaultColors,
  // Typography
  '--font-family': "'Open Sans', sans-serif",
  '--font-weight-normal': '400',
  '--font-weight-bold': '600',
  '--font-size-body': '12px',
  '--font-size-label': '14px',
  '--font-size-test-notice': '12px',
  '--font-size-input': '14px',
  '--font-size-header': '20px',
  '--font-size-paragraph': '14px',
  '--font-size-link': '12px',
  '--font-size-error': '12px',
  '--font-size-subheader': '14px',
  // Border Radii
  '--border-radius-card': '8px',
  '--border-radius-input': '6px',
  '--border-radius-clear-btn': '50%',
  '--card-border-radius': '8px',
  // Spacing
  '--padding-container-top': '24px',
  '--padding-card': '24px',
  '--padding-test-notice-vertical': '12px',
  '--padding-test-notice-horizontal': '24px',
  '--margin-bottom-card': '16px',
  '--padding-form-input': '12px',
  '--card-padding': '24px',
  '--card-margin-bottom': '16px',
  // Dimensions
  '--container-width': '448px',
  '--submit-btn-height': '48px',
  '--checkbox-size': '18px',
  // Others
  '--box-shadow-card': '0px 4px 16px 0px var(--color-card-shadow)',
  '--opacity-placeholder': '0.5',
};

export default function Home() {
  const [colors, setColors] = useState<Record<string, string>>(defaultColors);

  // Load saved colors from localStorage on mount
  useEffect(() => {
    const savedColors = localStorage.getItem('n8n-form-colors');
    if (savedColors) {
      try {
        const parsedColors = JSON.parse(savedColors);
        setColors({ ...defaultColors, ...parsedColors });
      } catch (error) {
        console.error('Error loading saved colors:', error);
      }
    }
  }, []);

  // Save colors to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('n8n-form-colors', JSON.stringify(colors));
  }, [colors]);

  const handleColorChange = (variable: string, value: string) => {
    setColors(prev => ({
      ...prev,
      [variable]: value,
    }));
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Left Panel - Customizer */}
        <div className="w-full lg:w-1/3 bg-white shadow-lg overflow-y-auto p-4 lg:p-6">
          <h1 className="text-xl lg:text-2xl font-bold mb-4 lg:mb-6">n8n Form Style Customizer</h1>
          <ColorCustomizer colors={colors} onColorChange={handleColorChange} />
          <ExportCSS colors={colors} />
        </div>

        {/* Right Panel - Preview */}
        <div className="flex-1 bg-gray-100 overflow-y-auto min-h-[500px] lg:min-h-0">
          <MockN8nForm cssVariables={{...defaultVariables, ...colors}} />
        </div>
      </div>
      
      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-4">
        <div className="text-center">
          <span className="text-sm text-gray-600">Made by </span>
          <a 
            href="https://genesisguerrero.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sm text-blue-600 hover:text-blue-800 transition-colors"
          >
            Genesis
          </a>
        </div>
      </footer>
    </div>
  );
}
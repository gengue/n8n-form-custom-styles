'use client';

import React, { useState } from 'react';

interface ExportCSSProps {
  colors: Record<string, string>;
}

export default function ExportCSS({ colors }: ExportCSSProps) {
  const [copied, setCopied] = useState(false);

  const generateCSS = () => {
    const defaultCSS = `:root {
    --font-family: 'Open Sans', sans-serif;
    --font-weight-normal: 400;
    --font-weight-bold: 600;
    --font-size-body: 12px;
    --font-size-label: 14px;
    --font-size-test-notice: 12px;
    --font-size-input: 14px;
    --font-size-header: 20px;
    --font-size-paragraph: 14px;
    --font-size-link: 12px;
    --font-size-error: 12px;
    --font-size-html-h1: 28px;
    --font-size-html-h2: 20px;
    --font-size-html-h3: 16px;
    --font-size-html-h4: 14px;
    --font-size-html-h5: 12px;
    --font-size-html-h6: 10px;
    --font-size-subheader: 14px;

    /* Colors */
${Object.entries(colors).map(([key, value]) => `    ${key}: ${value};`).join('\n')}

    /* Border Radii */
    --border-radius-card: 8px;
    --border-radius-input: 6px;
    --border-radius-clear-btn: 50%;
    --card-border-radius: 8px;

    /* Spacing */
    --padding-container-top: 24px;
    --padding-card: 24px;
    --padding-test-notice-vertical: 12px;
    --padding-test-notice-horizontal: 24px;
    --margin-bottom-card: 16px;
    --padding-form-input: 12px;
    --card-padding: 24px;
    --card-margin-bottom: 16px;

    /* Dimensions */
    --container-width: 448px;
    --submit-btn-height: 48px;
    --checkbox-size: 18px;

    /* Others */
    --box-shadow-card: 0px 4px 16px 0px var(--color-card-shadow);
    --opacity-placeholder: 0.5;
}`;

    return defaultCSS;
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generateCSS());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="export-css mt-8 p-4 bg-gray-50 rounded-lg">
      <h3 className="text-lg font-semibold mb-3">Export Custom CSS</h3>
      
      <div className="instructions mb-4 p-3 bg-blue-50 rounded text-sm">
        <h4 className="font-semibold mb-2">How to apply to your n8n form:</h4>
        <ol className="list-decimal list-inside space-y-1">
          <li>Copy the CSS below</li>
          <li>In your n8n workflow, go to the Form node settings</li>
          <li>Find the &quot;Custom CSS&quot; field</li>
          <li>Paste the copied CSS and save</li>
        </ol>
      </div>

      <div className="relative">
        <pre className="bg-gray-900 text-gray-100 p-4 rounded overflow-x-auto text-xs max-h-96">
          <code>{generateCSS()}</code>
        </pre>
        <button
          onClick={copyToClipboard}
          className={`absolute top-2 right-2 px-3 py-1 text-sm rounded transition-colors ${
            copied 
              ? 'bg-green-600 text-white' 
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          {copied ? 'Copied!' : 'Copy CSS'}
        </button>
      </div>
    </div>
  );
}
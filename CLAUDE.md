# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an n8n Form Style Customizer tool built with Next.js. It allows users to customize the color scheme of n8n forms through a visual interface with live preview.

## Development Commands

```bash
npm run dev      # Start development server with Turbopack
npm run build    # Create production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Architecture

The application uses a split-panel layout:
- **Left panel**: Color customization controls organized by category
- **Right panel**: Live preview of a mock n8n form

### Key Components

1. **`src/app/page.tsx`**: Main application controller
   - Manages all CSS variable state
   - Coordinates between customizer and preview

2. **`components/mock-n8n-form.tsx`**: Form preview
   - Renders all n8n form elements (inputs, dropdowns, checkboxes, etc.)
   - Accepts CSS variables as props for real-time styling

3. **`components/color-customizer.tsx`**: Color controls
   - Groups: General Colors, Typography, Form Elements, States & Indicators, Test Notice
   - Handles both hex color picker and text input for complex values (rgba, rgb)

4. **`components/export-css.tsx`**: Export functionality
   - Generates complete CSS with user's custom colors
   - Includes copy-to-clipboard and application instructions

## CSS Architecture

- **CSS Variables**: All customizable properties are CSS custom properties (e.g., `--color-background`)
- **Form Styles**: Located in `styles/mock-form.css` with `.n8n-` prefixed classes
- **Import Chain**: `globals.css` → `mock-form.css`

## File Naming Convention

All component files use kebab-case naming (e.g., `mock-n8n-form.tsx`, not `MockN8nForm.tsx`).

## Default n8n CSS Variables

The system customizes these n8n form CSS variables:
- Colors: background, card, borders, text, buttons, errors, links
- Typography: Uses 'Open Sans' font family
- Spacing and dimensions are fixed (not customizable)

## State Management

Simple React useState for color values. The main state object in `page.tsx` holds all CSS variables as key-value pairs.
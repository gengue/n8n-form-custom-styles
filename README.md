# n8n Form Style Customizer

A visual tool for customizing n8n form colors with live preview.

## Features

- **Live Preview**: See your color changes instantly on a mock n8n form
- **Organized Controls**: Colors grouped by category (General, Typography, Form Elements, etc.)
- **Export Functionality**: Copy the generated CSS with instructions for applying to n8n
- **Responsive Design**: Works on desktop and mobile devices

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Customize Colors**: Use the color pickers in the left panel to adjust form colors
2. **Preview Changes**: See updates instantly in the mock form on the right
3. **Export CSS**: Click "Copy CSS" to get the custom styles
4. **Apply to n8n**: Paste the CSS into your n8n Form node's "Custom CSS" field

## Project Structure

```
├── components/
│   ├── color-customizer.tsx   # Color control panel
│   ├── export-css.tsx         # CSS export functionality
│   └── mock-n8n-form.tsx      # Preview form
├── src/app/
│   ├── page.tsx              # Main application
│   └── globals.css           # Global styles
└── styles/
    └── mock-form.css         # n8n form styles
```

## Built With

- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [TypeScript](https://www.typescriptlang.org/) - Type safety

## License

MIT
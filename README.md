# DentAI Scale

> AI-driven business scaling for modern dental practices

![React](https://img.shields.io/badge/React-19.2.1-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.2-blue)
![Vite](https://img.shields.io/badge/Vite-6.2.0-purple)
![License](https://img.shields.io/badge/license-MIT-green)

## 🦷 About

DentAI Scale is a cutting-edge landing page for dental practice automation. It showcases AI-powered solutions that help dental practices automate patient engagement, booking, and revenue generation. The website features a modern, minimalist design inspired by leading SaaS platforms.

## ✨ Features

- **Modern UI/UX**: Clean, professional design with smooth animations
- **Responsive Design**: Fully responsive across all devices
- **Interactive Components**: 
  - AI Receptionist showcase
  - ROI Calculator with form submission
  - Social proof and statistics
  - Feature breakdowns with hover effects
- **Performance Optimized**: Built with Vite for lightning-fast load times
- **Accessibility**: WCAG compliant with keyboard navigation support
- **AI Voice Integration**: ElevenLabs conversational AI widget

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Iyedchebbi/dentai.git
   cd dentai
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. (Optional) Set up environment variables:
   ```bash
   cp .env.local.example .env.local
   # Edit .env.local with your API keys
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:3000`

## 📦 Build for Production

```bash
npm run build
```

The optimized production files will be in the `dist` directory.

To preview the production build:
```bash
npm run preview
```

## 🛠️ Tech Stack

- **Frontend Framework**: React 19.2.1
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS (via CDN)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **AI Integration**: ElevenLabs ConvAI

## 📁 Project Structure

```
dentai/
├── components/          # React components
│   ├── CTA.tsx         # Call-to-action section
│   ├── DetailedFeatures.tsx
│   ├── Hero.tsx        # Hero section
│   ├── Navigation.tsx  # Top navigation
│   ├── ROICalculator.tsx
│   ├── SocialProof.tsx
│   └── ValuePromise.tsx
├── App.tsx             # Main app component
├── index.tsx           # Entry point
├── index.html          # HTML template
├── index.css           # Global styles
├── vite.config.ts      # Vite configuration
├── tsconfig.json       # TypeScript configuration
└── package.json        # Dependencies
```

## 🎨 Customization

### Updating Content

- **Hero Section**: Edit `components/Hero.tsx`
- **Features**: Modify `components/DetailedFeatures.tsx`
- **Statistics**: Update values in `components/SocialProof.tsx`
- **ROI Calculator**: Configure logic in `components/ROICalculator.tsx`

### Styling

The project uses TailwindCSS for styling. Update the Tailwind config in `index.html` or create a `tailwind.config.js` file for more advanced customization.

### API Integration

The ROI Calculator sends data to a webhook. Update the endpoint in `components/ROICalculator.tsx`:

```typescript
await fetch('YOUR_WEBHOOK_URL', {
  method: 'POST',
  // ...
});
```

## 🔐 Environment Variables

Create a `.env.local` file (not committed to git) for sensitive data:

```env
GEMINI_API_KEY=your_api_key_here
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Iyed Chebbi**

- GitHub: [@Iyedchebbi](https://github.com/Iyedchebbi)

## 🙏 Acknowledgments

- Design inspiration from Vercel, Linear, and other modern SaaS platforms
- Icons by [Lucide](https://lucide.dev/)
- Animations powered by [Framer Motion](https://www.framer.com/motion/)

## 📞 Support

For support, email support@dentai.com or open an issue in the GitHub repository.

---

<div align="center">
  Made with ❤️ for modern dental practices
</div>

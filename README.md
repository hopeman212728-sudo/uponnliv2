# Uponli - AI-Powered Stock Market Predictions Platform

A modern, professional platform for AI-driven stock market predictions with real-time trading charts, comprehensive dashboards, and investor-focused landing pages.

![Uponli](https://img.shields.io/badge/Uponli-AI%20Trading-0ecb81?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)

## 🚀 Features

### Landing Page
- ✅ **Responsive Navigation** - Smooth scrolling header with mobile menu
- ✅ **Hero Section** - Animated trading chart visualization with live price updates
- ✅ **Value Proposition** - 6 key benefits with icons and descriptions
- ✅ **Feature Showcase** - Interactive product previews with image carousel
- ✅ **Roadmap** - Professional milestone timeline with status indicators
- ✅ **Investor Section** - Dedicated section for potential investors
- ✅ **Contact Form** - SMTP email integration with form validation
- ✅ **Professional Footer** - Social links and site navigation

### Trading Dashboard
- ✅ **Binance-Style Charts** - Professional candlestick charts with real-time updates
- ✅ **Live Price Updates** - Real-time price movements with animated transitions
- ✅ **Multiple Timeframes** - 1M, 5M, 1H, 1D, 1W, 1Y chart views
- ✅ **Technical Indicators** - SMA, EMA, RSI support
- ✅ **Volume Analysis** - Toggleable volume bars with color coding
- ✅ **Market Overview** - Top movers, market heatmap, live tickers
- ✅ **AI Predictions** - Enhanced prediction cards with confidence scores
- ✅ **Watchlist** - Personal stock watchlist management

### Trading Charts
- 🎯 **Binance-Style Design** - Green/Red candlesticks matching Binance UI
- 🔄 **Live Updates** - Real-time data updates every second
- 📊 **Smooth Animations** - Fluid transitions for price movements
- 📈 **Responsive Design** - Adapts to all screen sizes
- 🎨 **Custom Styling** - Hollow down candles, filled up candles
- 📉 **Volume Bars** - Color-coded volume indicators

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 16 (App Router)
- **React**: 19.2.0
- **TypeScript**: 5.x
- **Styling**: Tailwind CSS v4 with custom design tokens
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **Charts**: Custom SVG candlestick charts + Recharts

### Backend
- **Email**: Nodemailer with SMTP
- **API Routes**: Next.js API routes
- **Form Validation**: React Hook Form + Zod

### Development Tools
- **Language**: TypeScript
- **Package Manager**: npm/pnpm
- **Linting**: ESLint
- **PostCSS**: Tailwind CSS processing

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm, pnpm, or yarn
- SMTP email credentials (for contact form)

### Setup Steps

1. **Clone the repository**
   ```bash
git clone <repository-url>
   cd uponli-v1
   ```

2. **Install dependencies**
   ```bash
npm install
   # or
   pnpm install
   ```

3. **Configure environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   # SMTP Email Configuration (Required for Contact Form & Careers Page)
   # SMTP Server Settings
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
   
   # SMTP Authentication
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
   
   # Email Addresses
SMTP_FROM=noreply@uponli.com
CONTACT_EMAIL=contact@uponli.com
   ```
   
   **Required Environment Variables:**
   - `SMTP_HOST` - Your SMTP server hostname
   - `SMTP_PORT` - SMTP port (usually 587 for TLS, 465 for SSL)
   - `SMTP_SECURE` - Set to "true" for SSL (port 465), "false" for TLS (port 587)
   - `SMTP_USER` - Your SMTP username/email
   - `SMTP_PASSWORD` - Your SMTP password or app password
   - `SMTP_FROM` - Email address shown as sender
   - `CONTACT_EMAIL` - Email address to receive contact form and careers submissions

4. **Run development server**
   ```bash
npm run dev
   # or
   pnpm dev
   ```

5. **Open in browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## 📧 SMTP Email Setup

### Gmail Setup
1. Enable 2-Factor Authentication on your Google Account
2. Create an App Password: https://myaccount.google.com/apppasswords
3. Use the generated 16-character password as `SMTP_PASSWORD`
4. Set `SMTP_USER` to your Gmail address
5. Set `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=587`, `SMTP_SECURE=false`

### Other Email Providers

**SendGrid**
```env
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=apikey
SMTP_PASSWORD=your-sendgrid-api-key
```

**Mailgun**
```env
SMTP_HOST=smtp.mailgun.org
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-mailgun-username
SMTP_PASSWORD=your-mailgun-password
```

**AWS SES**
```env
SMTP_HOST=email-smtp.us-east-1.amazonaws.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-aws-access-key
SMTP_PASSWORD=your-aws-secret-key
```

**Brevo (formerly Sendinblue)**
```env
SMTP_HOST=smtp-relay.brevo.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-brevo-email
SMTP_PASSWORD=your-brevo-smtp-key
```

### Email Features
- ✅ Contact form submissions sent to `CONTACT_EMAIL`
- ✅ Careers page applications with resume attachments (max 5MB)
- ✅ Automatic confirmation emails to users
- ✅ Environment variable validation with clear error messages

## 📁 Project Structure

```
uponli-v1/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts          # Contact form API endpoint
│   ├── dashboard/
│   │   ├── page.tsx              # Dashboard main page
│   │   └── loading.tsx           # Loading state
│   ├── globals.css               # Global styles & design tokens
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Landing page
├── components/
│   ├── dashboard/
│   │   ├── trading-chart.tsx     # Binance-style candlestick chart
│   │   ├── stock-chart.tsx       # Line chart component
│   │   ├── market-overview.tsx   # Market data overview
│   │   ├── ai-insights.tsx       # AI prediction cards
│   │   └── ...                   # Other dashboard components
│   ├── ui/                       # Reusable UI components (Radix UI)
│   ├── header.tsx                # Navigation header
│   ├── hero.tsx                  # Hero section with chart
│   ├── features.tsx              # Features showcase
│   ├── roadmap.tsx               # Product roadmap
│   ├── contact-form.tsx          # Contact form
│   └── footer.tsx                # Site footer
├── hooks/                        # Custom React hooks
├── lib/                          # Utility functions
├── public/                       # Static assets
└── README.md                     # This file
```

## 🎨 Customization

### Theme & Colors
Edit `app/globals.css` to modify design tokens:

```css
:root {
  --primary: oklch(0.35 0.15 260);   /* Deep blue */
  --accent: oklch(0.55 0.15 280);    /* Light blue */
  --background: oklch(0.98 0 0);      /* White */
  --foreground: oklch(0.15 0 0);     /* Dark text */
}
```

### Trading Chart Colors
Binance-style colors are defined in chart components:
- Green (Up): `#0ecb81`
- Red (Down): `#f6465d`

Modify in `components/dashboard/trading-chart.tsx` or `components/trading-chart-hero.tsx`

### Content Updates
- **Hero**: `components/hero.tsx`
- **Features**: `components/features.tsx`
- **Roadmap**: `components/roadmap.tsx`
- **Dashboard**: `components/dashboard/`

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

Add environment variables in Vercel dashboard:
- Project Settings → Environment Variables
- Add all SMTP variables from `.env.local`

### Other Platforms
Ensure your hosting supports:
- Node.js 18+
- Environment variables
- SMTP access
- Server-side rendering

## 📊 Trading Chart Features

### Live Data Simulation
The trading charts use realistic mock data that:
- Updates every second
- Creates new candles each minute
- Updates current candle in real-time
- Maintains price continuity
- Includes realistic volatility

### Chart Customization
```typescript
// Adjust update frequency (milliseconds)
setInterval(() => { ... }, 1000)

// Modify volatility
const volatility = price * 0.003

// Change candle colors
const GREEN = "#0ecb81"
const RED = "#f6465d"
```

## 🧪 Testing

### Contact Form
1. Ensure SMTP credentials are configured
2. Fill out the contact form
3. Check console for API responses
4. Verify email delivery

### Trading Charts
- Charts auto-update with mock data
- Test different timeframes
- Toggle volume bars
- Enable/disable indicators

## 📈 Performance

- ⚡ Optimized images with `next/image`
- 🔄 Code splitting for faster loads
- 🎯 Server-side rendering for SEO
- 📦 CSS modules for scoped styling
- 🚀 Production builds optimized

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

MIT License - Feel free to use for your project

## 🆘 Support

For questions or issues:
- Open an issue in the repository
- Contact: contact@uponli.com

## 🔮 Upcoming Features

- [ ] Real-time market data integration
- [ ] User authentication
- [ ] Portfolio tracking
- [ ] Mobile app (iOS/Android)
- [ ] Advanced charting tools
- [ ] AI model training dashboard
- [ ] API access for developers

---

Built with ❤️ by the Uponli team

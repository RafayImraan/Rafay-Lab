# NextDigital - Professional Web Design & Development

A modern, high-performance Next.js 15 application with advanced features including PWA support, SEO optimization, and comprehensive analytics.

## 🚀 Features

### Core Features
- ✅ **Next.js 15** - Latest React framework with App Router
- ✅ **TypeScript** - Full type safety
- ✅ **Tailwind CSS** - Utility-first styling
- ✅ **Framer Motion** - Smooth animations and transitions
- ✅ **Dark Mode** - Theme switching with next-themes
- ✅ **Responsive Design** - Mobile-first approach

### Advanced Features
- ✅ **PWA Support** - Installable as native app
- ✅ **SEO Optimized** - Sitemap, robots.txt, structured data
- ✅ **Performance Monitoring** - Core Web Vitals tracking
- ✅ **Contact Form** - React Hook Form + Zod validation
- ✅ **API Routes** - Serverless functions with rate limiting
- ✅ **Newsletter Signup** - Email subscription component
- ✅ **Analytics** - Vercel Analytics & Speed Insights

### Email Configuration
All contact form submissions are automatically sent to: **aburafayyy@gmail.com**

## 📧 Email Setup

Choose one of the following email services:

### Option 1: Resend (Recommended)
```bash
pnpm add resend
```

Create `.env.local`:
```env
RESEND_API_KEY=re_xxxxxxxxxxxxx
```

Uncomment the Resend code in `app/api/contact/route.ts`

### Option 2: SendGrid
```bash
pnpm add @sendgrid/mail
```

Create `.env.local`:
```env
SENDGRID_API_KEY=SG.xxxxxxxxxxxxx
```

Uncomment the SendGrid code in `app/api/contact/route.ts`

### Option 3: SMTP (Gmail, Outlook, etc.)
```bash
pnpm add nodemailer
pnpm add -D @types/nodemailer
```

Create `.env.local`:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=noreply@yourdomain.com
```

For Gmail, enable 2FA and create an App Password: https://myaccount.google.com/apppasswords

Uncomment the Nodemailer code in `app/api/contact/route.ts`

## 🛠️ Installation

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm run build

# Start production server
pnpm start
```

## 📁 Project Structure

```
/workspace
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts          # Contact form API with email routing
│   ├── layout.tsx                # Root layout with metadata
│   ├── page.tsx                  # Main page component
│   ├── manifest.ts               # PWA manifest
│   ├── sitemap.ts                # SEO sitemap
│   ├── robots.ts                 # Search engine rules
│   └── globals.css               # Global styles
├── components/
│   ├── ContactForm.tsx           # Advanced contact form
│   ├── Newsletter.tsx            # Newsletter signup
│   ├── PerformanceMonitor.tsx    # Web Vitals tracking
│   └── providers.tsx             # Theme provider
├── public/
│   ├── icons/                    # PWA icons (add your icons here)
│   └── manifest.json             # PWA manifest
├── next.config.js                # Next.js configuration
├── tsconfig.json                 # TypeScript configuration
├── tailwind.config.ts            # Tailwind CSS configuration
└── package.json                  # Dependencies
```

## 🎨 Customization

### Colors
Edit CSS variables in `app/globals.css`:
```css
:root {
  --primary: #1F3A8A;
  --accent: #10B981;
  /* ... */
}
```

### Email Recipient
All emails are sent to `aburafayyy@gmail.com` by default. To change:
1. Open `app/api/contact/route.ts`
2. Update `RECIPIENT_EMAIL` constant

### PWA Icons
Add your app icons to `public/icons/`:
- icon-72x72.png
- icon-96x96.png
- icon-128x128.png
- icon-144x144.png
- icon-152x152.png
- icon-192x192.png
- icon-384x384.png
- icon-512x512.png

## 📊 Analytics

### Vercel Analytics
Automatically enabled. View at: https://vercel.com/analytics

### Core Web Vitals
Monitored via PerformanceMonitor component:
- **LCP** (Largest Contentful Paint)
- **FID** (First Input Delay)
- **CLS** (Cumulative Layout Shift)

## 🔒 Security Features

- Rate limiting (5 requests/minute per IP)
- Input validation with Zod
- XSS protection headers
- CSRF protection
- Content Security Policy
- HTTPS enforcement

## 📱 PWA Features

- Installable on mobile devices
- Offline support ready (add service worker)
- Full-screen mode
- Custom splash screen
- App-like experience

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
pnpm add -g vercel

# Deploy
vercel
```

### Other Platforms
Build the project:
```bash
pnpm run build
```

Deploy the `.next` folder to your hosting provider.

## 📝 Environment Variables

Create `.env.local` file:
```env
# Email Service (choose one)
RESEND_API_KEY=your_key
# or
SENDGRID_API_KEY=your_key
# or
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

## 🐛 Troubleshooting

### Build Errors
```bash
# Clear cache and rebuild
rm -rf .next
pnpm run build
```

### Email Not Sending
1. Check environment variables
2. Verify API keys
3. Check console logs
4. Test with a simple email first

### PWA Not Installing
1. Ensure HTTPS is enabled
2. Check manifest.json is accessible
3. Add all required icon sizes
4. Test in Chrome DevTools > Application > Manifest

## 📄 License

MIT License - feel free to use for personal or commercial projects.

## 🤝 Support

For issues or questions, contact: aburafayyy@gmail.com

## 🎯 Performance Targets

- Lighthouse Score: 95+
- LCP: < 2.5s
- FID: < 100ms
- CLS: < 0.1
- First Contentful Paint: < 1.8s

## 🔄 Updates

Stay updated with the latest Next.js and dependency versions:
```bash
pnpm update --latest
```

---

Built with ❤️ using Next.js 15, TypeScript, and Tailwind CSS
# 🚀 Setup Guide - MarketPulse AI

## Prerequisites

Before you begin, make sure you have:

- ✅ Node.js 18 or higher installed
- ✅ npm or yarn package manager
- ✅ Git installed
- ✅ A code editor (VS Code recommended)
- ✅ (Optional) Stripe account for payment processing

## Installation Steps

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages:
- Next.js 14 (React framework)
- TypeScript (type safety)
- Tailwind CSS (styling)
- Recharts (data visualization)
- JWT & bcrypt (authentication)
- Zod (validation)
- And more...

### 2. Set Up Environment Variables

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` and configure:

```env
# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Authentication (IMPORTANT: Change in production!)
JWT_SECRET=your-super-secret-jwt-key-minimum-32-characters-long

# Stripe (Get from https://dashboard.stripe.com/apikeys)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Optional: OpenAI for real AI features
OPENAI_API_KEY=sk-...
```

### 3. Run Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### 4. Test Authentication

Use the demo account:
- Email: `demo@marketpulse.ai`
- Password: `demo123`

Or create a new account through the signup page.

## Next Steps

### Option A: Quick Launch (No Changes)

1. Deploy to Vercel:
   ```bash
   # Push to GitHub
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_URL
   git push -u origin main
   
   # Deploy on Vercel
   # Visit vercel.com, import repo, add env vars, deploy
   ```

2. Set up Stripe:
   - Create products in Stripe Dashboard
   - Add webhook endpoint
   - Update environment variables

3. Start marketing!

### Option B: Customize First

1. **Branding**:
   - Update `app/layout.tsx` (meta tags, title)
   - Change colors in `tailwind.config.ts`
   - Replace "MarketPulse AI" with your brand name

2. **Database** (recommended for production):
   ```bash
   npm install @prisma/client
   npx prisma init
   ```
   
   Update `prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   
   model User {
     id        String   @id @default(cuid())
     email     String   @unique
     password  String
     name      String
     plan      String   @default("starter")
     createdAt DateTime @default(now())
   }
   ```
   
   Run migrations:
   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

3. **Real AI Integration**:
   ```bash
   npm install openai
   ```
   
   Update research feature to use real AI instead of mock data.

4. **Email Service**:
   ```bash
   npm install resend
   ```
   
   Add email notifications for user actions.

## Production Checklist

Before launching to production:

- [ ] Change JWT_SECRET to a strong random string
- [ ] Set up production database (PostgreSQL/MongoDB)
- [ ] Configure Stripe in live mode
- [ ] Set up email service (SendGrid/Resend)
- [ ] Add analytics (PostHog/Mixpanel)
- [ ] Set up error tracking (Sentry)
- [ ] Configure CDN for assets
- [ ] Set up monitoring (Vercel Analytics/Uptime Robot)
- [ ] Add rate limiting to API routes
- [ ] Enable HTTPS/SSL
- [ ] Set up backup system
- [ ] Create privacy policy & terms of service
- [ ] Test payment flows thoroughly
- [ ] Set up customer support (Intercom/Crisp)

## Deployment Options

### Vercel (Easiest)

```bash
npm install -g vercel
vercel
```

### AWS EC2

1. Launch EC2 instance (Ubuntu 22.04)
2. Install Node.js and nginx
3. Clone repository
4. Run with PM2
5. Configure nginx reverse proxy
6. Set up SSL with Let's Encrypt

### DigitalOcean App Platform

1. Connect GitHub repo
2. Configure environment variables
3. Deploy with one click

### Docker (Advanced)

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
docker build -t marketpulse .
docker run -p 3000:3000 marketpulse
```

## Troubleshooting

### Port 3000 already in use
```bash
# Kill the process
lsof -ti:3000 | xargs kill -9
# Or use different port
PORT=3001 npm run dev
```

### Module not found errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build errors
```bash
# Clear Next.js cache
rm -rf .next
npm run build
```

### Database connection issues
- Check DATABASE_URL in .env
- Ensure database is running
- Verify network access

## Getting Help

- 📚 Read the [README.md](README.md)
- 🐛 Check [GitHub Issues](https://github.com/yourusername/marketpulse/issues)
- 💬 Join our [Discord community](#)
- 📧 Email support@marketpulse.ai

## Performance Tips

1. **Enable caching**:
   ```typescript
   // app/api/research/route.ts
   export const revalidate = 3600 // Cache for 1 hour
   ```

2. **Optimize images**:
   ```typescript
   import Image from 'next/image'
   // Use Next.js Image component for automatic optimization
   ```

3. **Implement pagination**:
   - Don't load all data at once
   - Use infinite scroll or pages

4. **Add loading states**:
   - Use Suspense boundaries
   - Show skeleton screens

5. **Monitor performance**:
   - Vercel Analytics
   - Google Lighthouse
   - Web Vitals

## Security Hardening

1. **Rate limiting**:
   ```bash
   npm install express-rate-limit
   ```

2. **CORS configuration**:
   ```typescript
   // next.config.js
   module.exports = {
     async headers() {
       return [
         {
           source: '/api/:path*',
           headers: [
             { key: 'Access-Control-Allow-Origin', value: 'https://yourdomain.com' }
           ]
         }
       ]
     }
   }
   ```

3. **Content Security Policy**:
   Add CSP headers in production

4. **Regular updates**:
   ```bash
   npm audit
   npm audit fix
   ```

## Success Metrics to Track

1. **User Metrics**:
   - Sign-ups per day
   - Trial → Paid conversion rate
   - Monthly churn rate
   - Daily/Monthly active users

2. **Revenue Metrics**:
   - MRR (Monthly Recurring Revenue)
   - ARR (Annual Recurring Revenue)
   - Customer Lifetime Value (LTV)
   - Customer Acquisition Cost (CAC)

3. **Product Metrics**:
   - Time to first value
   - Feature usage rates
   - Report generation frequency
   - API calls per user

4. **Marketing Metrics**:
   - Traffic sources
   - Conversion rates by channel
   - Organic vs paid traffic
   - Content engagement

---

**You're all set! 🎉**

Start the development server and begin building your million-dollar SaaS!

```bash
npm run dev
```

Visit http://localhost:3000 and see your SaaS in action! 🚀


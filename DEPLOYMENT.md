# Deployment & Launch Guide

Complete step-by-step guide to deploy Amara Okonkwo's portfolio to the web.

## 📋 Pre-Deployment Checklist

Before deploying, ensure:

- [ ] All placeholder text has been replaced with real content
- [ ] All image paths are correct and images exist
- [ ] Contact email is updated
- [ ] Phone number is correct
- [ ] Social media links are updated
- [ ] Company/project names are finalized
- [ ] All testimonials are authentic or removed
- [ ] Color scheme matches brand identity
- [ ] Mobile responsiveness tested
- [ ] Form submission is configured

---

## 🌐 Domain Setup

### Step 1: Purchase Domain

**Recommended Registrars:**
- GoDaddy.com
- Namecheap.com
- Domain.com
- Google Domains (Squarespace)

**Best Domain Names:**
- `amaraokonkwo.com`
- `aureliabuild.com`
- `amara-okonkwo.com`

### Step 2: Point DNS Records

Once you have a hosting provider (see options below), update DNS:

1. Go to your domain registrar
2. Find DNS or Nameserver settings
3. Point to your hosting provider's nameservers
4. Wait 24-48 hours for propagation

---

## 🚀 Hosting Options

### Option 1: Netlify (Recommended - Free Tier)

**Best for:** Quick deployment, automatic HTTPS, built-in forms

#### Steps:

1. Go to **netlify.com**
2. Click **Sign up** (use GitHub, GitLab, or email)
3. Create new site:
   - Drag & drop your HTML, CSS, JS files
   - OR connect GitHub repo and auto-deploy
4. Custom domain:
   - Go to **Site settings → Domain management**
   - Add custom domain
   - Update DNS at registrar
5. HTTPS is automatic ✓

**Contact Form Setup:**
- Netlify has built-in form handling
- Add `netlify` attribute to form:
```html
<form id="contactForm" netlify>
    <!-- form fields -->
</form>
```

---

### Option 2: Vercel (Free Tier)

**Best for:** Performance, Git integration, serverless functions

#### Steps:

1. Go to **vercel.com**
2. Import project from GitHub
3. Deploy automatically
4. Add custom domain in settings
5. HTTPS is automatic ✓

---

### Option 3: GitHub Pages (Free)

**Best for:** Simple, free hosting via GitHub

#### Steps:

1. Create GitHub account
2. Create new repository named `username.github.io`
3. Upload your files (index.html, styles.css, script.js)
4. Enable GitHub Pages in settings
5. Site is live at `https://username.github.io`

**For custom domain:**
- Add CNAME file with your domain
- Point DNS to GitHub
- Enable HTTPS in settings

---

### Option 4: AWS S3 + CloudFront (Scalable)

**Best for:** High traffic, need CDN, enterprise

#### Steps:

1. Create AWS account
2. Create S3 bucket
3. Upload files
4. Enable static website hosting
5. Configure CloudFront distribution
6. Point domain DNS to CloudFront
7. Add SSL certificate via ACM

---

### Option 5: Traditional Web Hosting (cPanel)

**Best for:** Full control, email hosting, multiple sites

#### Steps:

1. Purchase shared/dedicated hosting
2. Upload files via FTP or File Manager
3. Extract files to public_html folder
4. Point domain DNS (usually automatic)
5. Request SSL certificate (usually free)

**Popular Providers:**
- Hostinger.com
- Bluehost.com
- SiteGround.com
- A2Hosting.com

---

## 🔒 SSL Certificate (HTTPS)

### Why HTTPS Matters

✓ Required for Google ranking  
✓ Protects form submissions  
✓ Builds customer trust  
✓ Shows security indicator in browser  

### Getting SSL Certificate

**Free Options:**
- Netlify ✓ (automatic)
- Vercel ✓ (automatic)
- GitHub Pages ✓ (automatic)
- Let's Encrypt (for traditional hosting)

**Commands for Let's Encrypt:**
```bash
# Using Certbot
sudo apt-get install certbot python3-certbot-nginx
sudo certbot certonly --standalone -d yourdomain.com
```

---

## 📧 Email Setup

### Option 1: Gmail Business Email

1. Use domain with Gmail
2. Forward to your personal email
3. Set up in Gmail settings
4. Professional appearance, free tier available

### Option 2: Email Forwarding

Set up at domain registrar to forward emails to personal account:
- `amara@yourdomain.com` → `your-personal@gmail.com`

### Option 3: Professional Email Service

**Paid Options:**
- Google Workspace ($6-14/month)
- Microsoft 365 ($6+/month)
- Zoho Mail (free tier available)

---

## 🔧 Form Submission Setup

### Option 1: Netlify Forms (Easiest)

```html
<form name="contact" method="POST" netlify>
    <input type="text" name="name" required>
    <input type="email" name="email" required>
    <textarea name="message" required></textarea>
    <button type="submit">Send</button>
</form>
```

Submissions appear in Netlify dashboard. Get email notifications in settings.

---

### Option 2: Formspree

1. Go to **formspree.io**
2. Create form
3. Update form `action` attribute:

```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
    <!-- form fields -->
</form>
```

4. Receive emails automatically

---

### Option 3: Web3Forms

1. Go to **web3forms.com**
2. Get your access key
3. Update form:

```html
<form action="https://api.web3forms.com/submit" method="POST">
    <input type="hidden" name="access_key" value="YOUR_ACCESS_KEY">
    <input type="email" name="email" required>
    <textarea name="message" required></textarea>
    <button type="submit">Send</button>
</form>
```

---

### Option 4: Firebase Functions (Advanced)

Set up serverless backend to handle form submissions. Requires Firebase account.

---

## 📊 Analytics Setup

### Google Analytics

1. Go to **analytics.google.com**
2. Sign in with Google account
3. Create new property for your site
4. Get Measurement ID: `G-XXXXXXXXXX`
5. Add code to HTML before `</body>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
</script>
```

6. Verify site in Search Console

---

### Alternative: Plausible Analytics

Privacy-focused alternative (paid, no tracking cookies)

```html
<script defer data-domain="yourdomain.com" src="https://plausible.io/js/script.js"></script>
```

---

## 🔍 SEO & Search Engine Submission

### Step 1: Google Search Console

1. Go to **google.com/webmasters**
2. Add property (verify ownership)
3. Submit sitemap: `yoursite.com/sitemap.xml`
4. Monitor search performance
5. Fix indexing issues

### Step 2: Bing Webmaster Tools

1. Go to **bing.com/webmasters**
2. Add site
3. Verify and submit sitemap

### Step 3: Create Sitemap

Add to `sitemap.xml`:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url>
        <loc>https://yourdomain.com/</loc>
        <lastmod>2025-01-01</lastmod>
        <priority>1.0</priority>
    </url>
</urlset>
```

---

## 🎯 Performance Optimization Before Launch

### 1. Minify Code

**Minify CSS:**
```bash
# Using csso-cli
npm install -g csso-cli
csso styles.css --output styles.min.css
```

**Minify JavaScript:**
```bash
# Using terser
npm install -g terser
terser script.js --output script.min.js
```

### 2. Optimize Images

**Using ImageMagick:**
```bash
convert original.jpg -quality 80 -resize 1200x optimized.jpg
```

**Using online tools:**
- TinyPNG.com
- Squoosh.app
- ImageOptim

### 3. Enable Compression

In `.htaccess` (for Apache):
```apache
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript
</IfModule>
```

---

## 🧪 Post-Deployment Testing

### Functional Testing

- [ ] Navigate to each section
- [ ] Click all internal links
- [ ] Test mobile menu
- [ ] Submit contact form
- [ ] Verify form receives submission
- [ ] Click all external links
- [ ] Download portfolio PDF
- [ ] Check email in footer works

### Performance Testing

Use these free tools:

**Google PageSpeed Insights:**
- https://pagespeed.web.dev/
- Target: 90+ score

**GTmetrix:**
- https://gtmetrix.com/
- Check load time and metrics

**WebPageTest:**
- https://www.webpagetest.org/
- Detailed performance analysis

### Mobile Testing

- [ ] Test on iPhone
- [ ] Test on Android
- [ ] Test on tablet
- [ ] Check touch interactions
- [ ] Verify text readability
- [ ] Check button sizes (min 44x44px)

### SEO Testing

**Yoast SEO Check:**
- https://yoast.com/
- Verify meta tags

**Structured Data Testing:**
- https://schema.org/validator/
- Validate JSON-LD

**Mobile Friendliness:**
- https://search.google.com/test/mobile-friendly

### Browser Testing

Test on:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

---

## 📈 Post-Launch Checklist

**Week 1:**
- [ ] Monitor Analytics
- [ ] Check form submissions working
- [ ] Verify email notifications
- [ ] Monitor site speed
- [ ] Check error logs

**Month 1:**
- [ ] Review Google Analytics
- [ ] Check Google Search Console
- [ ] Monitor keyword rankings
- [ ] Check for broken links
- [ ] Update portfolio with new projects

**Ongoing:**
- [ ] Monthly content updates
- [ ] Quarterly SEO audit
- [ ] Bi-annual security check
- [ ] Annual design refresh

---

## 🔧 Troubleshooting Common Issues

### Site Won't Load After Upload

**Solution:**
- Check file names (case-sensitive on Linux)
- Ensure files are in correct folder
- Check permissions (755 for folders, 644 for files)
- Clear browser cache (Ctrl+Shift+Del)

### CSS/JS Not Loading

**Solution:**
- Check file paths in HTML
- Use relative paths: `./styles.css`
- Check CORS headers if using CDN
- Clear browser cache

### Form Not Sending Emails

**Solution:**
- Verify form provider is connected
- Check email address is correct
- Look for spam folder
- Test with free form provider first

### Mobile Menu Not Working

**Solution:**
- Check JavaScript is enabled
- Verify hamburger ID matches
- Clear browser cache
- Test in different browser

### Site Slow to Load

**Solution:**
- Optimize images (use WebP)
- Enable gzip compression
- Use CDN for static files
- Minimize CSS/JS files
- Remove unused fonts

---

## 🚨 Security Checklist

- [ ] HTTPS enabled (green lock icon)
- [ ] Regular backups automated
- [ ] Keep software updated
- [ ] Don't expose sensitive info
- [ ] Validate form input
- [ ] Use strong passwords
- [ ] Enable 2FA on hosting account
- [ ] Monitor for suspicious activity
- [ ] SSL certificate valid
- [ ] Remove debug console logs

---

## 📱 Domain & Email Best Practices

### Professional Email Checklist

- [ ] Use custom domain email
- [ ] Set up professional signature
- [ ] Enable 2FA on email account
- [ ] Create email forwarding rules
- [ ] Set up auto-responder for business hours

### Domain Management

- [ ] Auto-renew enabled
- [ ] Privacy protection on (if needed)
- [ ] DNSSEC enabled (for security)
- [ ] DNS backups configured
- [ ] Registrar account secured

---

## 🎉 Launch Day Checklist

**24 Hours Before:**
- [ ] Final content review
- [ ] Test all forms
- [ ] Mobile test on real devices
- [ ] Performance test
- [ ] Security scan

**Launch Time:**
- [ ] Update DNS records
- [ ] Submit to Search Console
- [ ] Announce on social media
- [ ] Share with network
- [ ] Monitor for issues

**After Launch:**
- [ ] Monitor analytics real-time
- [ ] Check error logs
- [ ] Verify form submissions
- [ ] Test on different devices
- [ ] Get feedback from users

---

## 📞 Support Resources

### Hosting Support
- Netlify Support: support.netlify.com
- Vercel Docs: vercel.com/docs
- GitHub Pages Help: pages.github.com

### SEO Help
- Google Search Central: google.com/webmasters
- Google Analytics Help: support.google.com/analytics

### Performance
- Web.dev: web.dev/performance
- MDN Docs: developer.mozilla.org

---

## 💡 Pro Launch Tips

1. **Don't Rush** - Take time to test thoroughly
2. **Backup Everything** - Before making changes
3. **Monitor Performance** - First week is critical
4. **Get Feedback** - Share with friends first
5. **Promote Gradually** - Build audience over time
6. **Stay Updated** - Keep content fresh
7. **Monitor Analytics** - Make data-driven decisions
8. **Engage Visitors** - Quick response to inquiries
9. **Ask for Testimonials** - After good interactions
10. **Celebrate Milestones** - Share success with network

---

**Congratulations on launching your professional portfolio! 🚀**

For questions or troubleshooting, refer to README.md or CUSTOMIZATION.md.

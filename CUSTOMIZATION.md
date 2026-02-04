# Quick Customization Guide

A quick reference for the most common customizations you might want to make to the portfolio.

## 🎨 Color Scheme

Edit the CSS variables in `styles.css` (lines 14-23):

```css
:root {
    --color-primary: #F2C9D8;              /* Main accent pink */
    --color-primary-dark: #E8A8C3;         /* Darker pink for hover */
    --color-primary-light: #F8DFE9;        /* Light pink for backgrounds */
    --color-accent-green: #2D5016;         /* Green (agriculture) */
    --color-accent-green-light: #6BA547;   /* Light green */
    --color-text-dark: #2A2A2A;            /* Main text color */
    --color-text-light: #6B6B6B;           /* Secondary text */
    --color-text-muted: #9A9A9A;           /* Muted text */
    --color-bg-white: #FFFFFF;             /* Main background */
    --color-bg-light: #F9F7F4;             /* Light background */
    --color-border: #E8E8E8;               /* Border color */
}
```

**Examples:**
- Change primary pink to purple: `--color-primary: #9D7EC0;`
- Change accent green to blue: `--color-accent-green: #1E3A8A;`

## 📝 Text Content

### Page Title & Meta Data
Find in `index.html` `<head>` section:
```html
<title>Amara Okonkwo - Construction Developer & Agricultural Investor</title>
<meta name="description" content="Your new description here">
```

### Hero Section
Lines in `index.html`:
```html
<h1 class="hero-title">Your Name Here</h1>
<p class="hero-subtitle">Your subtitle with disciplines</p>
<p class="hero-description">Your description paragraph</p>
```

### About Section
```html
<h2 class="section-title">About Me</h2>
<p>Your bio paragraph 1...</p>
<p>Your bio paragraph 2...</p>
```

### Sections to Modify
1. **Navigation** - Update company name and section titles
2. **Hero** - Name, subtitle, description
3. **About** - Full biography
4. **Construction** - Company name, timeline items, partners
5. **Agriculture** - Farm details, operations info
6. **Projects** - Project titles, descriptions, categories
7. **Testimonials** - Quotes and attribution
8. **Contact** - Email, phone, office location

## 🖼️ Images

### Replace Placeholder Images

All images use placeholder names like `placeholder-about.jpg`

**In HTML (find & replace):**
```html
<!-- Old -->
<img src="placeholder-about.jpg" alt="...">

<!-- New -->
<img src="/images/your-actual-image.jpg" alt="Description of image">
```

### Recommended Image Paths
```
/images/
├── hero-bg.jpg
├── about-profile.jpg
├── farm-operations.jpg
├── project-zenith.jpg
├── project-greenfield.jpg
└── project-palmtrees.jpg
```

### Image Optimization Tips
- Use WebP format when possible for faster loading
- Compress images before uploading
- Use appropriate dimensions (not 8000px wide for web)
- Include descriptive alt text
- Consider using a CDN for faster delivery

## 🔗 Links & Contact Info

### Email & Phone
In Contact section:
```html
<a href="mailto:amara@aureliabuild.com">amara@aureliabuild.com</a>
<a href="tel:+234123456789">+234 (123) 456-789</a>
```

### Social Media Links
In Contact Info and Footer:
```html
<a href="https://linkedin.com/in/yourprofile" aria-label="LinkedIn">LinkedIn</a>
<a href="https://twitter.com/yourhandle" aria-label="Twitter">Twitter</a>
<a href="https://instagram.com/yourhandle" aria-label="Instagram">Instagram</a>
```

### PDF Portfolio Download
```html
<a href="your-portfolio.pdf" class="btn btn-secondary">Download Portfolio</a>
```

## 📊 Statistics

### Update About Section Stats
```html
<div class="stat-card">
    <h3>50+</h3>
    <p>Projects Delivered</p>
</div>
```

Change the number and label to match your actual stats.

## 💼 Timeline Items

### Add/Remove Timeline Entries

To add a new timeline item in Construction section, copy and modify:

```html
<div class="timeline-item fade-in-on-scroll">
    <div class="timeline-marker">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 2L15.09 8.26H22L17.18 12.6L19.34 18.87L12 14.53L4.66 18.87L6.82 12.6L2 8.26H8.91L12 2Z"/>
        </svg>
    </div>
    <div class="timeline-content">
        <h3>Company Name</h3>
        <p class="timeline-role">Your Job Title</p>
        <p class="timeline-period">2020 – 2023</p>
        <p class="timeline-description">Description of your role...</p>
        <ul class="timeline-list">
            <li>Achievement 1</li>
            <li>Achievement 2</li>
        </ul>
    </div>
</div>
```

## 🏆 Projects Section

### Modify Project Cards

```html
<div class="project-item fade-in-on-scroll">
    <div class="project-image">
        <img src="project-image.jpg" alt="Project name and description" loading="lazy">
        <div class="project-overlay">
            <h3>Project Title</h3>
            <p>Project Subtitle</p>
        </div>
    </div>
    <div class="project-info">
        <p>Project description and details...</p>
        <span class="project-category">Category</span>
    </div>
</div>
```

**Categories:** Construction, Real Estate, Agriculture, Engineering

## 💬 Testimonials

### Add/Edit Testimonials

```html
<div class="testimonial-card fade-in-on-scroll">
    <div class="testimonial-text">
        <p>"Quote text here..."</p>
    </div>
    <div class="testimonial-author">
        <h4>Person Name</h4>
        <p>Title, Company</p>
    </div>
</div>
```

## 🎯 Navigation Menu

Update main navigation in navbar:
```html
<ul class="nav-menu" id="navMenu">
    <li><a href="#home" class="nav-link">Home</a></li>
    <li><a href="#about" class="nav-link">About</a></li>
    <li><a href="#construction" class="nav-link">Construction</a></li>
    <!-- Add/remove items as needed -->
</ul>
```

**Important:** Make sure section IDs match the nav links:
```html
<section id="construction">...</section>
<a href="#construction">Construction</a>  <!-- Must match -->
```

## 🔧 Form Customization

### Connect to Email Service

In `script.js`, around line 180, modify the form submission:

```javascript
// Replace placeholder with actual API call
fetch('https://your-backend-api.com/send-email', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, subject, message })
})
.then(response => response.json())
.then(data => {
    showFormMessage('Email sent successfully!', 'success');
    contactForm.reset();
})
.catch(error => {
    showFormMessage('Error sending email. Please try again.', 'error');
});
```

### Add Form Fields

To add a new field:

```html
<!-- In HTML -->
<div class="form-group">
    <label for="company">Company</label>
    <input type="text" id="company" name="company">
</div>

<!-- In JavaScript validation -->
const company = formData.get('company').trim();
```

## 📱 Responsive Breakpoints

To adjust mobile layouts, edit in `styles.css`:

```css
@media (max-width: 768px) {
    /* Tablet changes */
}

@media (max-width: 480px) {
    /* Mobile changes */
}
```

## 🎨 Font Changes

### Change Serif Font (Headings)
```css
:root {
    --font-serif: 'Georgia', 'Garamond', serif;  /* Change here */
}
```

Options: `Georgia`, `Garamond`, `Palantino`, `Baskerville`, `Times New Roman`

### Change Sans-Serif Font (Body)
```css
:root {
    --font-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
}
```

### Change Font Sizes
```css
:root {
    --font-size-3xl: 42px;  /* Edit these values */
    --font-size-2xl: 32px;
    --font-size-xl: 24px;
}
```

## ⚙️ Spacing Adjustments

Change the base spacing scale:
```css
:root {
    --space-lg: 24px;   /* Standard gap between sections */
    --space-2xl: 48px;  /* Large gap */
    --space-3xl: 64px;  /* Extra large gap */
}
```

## 🔍 SEO Updates

### Update Meta Tags
```html
<meta name="description" content="Your unique value proposition">
<meta name="keywords" content="construction, real estate, agriculture, engineering">
<meta property="og:title" content="Your Name - Your Title">
<meta property="og:description" content="Your description for social sharing">
<meta property="og:image" content="https://yoursite.com/og-image.jpg">
```

### Update Structured Data
```html
<script type="application/ld+json">
{
    "@type": "Person",
    "name": "Your Name",
    "url": "https://yoursite.com",
    "jobTitle": "Your Job Title",
    "worksFor": {
        "@type": "Organization",
        "name": "Your Company"
    }
}
</script>
```

## 🔐 Security Tips

1. **Form Validation** - Always validate on both client and server
2. **HTTPS** - Use SSL certificate for your domain
3. **Email** - Never expose email submission to spam
4. **No Sensitive Data** - Don't hardcode API keys or passwords
5. **CORS** - Set proper CORS headers if using external APIs

## 📊 Analytics Integration

### Google Analytics (GA4)

Add before closing `</body>` tag:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXX"></script>
<script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXX');
</script>
```

Replace `G-XXXXXXXX` with your Google Analytics ID.

## 🧪 Testing Checklist

- [ ] All links work correctly
- [ ] Images load properly
- [ ] Form submits successfully
- [ ] Mobile menu opens/closes
- [ ] Navigation highlights correct section
- [ ] Animations play smoothly
- [ ] Colors display correctly
- [ ] Text is readable on mobile
- [ ] Contact info is up to date
- [ ] Social links work
- [ ] Page loads quickly

## 🚀 Deployment Checklist

- [ ] Replace all placeholder images
- [ ] Update all text content
- [ ] Fix all links and URLs
- [ ] Test form submission
- [ ] Add Google Analytics
- [ ] Set up SSL certificate (HTTPS)
- [ ] Test on mobile devices
- [ ] Check SEO tags
- [ ] Optimize images
- [ ] Set up email forwarding for contact form

## 💡 Pro Tips

1. **Keep It Updated** - Refresh project showcase quarterly
2. **Monitor Analytics** - See what visitors engage with
3. **Mobile First** - Most visitors come from mobile
4. **Fast Loading** - Compress images and minimize assets
5. **Fresh Content** - Add blog posts or case studies periodically
6. **Call-to-Action** - Make it clear what you want visitors to do
7. **Social Proof** - Testimonials and case studies build trust
8. **Easy Contact** - Make it simple to reach out
9. **Professional Tone** - Maintain credibility throughout
10. **Mobile Testing** - Always test on real devices

---

**Need Help?** See README.md for detailed documentation and troubleshooting guide.

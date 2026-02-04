# 🚀 Quick Start Guide

Get your portfolio online in 5 minutes or customize it locally in seconds.

---

## 📥 What You Have

```
Your Portfolio Package:
├── index.html              - Main website file
├── styles.css              - All styling & animations
├── script.js               - Interactive features
├── README.md               - Complete documentation
├── CUSTOMIZATION.md        - How to customize
├── DEPLOYMENT.md           - How to deploy
├── FEATURES.md             - Feature overview
└── QUICK_START.md          - This file!
```

**Total Size:** ~145 KB (uncompressed) | ~40 KB (compressed)  
**Dependencies:** None (pure HTML/CSS/JS)  
**Browser Support:** All modern browsers (Chrome, Firefox, Safari, Edge)

---

## ⚡ Quick Start Option 1: Test Locally (30 seconds)

### Windows
1. Download all files to a folder
2. Right-click `index.html` → **Open with → Chrome/Firefox**
3. Done! Your portfolio is live locally

### Mac
1. Download all files to a folder
2. Double-click `index.html`
3. Done! Opens in your default browser

### Linux
```bash
# Navigate to folder
cd /path/to/portfolio

# Open in browser (choose one)
firefox index.html      # Firefox
google-chrome index.html # Chrome
chromium index.html     # Chromium
```

---

## 📝 Quick Start Option 2: Customize Content (5 minutes)

### Step 1: Edit Main Content
Open `index.html` in a text editor (VS Code, Notepad++, etc.)

**Find & Replace These:**
```html
Amara Okonkwo              → Your Name
amara@aureliabuild.com     → Your Email
+234 (123) 456-789         → Your Phone
Aurelia Build Co.          → Your Company Name
```

### Step 2: Update Colors (Optional)
Open `styles.css`, find line 16:
```css
--color-primary: #F2C9D8;  /* Change this pink to any color */
```

Example: `--color-primary: #87CEEB;` (sky blue)

### Step 3: Replace Images
Replace all `placeholder-*.jpg` with your actual images:
```html
src="placeholder-about.jpg"  →  src="my-photo.jpg"
```

### Step 4: Save & Test
Save all files and open `index.html` in browser. Done!

---

## 🌐 Quick Start Option 3: Deploy to Web (2 minutes)

### Fastest Option: Netlify Drag & Drop

1. Go to **netlify.com** (sign up free)
2. Drag & drop your HTML, CSS, JS files
3. Your site is LIVE! ✓

**Get a free domain:** `yourname.netlify.app`

---

### Alternative: GitHub Pages (5 minutes)

1. Go to **github.com** (sign up free)
2. Create new repository: `username.github.io`
3. Upload your HTML, CSS, JS files
4. Go to **github.com/username/username.github.io**
5. Your site is LIVE! ✓

**Get free domain:** `https://username.github.io`

---

### With Custom Domain: Namecheap + Netlify (10 minutes)

1. Buy domain from **namecheap.com** (~$10/year)
2. Upload to **netlify.com**
3. Point DNS at Netlify
4. Enable HTTPS (automatic)
5. Your site is LIVE! ✓

**Get professional domain:** `yourdomain.com`

---

## 🎨 Quick Customizations

### Change Color Scheme
**File:** `styles.css` (line 16-23)

```css
/* Soft Pink (Current) */
--color-primary: #F2C9D8;

/* Change to any of these: */
--color-primary: #FFB3BA;  /* Bright Pink */
--color-primary: #FFB347;  /* Peach */
--color-primary: #C9D8F2;  /* Soft Blue */
--color-primary: #D8F2C9;  /* Soft Green */
--color-primary: #F2E8D8;  /* Beige */
```

### Change Company Name
**File:** `index.html` (multiple locations)

Use Find & Replace:
- **Find:** `Aurelia Build Co.`
- **Replace:** `Your Company Name`

### Change Font Style
**File:** `styles.css` (line 24)

```css
/* Current (Elegant) */
--font-serif: 'Georgia', 'Garamond', serif;

/* Options */
--font-serif: 'Palantino', serif;         /* Classic */
--font-serif: 'Baskerville', serif;       /* Modern */
--font-serif: 'Times New Roman', serif;   /* Traditional */
```

---

## ✅ Pre-Launch Checklist

### Content Changes (Required)
- [ ] Update your name
- [ ] Update your email
- [ ] Update your phone
- [ ] Update company name
- [ ] Update project descriptions
- [ ] Add your real photos

### Optional Enhancements
- [ ] Change color scheme
- [ ] Update font style
- [ ] Add testimonials
- [ ] Customize sections
- [ ] Add more projects

### Before Going Live
- [ ] Test on phone
- [ ] Test in different browsers
- [ ] Check all links work
- [ ] Verify email address works
- [ ] Proofread all text
- [ ] Compress images

---

## 🔗 File Navigation

### Main Content Files
```
index.html          - All your content goes here
                      • Update text, links, images
                      • Add/remove sections
                      • Modify structure

styles.css          - All your styling
                      • Change colors
                      • Adjust spacing
                      • Modify fonts

script.js           - All interactions
                      • Form handling
                      • Animations
                      • Navigation
```

### Documentation
```
README.md           - Full documentation
CUSTOMIZATION.md    - How to customize
DEPLOYMENT.md       - How to deploy
FEATURES.md         - Complete feature list
QUICK_START.md      - This file!
```

---

## 💡 Common Questions

### Q: Do I need to know coding?
**A:** Not for basic customization! Just find and replace text. Full code knowledge helps for advanced changes.

### Q: Can I modify the design?
**A:** Yes! Edit `styles.css` to change colors, fonts, spacing. All changes are in one place.

### Q: How do I add more projects?
**A:** Copy a project card in `index.html` and modify. Each project is a simple HTML block.

### Q: How do I get a custom domain?
**A:** Buy from Namecheap.com (~$10/year) and point to your hosting (Netlify, GitHub Pages, etc.)

### Q: Can I add more sections?
**A:** Yes! Copy an existing section and modify. Remember to add it to navigation.

### Q: Is it mobile-friendly?
**A:** Yes! Already optimized for all devices. No changes needed.

### Q: Do I need to pay for hosting?
**A:** No! Netlify and GitHub Pages offer free hosting.

### Q: Can I add email functionality?
**A:** Yes! See DEPLOYMENT.md for form submission options (free and paid).

### Q: Will it rank on Google?
**A:** Yes! It's fully SEO optimized. Submit to Google Search Console after launch.

---

## 🚨 If Something Breaks

### Portfolio won't display
- Check file path is correct
- Make sure all files are in same folder
- Clear browser cache (Ctrl+Shift+Del)
- Try different browser

### Styling looks wrong
- Check you didn't accidentally edit CSS
- Make sure `styles.css` is in same folder
- Try opening in different browser

### Links don't work
- Check you didn't break the `href` attribute
- Make sure section IDs match link targets
- Verify file names are correct

### Form doesn't submit
- Check email address is correct
- Form requires backend setup (see DEPLOYMENT.md)
- Try Netlify forms (easiest option)

---

## 📚 Learning Path

**Just want to go live?** → Follow Quick Start Option 3  
**Want to customize?** → Follow Quick Start Option 2  
**Want to modify code?** → See CUSTOMIZATION.md  
**Want full documentation?** → See README.md  
**Want all features list?** → See FEATURES.md  

---

## 🎯 Next Steps

### Immediate (Day 1)
1. ✓ Download your portfolio files
2. ✓ Open `index.html` locally to preview
3. ✓ Update your name and contact info
4. ✓ Add your photos

### Short Term (Week 1)
1. ✓ Customize colors to match brand
2. ✓ Update all project descriptions
3. ✓ Add testimonials
4. ✓ Deploy to web

### Medium Term (Month 1)
1. ✓ Set up analytics
2. ✓ Monitor visitors
3. ✓ Optimize based on analytics
4. ✓ Promote on social media

### Long Term (Ongoing)
1. ✓ Keep content fresh
2. ✓ Add new projects
3. ✓ Update achievements
4. ✓ Monitor search rankings

---

## 💬 Support

**Getting stuck?** Check these in order:
1. **QUICK_START.md** (this file) - Quick answers
2. **CUSTOMIZATION.md** - How to customize
3. **README.md** - Complete documentation
4. **DEPLOYMENT.md** - Hosting & launch guide
5. **FEATURES.md** - Feature list

**Need more help?**
- Google "[Your Question] HTML CSS JavaScript"
- Check Mozilla Developer Network (MDN)
- Search Stack Overflow
- Try W3Schools tutorials

---

## 🎉 You're All Set!

**Your portfolio is ready to:**
- ✓ Showcase your work
- ✓ Attract new clients
- ✓ Build your brand
- ✓ Generate leads
- ✓ Establish credibility

**Timeline to live:**
- Local preview: 30 seconds
- Customized: 5 minutes
- Online deployment: 2 minutes
- **Total: 7 minutes!**

---

## 📞 Quick Reference

### File Sizes
- HTML: ~45 KB
- CSS: ~40 KB
- JavaScript: ~15 KB
- **Total: ~100 KB** (before compression)

### Browser Support
- Chrome ✓
- Firefox ✓
- Safari ✓
- Edge ✓
- Mobile browsers ✓

### Performance
- Fast loading (< 2 seconds)
- Smooth animations
- Mobile optimized
- SEO ready

### Security
- HTTPS ready
- No external dependencies
- Form validation built-in
- No sensitive data exposed

---

## 🚀 Launch Commands

### Local Testing
```bash
# Windows - Open in browser
start index.html

# Mac - Open in browser
open index.html

# Linux - Open in browser
firefox index.html
```

### To Deploy with GitHub Pages
```bash
# Initialize git
git init

# Add files
git add .

# Commit
git commit -m "Initial portfolio"

# Push to GitHub (username.github.io)
git push origin main
```

---

**Ready? Pick your path:**

- 🏃 **Fast Track:** Option 3 (Deploy now)
- 🎨 **Creative:** Option 2 (Customize first)
- 🧪 **Explorer:** Option 1 (Test locally)

**Go live in minutes! 🚀**

---

*Created November 22, 2025 | Pure HTML/CSS/JavaScript | Production-Ready*

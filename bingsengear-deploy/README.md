# BINGSEN GEAR - Professional Industrial Website

A complete, professional website for BINGSEN GEAR showcasing strategic component solutions for Semiconductor, Energy, and Automation industries.

## 📁 Project Structure

```
bingsengear-complete/
├── index.html              # Main HTML file
├── css/
│   ├── style.css          # Main styles
│   └── responsive.css     # Responsive styles
├── js/
│   └── main.js            # JavaScript functionality
├── assets/
│   ├── images/
│   │   └── industrial-pattern.svg  # Background pattern
│   └── favicon.svg        # Website favicon
├── README.md              # This file
└── DEPLOYMENT.md          # Deployment instructions
```

## 🚀 Quick Start

1. **Local Preview**: Open `index.html` in any web browser
2. **GitHub Pages**: Follow deployment instructions below
3. **Custom Hosting**: Upload all files to any web server

## 🌐 GitHub Pages Deployment

### Method 1: Simple Upload

1. Create a new GitHub repository: `bingsengear-website`
2. Upload all files from this folder
3. Go to Repository Settings → Pages
4. Select "Deploy from a branch" → "main" branch → "/ (root)" folder
5. Save and wait 1-2 minutes for deployment

### Method 2: Using Git

```bash
# Clone your repository
git clone https://github.com/YOUR-USERNAME/bingsengear-website.git
cd bingsengear-website

# Copy all files
cp -r /path/to/bingsengear-complete/* .

# Commit and push
git add .
git commit -m "Deploy complete website"
git push origin main
```

### Method 3: GitHub Desktop

1. Download [GitHub Desktop](https://desktop.github.com/)
2. Create new repository
3. Copy all files to repository folder
4. Commit and push
5. Enable GitHub Pages in settings

## 🎨 Design Features

### Color Scheme
- **Primary**: Deep Navy Blue (#002D62)
- **Secondary**: Carbon Gray (#333333)
- **Accent**: Electric Blue (#007BFF) - Used only for buttons

### Typography
- **Font**: Inter (from Google Fonts)
- **Letter Spacing**: 0.5px for enhanced readability
- **Hierarchy**: Clear visual hierarchy with proper heading sizes

### Layout
- **Max Width**: 1200px centered container
- **Grid System**: 4-column industry cards (desktop), responsive to 1-column (mobile)
- **Spacing**: 8px modular scale system

### Components
- **Hero Section**: Clean, tool-free design with 4 industry icon cards
- **Navigation**: Fixed header with dropdown menus and search
- **Cards**: White background with subtle shadows and hover effects
- **Certification Bar**: Fixed bottom bar with CE, ANSI, AED, ISO, EN icons
- **Footer**: Contact information and quick links

## 📱 Responsive Design

- **Desktop (≥992px)**: 4-column industry cards
- **Tablet (768px-991px)**: 2-column layout
- **Mobile (<768px)**: 1-column layout, hamburger menu
- **Touch Optimization**: Button sizes and spacing optimized for mobile

## 🔧 Customization

### Update Contact Information
Edit `index.html` footer section:
```html
<p><strong>Email:</strong> sales@bingsengear.com</p>
<p><strong>Phone:</strong> +86 769 1234 5678</p>
<p><strong>Address:</strong> Dongguan, Guangdong, China</p>
```

### Change Colors
Edit CSS variables in `css/style.css`:
```css
:root {
    --color-primary: #002D62;
    --color-secondary: #333333;
    --color-accent: #007BFF;
    /* ... */
}
```

### Add Pages
1. Create new HTML files (e.g., `products.html`, `about.html`)
2. Update navigation links in `index.html`
3. Link between pages using relative paths

## 🛠️ Technical Details

### Browser Support
- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+
- iOS Safari 11+
- Chrome for Android 91+

### Performance
- Single HTTP request for CSS (combined files)
- SVG images for scalability and small file size
- Minimal JavaScript for essential functionality
- Google Fonts loaded asynchronously

### SEO Features
- Semantic HTML5 markup
- Meta tags for description and keywords
- Open Graph tags for social sharing
- Canonical URL
- Responsive design for mobile-first indexing

## 📞 Support

For technical issues or questions:
1. Check the HTML/CSS/JS files for comments
2. Review browser console for JavaScript errors
3. Contact: sales@bingsengear.com

## 📄 License

This website is proprietary to BINGSEN GEAR. All rights reserved.

---

**Version**: 1.0.0  
**Last Updated**: April 2026  
**Deployment Ready**: Yes  
**GitHub Pages Compatible**: Yes
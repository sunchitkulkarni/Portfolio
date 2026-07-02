# Sunchit S Kulkarni — Personal Portfolio

A premium, modern, and responsive personal portfolio website built with HTML, CSS, and JavaScript. Designed for recruiters, ATS compatibility, and professional presentation.

![Tech Stack](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=flat&logo=bootstrap&logoColor=white)

---

## Project Overview

This portfolio showcases **Sunchit S Kulkarni** — a Computer Science student, Data Analytics enthusiast, and aspiring Software Engineer based in Bengaluru, India. The site features a clean glassmorphism design, smooth animations, dark/light mode, and recruiter-focused content layout.

---

## Features

- **Hero Section** — Typing animation, animated profile image, CTA buttons, social links
- **About Me** — Bio with animated statistics (Projects, Internships, Certifications, CGPA)
- **Skills** — Categorized skills with animated progress bars and soft skill tags
- **Experience** — Responsive timeline with glassmorphism cards
- **Education** — Academic timeline with status badges
- **Contact** — Info card + EmailJS-powered contact form
- **Dark / Light Mode** — Persistent theme toggle with localStorage
- **Sticky Navigation** — Animated active link highlighting
- **Scroll Progress Bar** — Visual page scroll indicator
- **Back To Top Button** — Smooth scroll to top
- **Particle.js Background** — Interactive hero particles
- **AOS Animations** — Smooth reveal on scroll
- **Loading Screen** — Branded page load experience
- **SEO Optimized** — Meta tags, Open Graph, JSON-LD structured data
- **Fully Responsive** — Mobile-first design
- **High Performance** — Lazy loading, minimal dependencies

---

## Tech Stack

| Category | Technologies |
|----------|-------------|
| Markup | HTML5 |
| Styling | CSS3, Bootstrap 5, Custom CSS Variables |
| Scripting | Vanilla JavaScript (ES6+) |
| Fonts | Google Fonts — Poppins, Inter |
| Animations | AOS (Animate On Scroll) |
| Background | Particles.js |
| Icons | Bootstrap Icons |
| Contact Form | EmailJS |
| Deployment | GitHub Pages, Netlify, Vercel |

---

## Folder Structure

```
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   └── profile-placeholder.svg
│   ├── resume/
│   │   └── Sunchit_Kulkarni_Resume.pdf  ← Add your resume here
│   └── icons/
│       └── favicon.svg
└── README.md
```

---

## Installation

1. **Clone or download** this repository:

```bash
git clone https://github.com/yourusername/portfolio.git
cd portfolio
```

2. **Replace placeholder assets:**
   - Profile photo: Replace `assets/images/profile-placeholder.svg` with your photo (update `src` in `index.html` if using `.jpg` or `.png`)
   - Resume: Add your PDF to `assets/resume/Sunchit_Kulkarni_Resume.pdf`

3. **Configure EmailJS** (for contact form):

   - Create a free account at [emailjs.com](https://www.emailjs.com/)
   - Create a service, template, and get your Public Key
   - Update credentials in `js/script.js`:

```javascript
const CONFIG = {
  emailjs: {
    publicKey: 'YOUR_PUBLIC_KEY',
    serviceId: 'YOUR_SERVICE_ID',
    templateId: 'YOUR_TEMPLATE_ID'
  }
};
```

4. **Update social links** in `index.html` (LinkedIn, GitHub URLs if different)

5. **Open locally:**

   - Double-click `index.html`, or
   - Use Live Server extension in VS Code, or
   - Run a local server:

```bash
# Python 3
python -m http.server 8000

# Node.js (npx)
npx serve .
```

   Then visit `http://localhost:8000`

---

## Deployment

### GitHub Pages

1. Push the `portfolio` folder to a GitHub repository
2. Go to **Settings → Pages**
3. Under **Source**, select branch `main` and folder `/ (root)` or `/portfolio`
4. Save — your site will be live at `https://yourusername.github.io/repo-name/`

### Netlify

1. Sign up at [netlify.com](https://www.netlify.com/)
2. Click **Add new site → Import an existing project**
3. Connect your GitHub repo or drag-and-drop the `portfolio` folder
4. Build settings: leave blank (static site)
5. Deploy — Netlify provides a free `.netlify.app` URL

### Vercel

1. Sign up at [vercel.com](https://vercel.com/)
2. Click **Add New → Project**
3. Import your GitHub repository
4. Framework Preset: **Other**
5. Root Directory: `portfolio` (if applicable)
6. Deploy — Vercel provides a free `.vercel.app` URL

---

## Customization

| What to change | Where |
|----------------|-------|
| Personal info | `index.html` |
| Colors & theme | `css/style.css` (`:root` variables) |
| Typing animation strings | `js/script.js` (`CONFIG.typing.strings`) |
| Statistics numbers | `index.html` (`data-count` attributes) |
| Skill percentages | `index.html` (`data-width` attributes) |
| SEO meta tags | `index.html` (`<head>` section) |

---

## Color Palette

| Role | Color |
|------|-------|
| Primary | `#4F46E5` |
| Secondary | `#06B6D4` |
| Accent | `#8B5CF6` |
| Light Background | `#FFFFFF` |
| Dark Background | `#0F172A` |

---

## License

This project is open source and available for personal and portfolio use.

---

## Author

**Sunchit S Kulkarni**

- Email: sunchitkulkarni@gmail.com
- LinkedIn: [linkedin.com/in/sunchit-kulkarni](https://www.linkedin.com/in/sunchit-kulkarni)
- GitHub: [github.com/sunchitkulkarni](https://github.com/sunchitkulkarni)

---

Made with ❤️ using HTML, CSS & JavaScript

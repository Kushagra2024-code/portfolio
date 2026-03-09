# 🚀 Kushagra's Portfolio

A modern, minimalist, and fully responsive developer portfolio website built with React, Vite, Tailwind CSS, and Framer Motion.

## ✨ Features

- **Modern Design**: Clean and professional UI with dark theme and gradient accents
- **Smooth Animations**: Beautiful animations powered by Framer Motion
- **Fully Responsive**: Perfect display on all devices (mobile, tablet, desktop)
- **Fast Performance**: Built with Vite for lightning-fast load times
- **Type Animation**: Dynamic typing effect in hero section
- **Glassmorphism**: Modern glassmorphic card designs
- **Smooth Scrolling**: Seamless navigation between sections

## 📂 Project Structure

```
portfolio/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx              # Sticky navigation bar
│   │   ├── Hero.jsx                # Landing section with typing animation
│   │   ├── About.jsx               # About and education section
│   │   ├── Skills.jsx              # Skills grid with icons
│   │   ├── Projects.jsx            # Featured projects cards
│   │   ├── CompetitiveProgramming.jsx  # CP stats and achievements
│   │   ├── Achievements.jsx        # Timeline of achievements
│   │   ├── Contact.jsx             # Contact form
│   │   └── Footer.jsx              # Footer with social links
│   ├── App.jsx                     # Main app component
│   ├── main.jsx                    # Entry point
│   └── index.css                   # Global styles
├── index.html                      # HTML template
├── package.json                    # Dependencies
├── vite.config.js                  # Vite configuration
├── tailwind.config.js              # Tailwind configuration
├── postcss.config.js               # PostCSS configuration
└── README.md                       # This file
```

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Icons** - Icon library
- **React Type Animation** - Typing animation effect
- **React Intersection Observer** - Scroll animations

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Navigate to the project directory**

```bash
cd portfolio
```

2. **Install dependencies**

```bash
npm install
```

### Running Locally

Start the development server:

```bash
npm run dev
```

The site will be available at `http://localhost:3000`

### Building for Production

Build the production-ready bundle:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## 📦 Dependencies

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "framer-motion": "^10.16.4",
    "react-icons": "^4.11.0",
    "react-type-animation": "^3.2.0",
    "react-intersection-observer": "^9.5.3"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.0",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.31",
    "tailwindcss": "^3.3.5",
    "vite": "^5.0.0"
  }
}
```

## 🎨 Customization

### Colors

Edit the color scheme in `tailwind.config.js`:

```javascript
colors: {
  primary: '#0EA5E9',
  secondary: '#8B5CF6',
  dark: {
    100: '#1E293B',
    200: '#0F172A',
    300: '#020617',
  }
}
```

### Content

Update your personal information in the component files:
- **Hero.jsx** - Name, roles, and tagline
- **About.jsx** - Bio and education details
- **Skills.jsx** - Your technical skills
- **Projects.jsx** - Your portfolio projects
- **CompetitiveProgramming.jsx** - CP profile stats
- **Contact.jsx** - Contact information and form

### Fonts

The portfolio uses Inter font from Google Fonts. Change it in `index.html` and `tailwind.config.js`.

## 📱 Sections

1. **Hero** - Eye-catching introduction with animated typing
2. **About** - Professional summary and education
3. **Skills** - Technical skills with animated icons
4. **Projects** - Showcase of featured projects
5. **Competitive Programming** - CP stats and achievements
6. **Achievements** - Timeline of accomplishments
7. **Contact** - Contact form and information
8. **Footer** - Social links and copyright

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect Vite and deploy

### Netlify

1. Build the project: `npm run build`
2. Drag and drop the `dist` folder to [Netlify](https://netlify.com)

### GitHub Pages

1. Install gh-pages: `npm install -D gh-pages`
2. Add to package.json:
```json
"homepage": "https://yourusername.github.io/portfolio",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```
3. Deploy: `npm run deploy`

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👤 Author

**Kushagra**
- GitHub: [@Kushagra2024-code](https://github.com/Kushagra2024-code)
- LinkedIn: [Kushagra](https://linkedin.com/in/kushagra-823745328)
- Email: kushagra2006kumar@gmail.com

## ⭐ Show your support

Give a ⭐️ if you like this project!

---

Made with ❤️ by Kushagra

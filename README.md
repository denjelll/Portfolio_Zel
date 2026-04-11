# 🚀 Denzel's Professional Portfolio

A modern, highly interactive, and fully responsive personal portfolio website built with React and Vite. Designed to showcase my journey, skills, and projects as a Fullstack Web Developer and ERP Solutions Developer.

![Portfolio Preview](./public/preview.png)

🌐 **[View Live Demo Here](https://portfolio-denzel.vercel.app/)**

---

## ✨ Key Features

- **Modern UI/UX:** Dark theme with sleek Glassmorphism and glowing neon cyan accents.
- **Scroll Spy Navigation:** Smart navbar that highlights the active section as you scroll.
- **Interactive Timeline:** A visually appealing journey roadmap displaying education and experiences.
- **Dynamic Project Showcase:** A smooth auto-playing carousel built with Swiper.js, complete with premium frosted glass hover effects.
- **Functional Contact Form:** Directly integrated with EmailJS to send real-time emails without needing a backend.
- **Micro-Interactions:** Tactile button clicks, hovering floating icons, and animated typing effects via Typed.js.
- **Performance Optimized:** 60FPS smooth scrolling with passive event listeners and lazy-loaded images.
- **Accessibility (a11y) Ready:** Fully optimized for screen readers with proper ARIA labels.
- **Analytics Tracking:** Integrated with Vercel Analytics and Speed Insights for real-time traffic monitoring.

---

## 🛠️ Tech Stack

- **Frontend Framework:** React.js (v18+)
- **Build Tool:** Vite
- **Styling:** Custom CSS3 (Flexbox, CSS Grid, CSS Variables, Animations)
- **Carousel/Slider:** Swiper.js
- **Typing Animation:** Typed.js
- **Email Integration:** EmailJS
- **Icons:** FontAwesome
- **Deployment & Analytics:** Vercel

---

## 🚀 Getting Started (Local Development)

Follow these instructions to set up and run the project on your local machine.

### 1. Clone the repository

```bash
git clone https://github.com/denjelll/Portfolio_Zel.git
cd Portfolio_Zel
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory of the project and add your EmailJS configuration:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id_here
VITE_EMAILJS_TEMPLATE_ID=your_template_id_here
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
```

_(Note: You can get these keys by creating a free account at EmailJS)_

### 4. Run the development server

```bash
npm run dev
```

Open http://localhost:5173 in your browser to view the application.

---

## 📝 Code Structure Highlight

- `src/App.jsx` - Main component handling layout, scroll spy logic, and analytics.
- `src/style.css` - Centralized styling featuring CSS variables for easy theming.
- `src/Projects.jsx` & `ProjectModal.jsx` - Dynamic rendering of portfolio items with a custom-built interactive modal.
- `src/Contact.jsx` - Form handling and asynchronous email submission.

---

## 📬 Contact

Created with ❤️ by **Benediktus Denzel**

- **LinkedIn:** Denzel Lumenon
- **GitHub:** @denjelll
- **Email:** lumenondenzel@gmail.com

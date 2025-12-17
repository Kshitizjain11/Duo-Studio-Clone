# Duo Studio Web Clone

A modern, animated React web clone of the Duo Studio agency site, featuring:

- Animated hero section with GSAP and Locomotive Scroll
- Custom animated cursor
- Interactive navbar with pink overlay and infinite marquee effect
- Responsive, visually rich project and about sections
- Tailwind CSS utility classes for layout and style
- Custom CSS for marquee animation

## Features

- **GSAP Animations**: Smooth scroll, text, and video transitions
- **Locomotive Scroll**: Parallax and smooth scrolling
- **Custom Navbar Marquee**: Pink overlay with infinite scrolling text on hover
- **Animated Cursor**: Follows mouse, changes on hover
- **Responsive Design**: Looks great on all devices

## Getting Started

1. **Install dependencies**
	```bash
	npm install
	```
2. **Start the development server**
	```bash
	npm run dev
	```
3. **Open in browser**
	Visit [http://localhost:5173](http://localhost:5173) (or the port shown in your terminal)

## Project Structure

- `src/App.jsx` — Main React component, all page sections and logic
- `src/NavMarquee.jsx` — Reusable marquee overlay component
- `src/navMarquee.css` — Custom CSS for marquee animation
- `public/` — Static assets (images, video, etc.)

## Customization
- Edit `src/App.jsx` and `src/NavMarquee.jsx` to change content or effects
- Adjust animation speed or style in `src/navMarquee.css`

## Credits
- [GSAP](https://greensock.com/gsap/)
- [Locomotive Scroll](https://locomotivemtl.github.io/locomotive-scroll/)
- [Duo Studio](https://duostudio.co/) (original design inspiration)

---

**Made with React, GSAP, and love.**

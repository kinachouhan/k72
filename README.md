Live :-  https://k72-8x4g.onrender.com/

# Fullscreen Animated Navigation (GSAP)

A modern **fullscreen animated navigation menu** built using **React, Tailwind CSS, and GSAP**.  
The navigation opens with a stair-style animation and smooth 3D link transitions, inspired by high-end agency websites.



## 🚀 Features

- Fullscreen navigation overlay
- GSAP timeline-based open & close animations
- Stairing panel animation effect
- 3D rotating navigation links
- Smooth reverse animation on close
- Fully responsive layout
- Clean and minimal UI
- Context-based state management



## 🛠️ Tech Stack

- **React**
- **Tailwind CSS**
- **GSAP**
- **@gsap/react**
- **Context API**


## 🎯 How It Works

- Navigation state is managed using **React Context**
- When `navOpen` becomes `true`:
  - Fullscreen nav is displayed
  - Stair panels animate from bottom to top
  - Navigation links rotate into view using `rotateX`
- When closed:
  - Animations reverse smoothly
  - DOM visibility is controlled via GSAP timelines

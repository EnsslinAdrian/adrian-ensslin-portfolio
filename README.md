# Adrian Enßlin – Portfolio Frontend (Angular · Three.js · GSAP)

Welcome to my personal portfolio project.  
This application showcases my work at the intersection of **Frontend Engineering**, **DevSecOps**, **3D Interaction**, **Security**, and **UX-oriented Software Development**.

The site was developed with a focus on performance, animations, and high-quality interaction design — including custom **Three.js effects**, **GSAP ScrollTrigger**, **responsive components**, and **modular architecture** with Angular 21+.

## Table of Contents
- [Features](#features)
- [Folder Structure](#folder-structure)
- [Installation & Setup](#installation--setup)
- [Generate Sitemap](#generate-sitemap)
- [Mail Service API](#mail-service-api)
- [Author](#author)
- [License](#license)

<br>

## Features 

### 🎨 UI & Animations
- Elegant, modular typography system  
- GSAP ScrollTrigger for smooth on-scroll animations  
- Custom Fade-Up Directive  
- Dynamic Progress Bars (Skills)  
- Responsive layouts for desktop, tablet, and mobile

### 🌀 Three.js Sphere Animation
- ShaderMaterial (GLSL)
- Dynamic deformation
- Raycasting interaction (Mouse/Touch)
- UnrealBloom post-processing  
- Smooth orbit controls

### 🛠️ Technology Stack
- **Angular 20+ (Standalone)**
- **Three.js 0.181.2**
- **GSAP + ScrollTrigger**
- **TypeScript 5.9.3**
- **Simplex-Noise** for organic deformation
- **Responsive SCSS Architecture**
- **Forms with Angular Reactive Forms**

### 🎯 Architecture & DevSecOps Influences  
- Clean component structure  
- Reactive form processing  
- Request service layer (HTTP + Signals-ready)
- Deployment optimized (ng build + Sitemap Generator)

---

<br>

## Folder Structure 
```
📦 new_portfolio_frontend
├─ 📁 public
│ ├─ fonts/ → Fonts
│ ├─ img/ → Images & Icons
│ ├─ videos/ → Background videos
│ ├─ favicon.ico
│ ├─ robots.txt
│ ├─ .htaccess
│
├─ 📁 src
│ ├─ 📁 app
│ │ ├─ 📁 main-content/ → Main page
│ │ ├─ 📁 three-content/ → Three.js Sphere + Shader
│ │ ├─ 📁 shader/ → GLSL Shader files
│ │ ├─ 📁 shared/ → Reusable UI components
│ │ │ ├─ text/ → Typography & headings
│ │ │ ├─ gsap-btn/ → GSAP animated button
│ │ ├─ 📁 imprint/ → Imprint / Privacy
│ │
│ ├─ 📁 directive
│ │ ├─ fade-up.directive.ts → GSAP Scroll Animation
│ ├─ 📁 service
│ │ ├─ mail.service.ts → Mail service
│ ├─ fonts.scss → Global font definitions
│ ├─ index.html
│ ├─ main.ts
│ ├─ styles.scss
│
├─ angular.json
├─ package.json
├─ generate-sitemap.js
├─ README.md
├─ tsconfig.json
```
---

<br>


## Installation & Setup 

### 1️⃣ Clone Repository

```bash
git clone <repo-url>
cd new_portfolio_frontend
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Start Dev Server

```bash
npm start
```

### 4️⃣ Production Build

```bash
npm run build
```

---

<br>


## Generate Sitemap  

### 🔍 1. Build with Source Maps

```bash
npm run map
```

### 📦 2. Bundle Analysis with Source Map Explorer

```bash
npm run analyze
```

<br>

---


## Mail Service API 

Contact requests are handled via:

```
POST https://api.example.com/sendMail
```

The service is located at:

```
/src/app/services/mail.service.ts
```

---

<br>


## Author 

**Adrian Enßlin**  
Fullstack & DevSecOps Engineer  
Web: https://adrianensslin.de  
GitHub: https://github.com/EnsslinAdrian

---

<br>


## License
This project is licensed under the **CC BY-NC-ND 4.0** license.  
Please see the [LICENSE](./LICENSE) file for full details.

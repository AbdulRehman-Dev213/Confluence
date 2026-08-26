# 🌊 Confluence

A modern, **social media feed interface** built entirely with **HTML5**, **CSS3**, and **vanilla JavaScript**. Confluence is a frontend practice project inspired by Instagram's UI, created to strengthen layout, theming, and interactivity skills while showcasing a fully custom design system.

---

# 📖 Overview

Confluence is a single-page social feed interface designed around a fictional platform of the same name. The interface combines a custom aquamarine/blue gradient identity, a three-column layout, and light/dark theming to deliver a clean, modern browsing experience.

The project is entirely self-contained frontend work — no frameworks, no build tools — focused on mastering layout fundamentals, CSS custom properties, and DOM interactivity.

---

# ✨ Features

- Three-column layout (sidebar, feed, suggestions)
- Clean and semantic HTML5 structure
- Fully custom CSS styling — no frameworks
- CSS Variables (`:root`) for a reusable, swappable color system
- Custom aquamarine/blue brand gradient used consistently across UI elements
- **Light & dark mode** with a custom animated toggle switch
- Layouts built with **Flexbox** and **CSS Grid**
- Modern typography using:
  - **Lobster**
  - **Inter**
  - **Poppins**
- Font Awesome icon set integration
- Animated logo/brand intro loading screen with gradient text reveal
- Interactive **like** and **save/bookmark** buttons with icon-state swapping (outline ↔ filled) and click micro-animations
- Hover-expand sidebar navigation labels
- Story circles with gradient ring styling

### Website Sections

- Animated Loading Screen
- Sidebar Navigation (Home, Reels, Messages, Search, Notifications, Create, Dashboard, Profile)
- Stories Row
- Main Feed / Post Card
- Engagement Bar (Like, Comment, Repost, Share, Save)
- Suggestions Panel (Switch Account + Suggested Follows)
- Light/Dark Theme Toggle

> **Note:** This project is currently built for desktop viewports only and is **not yet responsive**. Icons such as **Comment**, **Repost**, **Share**, **Create**, and all sidebar navigation links are UI elements only and do not perform any functionality yet.

---

# 📚 Key Learnings

This project helped reinforce my understanding of:

- Building multi-column layouts using CSS Grid and Flexbox
- Creating reusable, theme-aware design systems with CSS Variables
- Implementing light/dark mode by cascading custom property overrides
- Structuring webpages using semantic HTML
- Debugging real-world CSS issues (selector specificity, malformed selectors, flex sizing behavior)
- Manipulating the DOM and toggling classes with vanilla JavaScript
- Typography pairing using Google Fonts
- Organizing maintainable, well-ordered CSS matching document structure
- Creating smooth hover effects, icon-state transitions, and micro-animations

---

# 🚀 Future Improvements

Planned enhancements include:

- Full responsive design for tablet and mobile viewports
- Functional comment, repost, and share interactions
- Multiple posts with a scrollable feed
- Story viewer modal on click
- Persisting theme preference with `localStorage`
- Mobile hamburger/collapsible navigation
- Search functionality
- Notification dropdown
- Scroll animations
- Improved accessibility (ARIA labels & keyboard navigation)

---

# 📁 Project Structure

```text
Confluence/
│
├── index.html
├── style.css
├── script.js
│
└── Assets/
    ├── profile-pic-1.jpg
    ├── profile-pic-2.jpg
    ├── profile-pic-3.jpg
    ├── profile-pic-4.jpg
    └── post-pic.jpg
```

---

# 🛠️ Technologies Used

- HTML5
- CSS3
- CSS Flexbox
- CSS Grid
- CSS Variables
- Vanilla JavaScript
- Google Fonts
- Font Awesome

---

# ▶️ Getting Started

### Clone the repository

```bash
git clone https://github.com/your-username/Confluence.git
```

### Navigate to the project folder

```bash
cd Confluence
```

### Open the project

Simply open **index.html** in your preferred browser.

**OR**

Run the project using the **Live Server** extension in Visual Studio Code.

---

# 👨‍💻 Author

**Abdul Rehman**
Frontend Developer passionate about creating modern, responsive, and user-friendly web interfaces while continuously improving frontend development skills.

---

## ⭐ Show Your Support

If you like this project, consider giving it a **⭐ Star** on GitHub. It helps support my work and motivates me to build more projects!

# 🍣 Sushi Layout - 爆食サプライズ (Bakushoku Surprise)

Created from the [JavaScript Mastery](https://www.youtube.com/watch?v=QRrPE9aj3wI) tutorial.


A premium, responsive landing page for a modern Japanese sushi restaurant. This project features a sleek, dark-themed aesthetic with vibrant red accents, smooth scroll animations, and a fully responsive layout.

![Sushi Layout Preview](public/sample.png)

## ✨ Features

- **Responsive Design:** Optimized for mobile, tablet, and desktop screens.
- **Scroll Animations:** Integrated with [AOS (Animate On Scroll)](https://michalsnik.github.io/aos/) for a dynamic user experience.
- **Modern Typography:** Uses the "Noto Sans JP" font for a clean, authentic Japanese feel.
- **Interactive Components:** Hover effects, filtering UI (mockup), and a newsletter subscription form.
- **Sections Included:**
  - 🍣 **Hero:** Engaging introduction with testimonial and call-to-action.
  - 🍱 **About Us:** Brand mission and story.
  - 🍱 **Popular Foods:** Catalogue of top-rated sushi and ramen.
  - 🍵 **Trending:** Highlights of trending sushi types and Japanese drinks.
  - 📩 **Subscription:** Newsletter signup section.
  - 🏮 **Footer:** Site navigation and social links.

## 🚀 Tech Stack

- **Core:** HTML5, CSS3 (Vanilla), JavaScript (ES6+)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Animations:** [AOS.js](https://michalsnik.github.io/aos/)
- **Fonts:** [Google Fonts (Noto Sans JP)](https://fonts.google.com/specimen/Noto+Sans+JP)

## 🛠️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (latest LTS version recommended)
- [npm](https://www.npmjs.com/)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/sushi-layout.git
   ```
2. Navigate to the project directory:
   ```bash
   cd sushi-layout
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Development

Run the development server:
```bash
npm run dev
```

### Build

Build the project for production:
```bash
npm run build
```

## 📂 Project Structure

```text
sushi-layout/
├── public/             # Static assets (images, icons)
├── src/
│   ├── sections/       # CSS modules for individual layout sections
│   ├── main.js         # Entry point & AOS initialization
│   └── style.css       # Global styles & CSS variables
├── index.html          # Main HTML structure
├── package.json        # Dependencies & scripts
└── vite.config.js      # Vite configuration
```

## 🎨 Design Colors

| Role | Color | Hex |
| :--- | :--- | :--- |
| Primary | Sushi Red | `#b1454a` |
| Secondary | Deep Black | `#121212` |
| Background | Creamson | `#fff0de` |
| Accent | White | `#ffffff` |

## 📜 License

This project is open-source and available under the [MIT License](LICENSE).


# React + Vite + Tailwind CSS + React Router

A modern React application built with Vite, Tailwind CSS, and React Router v6.

## 🚀 Features

- **React 18** - Latest version of React
- **Vite** - Lightning fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router v6** - Declarative routing for React
- **ESLint** - Code linting and quality checks

## 📦 Project Structure

```
src/
├── components/       # Reusable components
│   └── Navbar.jsx   # Navigation component
├── pages/           # Page components
│   ├── Home.jsx     # Home page
│   ├── About.jsx    # About page
│   └── NotFound.jsx # 404 page
├── App.jsx          # Main app component with routing
├── main.jsx         # Application entry point
└── index.css        # Global styles with Tailwind directives
```

## 🛠️ Installation

1. Install dependencies:
```bash
npm install
```

## 💻 Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173/` (or another port if 5173 is in use).

## 🏗️ Build

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Customization

### Tailwind CSS

Modify `tailwind.config.js` to customize your theme, add plugins, or extend Tailwind's default configuration.

### Adding New Pages

1. Create a new component in `src/pages/`
2. Add a route in `src/App.jsx`
3. Update navigation in `src/components/Navbar.jsx` if needed

## 📚 Tech Stack

- [React](https://react.dev/) - JavaScript library for building user interfaces
- [Vite](https://vite.dev/) - Next generation frontend tooling
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [React Router](https://reactrouter.com/) - Client-side routing

## 📄 License

MIT

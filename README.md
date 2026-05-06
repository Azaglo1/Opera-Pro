# Opera-Pro

A new and better design of the existing Opera website

## Overview

Opera Pro is a modern redesign of the Opera browser website, built with cutting-edge web technologies to deliver a fast, responsive, and visually stunning user experience.

## Tech Stack

### Core Technologies
- **React 18** - Component-based UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Next-generation frontend build tool
- **Node.js** - JavaScript runtime for development and build tooling

### Styling & Design
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS processing and transformations
- **Autoprefixer** - Automatic CSS vendor prefixing

### Development Tools
- **ESLint** - Code linting and quality checks
- **TypeScript ESLint** - TypeScript-specific linting rules
- **Vite Plugin React** - React support for Vite

### Dependencies
- **Supabase JS** - Backend and database integration
- **Lucide React** - Beautiful & consistent icons

## Project Structure

```
.
├── src/
│   ├── App.tsx          # Main application component
│   ├── main.tsx         # Application entry point
│   └── index.css        # Global styles
├── public/
│   └── index.html       # HTML template
├── package.json         # Project dependencies and scripts
├── vite.config.js       # Vite configuration
├── tsconfig.json        # TypeScript configuration
├── tailwind.config.js   # Tailwind CSS configuration
├── postcss.config.js    # PostCSS configuration
└── eslint.config.js     # ESLint configuration
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd opera-pro
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint checks
- `npm run typecheck` - Run TypeScript type checking

## Features

- 🚀 **Fast Performance** - Powered by Vite for instant HMR and optimized builds
- 🎨 **Modern Design** - Tailwind CSS for beautiful, responsive layouts
- ✨ **Type Safety** - Full TypeScript support for robust code
- 🔍 **Code Quality** - ESLint integration for consistent code style
- 📱 **Responsive** - Mobile-first design approach
- 🌐 **Browser Integration** - Seamless integration with Opera browser ecosystem

## Development

### Building for Production

```bash
npm run build
```

The built files will be output to the `dist/` directory.

### Linting

```bash
npm run lint
```

### Type Checking

```bash
npm run typecheck
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Built with [Vite](https://vitejs.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons from [Lucide](https://lucide.dev/)

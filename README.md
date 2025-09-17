# Notes Frontend Application

A modern, interactive note-taking application built with React and Vite, featuring a beautiful particle background animation and smooth UI transitions.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Available Scripts](#available-scripts)
- [API Configuration](#api-configuration)
- [Component Architecture](#component-architecture)
- [Routes](#routes)
- [Development Guidelines](#development-guidelines)
- [Building for Production](#building-for-production)
- [Troubleshooting](#troubleshooting)

## Overview

This is a single-page application (SPA) for creating, viewing, editing, and deleting personal notes. The application features a modern, responsive design with animated particle backgrounds and horizon border effects for enhanced visual appeal.

## Features

- ✨ Create new notes with title and content
- 📝 Edit existing notes
- 🗑️ Delete notes
- 📋 List all notes with preview
- 🎨 Beautiful particle animation background
- 🌅 Animated horizon border effect
- 📱 Responsive design
- ⚡ Fast performance with Vite
- 🔄 Real-time updates

## Technology Stack

### Core Technologies
- **React 18.2.0** - A JavaScript library for building user interfaces
- **Vite 4.4.5** - Next generation frontend tooling for fast development
- **React Router DOM 6.15.0** - Declarative routing for React applications
- **Axios 1.5.0** - Promise-based HTTP client for API requests

### Development Tools
- **ESLint 8.45.0** - JavaScript linting utility
- **React Plugin for Vite** - Official React plugin for Vite
- **React ESLint Plugins** - ESLint plugins for React best practices

## Project Structure

```
react-sep-10/
├── node_modules/          # Project dependencies
├── public/                # Static public assets
├── src/                   # Source code
│   ├── components/        # Reusable React components
│   │   ├── HorizonBorder.jsx      # Animated horizon border effect
│   │   ├── NoteForm.jsx           # Form for creating/editing notes
│   │   ├── NoteList.jsx           # Display list of notes
│   │   └── ParticleBackground.jsx # Animated particle background
│   ├── pages/             # Page components
│   │   ├── Home.jsx               # Home page with notes list
│   │   └── EditNote.jsx           # Edit note page
│   ├── api.js             # API configuration and endpoints
│   ├── App.css            # Main application styles
│   ├── App.jsx            # Main application component
│   ├── index.css          # Global styles
│   └── main.jsx           # Application entry point
├── .claude/               # Claude AI configuration
├── index.html             # HTML template
├── package.json           # Project metadata and dependencies
├── package-lock.json      # Locked dependency versions
├── vite.config.js         # Vite configuration
└── README.md              # This file

```

## Prerequisites

Before running this application, ensure you have the following installed:

- **Node.js** (version 16.0.0 or higher)
  - Download from: https://nodejs.org/
  - Verify installation: `node --version`

- **npm** (version 8.0.0 or higher, comes with Node.js)
  - Verify installation: `npm --version`

- **Git** (optional, for cloning the repository)
  - Download from: https://git-scm.com/
  - Verify installation: `git --version`

## Installation

### Step 1: Clone the Repository (if applicable)

If the project is in a Git repository:

```bash
git clone <repository-url>
cd react-sep-10
```

Or if you have the project files locally:

```bash
cd /home/shrinath.himane@ad.mindbowser.com/Desktop/Goals-Sep-10/react-sep-10
```

### Step 2: Install Dependencies

Install all required npm packages:

```bash
npm install
```

This command will install all dependencies listed in `package.json`, including:
- React and React DOM
- React Router for navigation
- Axios for HTTP requests
- Vite and development dependencies

### Step 3: Verify Installation

After installation, verify that `node_modules` directory has been created and contains all dependencies:

```bash
ls -la node_modules/
```

## Running the Application

### Development Mode

To start the development server with hot module replacement:

```bash
npm run dev
```

The application will start and be available at:
- Local: `http://localhost:5173`
- Network: `http://[your-ip]:5173`

The development server features:
- **Hot Module Replacement (HMR)** - See changes instantly without page refresh
- **Fast Refresh** - Preserve component state during edits
- **Error Overlay** - See build/runtime errors directly in browser

### Preview Production Build

To preview the production build locally:

```bash
npm run preview
```

This serves the production build locally for testing before deployment.

## Available Scripts

The following npm scripts are available in `package.json`:

### `npm run dev`
Starts the Vite development server with hot module replacement.
- Usage: Primary development mode
- Port: 5173 (default)
- Features: HMR, Fast Refresh, source maps

### `npm run build`
Creates an optimized production build.
- Output directory: `dist/`
- Features: Minification, tree-shaking, code splitting
- Run before deployment

### `npm run lint`
Runs ESLint to check code quality and style.
- Checks: `.js` and `.jsx` files
- Reports unused disable directives
- Maximum warnings: 0 (strict mode)

### `npm run preview`
Serves the production build locally.
- Must run `npm run build` first
- Port: 4173 (default)
- Use to test production build before deployment

## API Configuration

The application expects a backend API for note operations. The API configuration is located in `src/api.js`.

### Default API Endpoint

The application is configured to connect to:
```javascript
http://localhost:3000
```

### Required API Endpoints

The backend should provide the following endpoints:

- `GET /notes` - Fetch all notes
- `GET /notes/:id` - Fetch a single note
- `POST /notes` - Create a new note
- `PUT /notes/:id` - Update an existing note
- `DELETE /notes/:id` - Delete a note

### Configuring Different API URL

To change the API endpoint, modify `src/api.js`:

```javascript
import axios from 'axios';

const API = axios.create({
  baseURL: 'YOUR_API_URL_HERE'
});

export default API;
```

## Component Architecture

### Main Components

#### `App.jsx`
- Root component that sets up routing
- Renders ParticleBackground and HorizonBorder
- Defines route configuration

#### `ParticleBackground.jsx`
- Creates animated particle effect background
- Uses canvas for performance
- Responsive to window size

#### `HorizonBorder.jsx`
- Animated border effect
- Visual separator/decoration
- CSS animations

#### `NoteForm.jsx`
- Reusable form component
- Handles note creation and editing
- Form validation
- Submission handling

#### `NoteList.jsx`
- Displays all notes in a grid/list
- Note preview cards
- Delete functionality
- Navigation to edit page

### Page Components

#### `Home.jsx`
- Landing page
- Displays NoteForm for new notes
- Shows NoteList of existing notes

#### `EditNote.jsx`
- Edit existing note page
- Fetches note by ID from URL params
- Updates note via API
- Navigation back to home

## Routes

The application uses React Router v6 with the following routes:

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | `Home` | Main page with note list and create form |
| `/edit/:id` | `EditNote` | Edit page for specific note (id from URL) |

## Development Guidelines

### Code Style

- Use functional components with hooks
- Follow ESLint rules configured in the project
- Keep components small and focused
- Use meaningful variable and function names

### File Naming Conventions

- Components: PascalCase (e.g., `NoteForm.jsx`)
- Utilities: camelCase (e.g., `api.js`)
- Styles: Match component name (e.g., `App.css`)

### State Management

- Use React hooks for local state (`useState`, `useEffect`)
- Lift state up when needed for component communication
- Consider Context API for global state if app grows

### API Calls

- Centralize API calls in `src/api.js`
- Handle loading states
- Implement proper error handling
- Use async/await for cleaner code

## Building for Production

### Create Production Build

```bash
npm run build
```

This command:
1. Bundles the application
2. Minifies JavaScript and CSS
3. Optimizes assets
4. Generates source maps
5. Creates `dist/` directory with production files

### Build Output

The build creates the following in `dist/`:
```
dist/
├── assets/
│   ├── index-[hash].js      # Bundled JavaScript
│   └── index-[hash].css     # Bundled CSS
├── index.html                # Entry HTML file
└── vite.svg                  # Favicon (if present)
```

### Deployment Options

#### 1. Static Hosting (Netlify, Vercel, GitHub Pages)

Upload the `dist/` folder contents to your hosting provider.

#### 2. Traditional Web Server (Apache, Nginx)

Copy `dist/` contents to your web server's public directory:

```bash
# Example for Apache
cp -r dist/* /var/www/html/

# Example for Nginx
cp -r dist/* /usr/share/nginx/html/
```

#### 3. Docker Deployment

Create a `Dockerfile`:
```dockerfile
FROM nginx:alpine
COPY dist/ /usr/share/nginx/html/
EXPOSE 80
```

Build and run:
```bash
docker build -t notes-app .
docker run -p 80:80 notes-app
```

## Troubleshooting

### Common Issues and Solutions

#### 1. Port Already in Use

**Error:** `Port 5173 is already in use`

**Solution:**
```bash
# Kill process using port 5173
lsof -ti:5173 | xargs kill -9

# Or use a different port
npm run dev -- --port 3001
```

#### 2. Module Not Found Errors

**Error:** `Cannot find module 'react'`

**Solution:**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### 3. API Connection Failed

**Error:** `Network Error` or `ERR_CONNECTION_REFUSED`

**Solution:**
- Verify backend server is running
- Check API URL in `src/api.js`
- Ensure CORS is configured on backend
- Check firewall settings

#### 4. Build Failures

**Error:** Build fails with syntax errors

**Solution:**
```bash
# Check for linting errors
npm run lint

# Clear Vite cache
rm -rf node_modules/.vite
npm run build
```

#### 5. Blank Page After Build

**Error:** Production build shows blank page

**Solution:**
- Check browser console for errors
- Verify base path in `vite.config.js`
- Ensure all routes are relative
- Check that assets are loading correctly

### Getting Help

If you encounter issues not covered here:

1. Check the browser console for errors
2. Review Vite documentation: https://vitejs.dev/
3. Check React documentation: https://react.dev/
4. Review React Router documentation: https://reactrouter.com/

### Performance Optimization Tips

1. **Lazy Loading Routes**
   ```javascript
   const EditNote = lazy(() => import('./pages/EditNote'));
   ```

2. **Optimize Images**
   - Use appropriate formats (WebP, AVIF)
   - Implement lazy loading
   - Use responsive images

3. **Bundle Analysis**
   ```bash
   npm run build -- --analyze
   ```

4. **Enable Compression**
   Configure your web server to use gzip/brotli compression

## Environment Variables

Create a `.env` file in the root directory for environment-specific configuration:

```bash
# API Configuration
VITE_API_URL=http://localhost:3000

# App Configuration
VITE_APP_TITLE="My Notes App"
VITE_APP_VERSION=1.0.0
```

Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

## Contributing

### Development Workflow

1. Create a feature branch
2. Make your changes
3. Run linter: `npm run lint`
4. Test your changes: `npm run dev`
5. Build for production: `npm run build`
6. Create pull request

### Code Review Checklist

- [ ] Code follows project style guidelines
- [ ] No console.log statements in production code
- [ ] Proper error handling implemented
- [ ] Components are properly documented
- [ ] Changes are tested locally
- [ ] Build succeeds without warnings

## License

[Specify your license here]

## Contact

[Add contact information or links to issue tracker]

---

**Last Updated:** September 2024
**Version:** 0.0.0
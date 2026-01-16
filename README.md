# 🏜️ Dune Imperium Leader Randomizer

A beautiful, modern web app to randomly select leaders for your Dune Imperium board game sessions.

## Features

- **Leader Selection**: Choose from a comprehensive list of Dune Imperium leaders
- **Flexible Selection**: Select or deselect individual leaders to customize your pool
- **Player Configuration**: Support for 2, 3, 4, or 6 players
- **Random Selection**: Automatically selects (number of players + 1) leaders
- **Modern UI**: Beautiful, responsive design with smooth animations
- **Dark/Light Mode**: Automatically adapts to your system preferences

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd duneImperiumLeaderRandomizer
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

## Building for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

## Deploying to Vercel

This project is ready to deploy on Vercel with zero configuration!

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

### Option 2: Deploy via Vercel Dashboard

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Go to [Vercel](https://vercel.com)
3. Click "New Project"
4. Import your repository
5. Vercel will automatically detect the settings and deploy!

### Option 3: Deploy with Git Integration

1. Push to your GitHub repository
2. Import the project in Vercel
3. Every push to your main branch will automatically deploy

## How to Use

1. **Select Leaders**: Click on leader cards to select or deselect them from the pool
   - Green/highlighted cards are selected
   - Grayed out cards are deselected
   - Use "Select All" or "Deselect All" for quick management

2. **Choose Player Count**: Select 2, 3, 4, or 6 players

3. **Summon Leaders**: Click the "Summon the Leaders" button to randomly select leaders
   - The app will select (number of players + 1) leaders
   - Results appear with a smooth animation

4. **Reset**: Click the "Reset" button to start over with default settings

## Customization

### Adding or Modifying Leaders

Edit the `allLeaders` array in `src/App.jsx`:

```javascript
const allLeaders = [
  'Paul Atreides',
  'Duke Leto Atreides',
  // Add your custom leaders here
];
```

### Styling

- Main app styles: `src/App.css`
- Global styles: `src/index.css`
- Color scheme uses Dune-inspired golden/bronze tones

## Tech Stack

- **React** - UI framework
- **Vite** - Build tool and dev server
- **CSS3** - Styling with modern features
- **Vercel** - Deployment platform

## Project Structure

```
duneImperiumLeaderRandomizer/
├── public/           # Static assets
├── src/
│   ├── App.jsx      # Main application component
│   ├── App.css      # App-specific styles
│   ├── index.css    # Global styles
│   └── main.jsx     # Application entry point
├── index.html       # HTML template
├── vercel.json      # Vercel configuration
├── vite.config.js   # Vite configuration
└── package.json     # Dependencies and scripts
```

## License

MIT

## Acknowledgments

- Inspired by the board game Dune Imperium by Dire Wolf Digital
- Desert/golden color scheme inspired by the Dune universe

---

Enjoy your Dune Imperium games! May the spice flow! 🏜️✨

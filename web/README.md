# StrikeOps - MSF Team Builder

> **Mission Control for Your Strike Force**

A tactical web app for Marvel Strike Force players to manage rosters, build optimized teams, and track meta notes—all offline-first with no accounts required.

## Features

- **Roster Management**: Import your roster via CSV and view all characters with key stats
- **Team Builder**: Get greedy team recommendations for War, Crucible, and Raids
- **Meta Notes**: Save and search strategic notes about team compositions and counters
- **Offline-First**: Works completely offline after initial load
- **No Backend**: 100% client-side with IndexedDB storage

## Tech Stack

- ⚡ Vite + React 19 + TypeScript
- 🎨 Tailwind CSS v4 with custom theme
- 🔄 React Router for navigation
- 💾 LocalForage for IndexedDB storage
- 📊 PapaParse for CSV import
- 🧪 TypeScript for type safety

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/strikeops.git
   cd strikeops/web
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

## Usage

### Importing Your Roster

1. Export your roster from MSF.gg or use the sample CSV format:
   ```
   Name,Owned,Power,GearTier,Level,Stars,RedStars,Speed,ISO
   Spider-Man (Stark Enhanced),TRUE,250000,16,95,7,5,140,Striker
   ```

2. Go to the **Roster** page and upload your CSV file

### Building Teams

1. Navigate to the **Teams** page
2. Select a game mode (War, Crucible, or Raids)
3. The app will automatically suggest the best team based on your roster

### Adding Meta Notes

1. Go to the **Meta** page
2. Fill in the note details (title, content, URL, tags)
3. Click "Save Note" to store it locally

## Data Format

The app expects CSV files with these columns (only `Name` is required):

| Column    | Type           | Description                      |
|-----------|----------------|----------------------------------|
| Name      | string         | Character name (required)        |
| Owned     | boolean/string | Whether you own this character   |
| Power     | number/string  | Total power                      |
| GearTier  | number/string  | Current gear tier (e.g., 16)     |
| Level     | number/string  | Character level (1-100)          |
| Stars     | number/string  | Yellow stars (1-7)               |
| RedStars  | number/string  | Red stars (0-7)                  |
| Speed     | number/string  | Base speed                       |
| ISO       | string         | ISO class (Striker, Raider, etc.)|

## Building for Production

```bash
npm run build
```

This will create a `dist` folder with optimized production assets.

## License

MIT

---

*Not affiliated with Marvel or Scopely. All game content and materials are trademarks and copyrights of their respective owners.*
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

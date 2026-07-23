<div align="center">
  <img src="./public/logo.svg" alt="PokeMemory Logo" width="280" />
  <h1>PokeMemory</h1>
  <p>A fast-paced Pokémon memory card game built with React 19 and Vite, powered by PokéAPI.</p>

  <p>
    <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" /></a>
    <a href="https://vite.dev/"><img src="https://img.shields.io/badge/Vite-6.0-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" /></a>
    <a href="https://pokeapi.co/"><img src="https://img.shields.io/badge/PokéAPI-v2-FFCB05?style=for-the-badge&logo=pokemon&logoColor=3B4CCA" alt="PokéAPI" /></a>
    <a href="https://eslint.org/"><img src="https://img.shields.io/badge/ESLint-10.0-4B32C3?style=for-the-badge&logo=eslint&logoColor=white" alt="ESLint" /></a>
  </p>
</div>

---

## Features

- **Dynamic Pokémon Retrieval**: Automatically fetches random Gen-1 Pokémon from the official PokéAPI for every game session.
- **Interactive Card Shuffling**: Card positions are randomly shuffled after every click to test your memory skills.
- **Score Tracking**: Tracks your current selection streak alongside your session best score.
- **Victory & Game Over Modals**: Distinct modal dialogs when you duplicate a pick or clear all cards successfully.
- **Modern Build Setup**: Built with React 19 and Vite 6 for lightning-fast HMR and build performance.

## How to Play

1. Click on any Pokémon card to gain 1 point.
2. After each pick, the cards will reshuffle into new positions.
3. Remember which Pokémon you have already selected and pick a new one.
4. Select all 12 Pokémon without clicking any duplicate to win!

> [!TIP]
> Focus on the Pokémon names and artwork rather than card positions, as the grid reshuffles on every pick!

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- `npm` or `pnpm` package manager

### Installation & Run

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd memory-game-77dc4b95
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   ```

3. **Start development server:**
   ```bash
   pnpm dev
   ```

4. **Open in Browser:**  
   Navigate to `http://localhost:5173` to play.

> [!NOTE]
> PokéAPI requests are made over HTTPS at runtime. Ensure you have internet access while playing.

## Project Structure

```text
├── public/
│   ├── favicon.svg      # Browser favicon
│   └── logo.svg         # Game title logo
├── src/
│   ├── components/      # React UI components
│   │   ├── Card.jsx       # Individual Pokémon card
│   │   ├── CardGrid.jsx   # Responsive grid layout
│   │   ├── Modal.jsx      # Game over modal overlay
│   │   ├── ScoreBoard.jsx # Score & best score display
│   │   └── WinModal.jsx   # Game victory overlay
│   ├── api.js           # PokéAPI data fetching logic
│   ├── App.jsx          # Game logic & main state
│   ├── App.css          # CSS styles & animations
│   └── main.jsx         # React application entrypoint
├── index.html           # HTML template
├── package.json         # Project manifests and scripts
└── vite.config.js       # Vite configuration
```

## Tech Stack

- **Frontend**: [React 19](https://react.dev/)
- **Build Tool**: [Vite 6](https://vite.dev/)
- **Data Source**: [PokéAPI](https://pokeapi.co/)
- **Styles**: Vanilla CSS
- **Linter**: ESLint 10

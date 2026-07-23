import { useState, useEffect } from "react";
import { fetchPokemonCards } from "./api";
import CardGrid from "./components/CardGrid";
import ScoreBoard from "./components/ScoreBoard";
import Modal from "./components/Modal";
import WinModal from "./components/WinModal";
import "./App.css";
import Logo from "../public/logo.svg";

export default function App() {
  const [cards, setCards] = useState([]);
  const [clickedIds, setClickedIds] = useState(new Set());
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [lostPokemon, setLostPokemon] = useState(null);
  const [won, setWon] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPokemonCards(12).then((data) => {
      setCards(data);
      setLoading(false);
    });
  }, []);

  function handleCardClick(id) {
    if (clickedIds.has(id)) {
      const pokemon = cards.find((c) => c.id === id);
      const currentScore = score;
      setLostPokemon({ ...pokemon, score: currentScore });
      setScore(0);
      setClickedIds(new Set());
      setCards((prev) => shuffleCards(prev));
      return;
    }

    const newClicked = new Set(clickedIds);
    newClicked.add(id);
    setClickedIds(newClicked);

    const newScore = score + 1;
    setScore(newScore);
    setCards((prev) => shuffleCards(prev));

    if (newScore > bestScore) setBestScore(newScore);
    if (newScore === cards.length) setWon(true);
  }

  function resetGame() {
    setScore(0);
    setClickedIds(new Set());
    setLostPokemon(null);
    setWon(false);
    fetchPokemonCards(12).then(setCards);
  }

  if (loading) return <h1 className="header">Loading Pokemon...</h1>;

  return (
    <div>
      <img src="/logo.svg" alt="PokeMemory" className="logo" />
      <p className="subheader">Click each Pokemon once. Don't repeat!</p>
      <ScoreBoard score={score} bestScore={bestScore} />
      <CardGrid cards={cards} onCardClick={handleCardClick} />

      {won && <WinModal score={score} bestScore={bestScore} onPlayAgain={resetGame} />}
      {lostPokemon && (
        <Modal pokemon={lostPokemon} onPlayAgain={resetGame} />
      )}
    </div>
  );
}

function shuffleCards(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

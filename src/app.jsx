import React from "react";
import useDeck from "./hooks/useDeck";
import CardDisplay from "./components/CardDisplay";
import DrawButton from "./components/DrawButton";
import ShuffleButton from "./components/ShuffleButton";
import "./index.css";

export default function App() {
  const { card, remaining, loading, drawCard, shuffle, isShuffling } = useDeck();

  if (loading) return <p>Loading deck...</p>;

  return (
    <div className="app-container">
      <h1>🎴 Deck of Cards</h1>
      <DrawButton onDraw={drawCard} />
      <ShuffleButton onShuffle={shuffle} disabled={isShuffling} />
      <CardDisplay card={card} />
      <p>Cards remaining: {remaining}</p>
    </div>
  );
}

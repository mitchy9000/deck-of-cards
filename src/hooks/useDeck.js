
import { useState, useEffect } from "react";
import { createDeck, drawFromDeck, shuffleDeck } from "../api/deckApi";

export default function useDeck() {
  const [deckId, setDeckId] = useState(null);
  const [card, setCard] = useState(null);
  const [remaining, setRemaining] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isShuffling, setIsShuffling] = useState(false);

  // Initialize deck on mount
  useEffect(() => {
    async function initDeck() {
      const data = await createDeck();
      setDeckId(data.deck_id);
      setRemaining(data.remaining);
      setLoading(false);
    }
    initDeck();
  }, []);

  // Draw a card
  async function drawCard() {
    if (!deckId) return;
    if (remaining === 0) {
      alert("Error: no cards remaining!");
      return;
    }
    const data = await drawFromDeck(deckId);
    setCard(data.cards[0]);
    setRemaining(data.remaining);
  }

  // Shuffle the deck
  async function shuffle() {
    if (!deckId) return;
    setIsShuffling(true);

    const data = await shuffleDeck(deckId);
    console.log("Shuffle response:", data);

    setCard(null);           // clear screen
    setRemaining(data.remaining || 52); // reset deck count
    setIsShuffling(false);
  }

  return { card, remaining, loading, drawCard, shuffle, isShuffling };
}

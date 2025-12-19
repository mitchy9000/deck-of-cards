
const BASE_URL = "https://deckofcardsapi.com/api/deck";

export async function createDeck() {
  const res = await fetch(`${BASE_URL}/new/shuffle/?deck_count=1`);
  return res.json();
}

export async function drawFromDeck(deckId) {
  const res = await fetch(`${BASE_URL}/${deckId}/draw/?count=1`);
  return res.json();
}

export async function shuffleDeck(deckId) {
  const res = await fetch(`${BASE_URL}/${deckId}/shuffle/`);
  return res.json(); // returns { success: true, deck_id, remaining: 52 }
}

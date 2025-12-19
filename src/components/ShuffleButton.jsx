import React from "react";

export default function ShuffleButton({ onShuffle, disabled }) {
  return (
    <button onClick={onShuffle} disabled={disabled}>
      {disabled ? "Shuffling..." : "Shuffle Deck"}
    </button>
  );
}

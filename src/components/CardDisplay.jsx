import React from "react";

export default function CardDisplay({ card }) {
  if (!card) return null;

  return (
    <div className="card">
      <img src={card.image} alt={`${card.value} of ${card.suit}`} />
      <p>
        {card.value} of {card.suit}
      </p>
    </div>
  );
}

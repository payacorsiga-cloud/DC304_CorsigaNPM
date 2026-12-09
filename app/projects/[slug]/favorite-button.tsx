"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [favorited, setFavorited] = useState(false);

  return (
    <button
      type="button"
      className="mt-4 rounded border px-3 py-1"
      onClick={() => setFavorited(!favorited)}
    >
      {favorited ? "Favorited" : "Add to favorites"}
    </button>
  );
}

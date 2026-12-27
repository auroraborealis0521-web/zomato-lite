"use client";

import { useEffect, useState } from "react";
import type { Restaurant } from "./types";

// Both screens ask the backend for the restaurant in the same way.
export function useRestaurant(id: string) {
  const [data, setData] = useState<Restaurant | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/restaurants/${id}`, { cache: "no-store" })
      .then(async (res) => {
        const body = await res.json();
        if (res.ok) setData(body);
        else setError(body.error);
      })
      .catch(() => setError("Could not load the page. Please refresh."));
  }, [id]);

  return { data, error };
}

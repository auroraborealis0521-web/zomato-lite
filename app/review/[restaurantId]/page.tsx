"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { useRestaurant } from "@/lib/useRestaurant";

export default function ReviewPage() {
  const { restaurantId } = useParams<{ restaurantId: string }>();
  const router = useRouter();
  const { data, error: loadError } = useRestaurant(restaurantId);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ restaurantId: Number(restaurantId), rating, comment }),
      });
      if (res.ok) return router.push(`/restaurant/${restaurantId}`);
      const body = await res.json();
      setError(body.error);
    } catch {
      setError("Could not send your review. Please try again.");
    }
    setSending(false);
  }

  if (loadError) return <p role="alert">{loadError}</p>;
  if (!data) return <p className="text-muted">Loading…</p>;

  return (
    <form onSubmit={submit}>
      <h1 className="text-2xl font-semibold">{data.name}</h1>
      <p className="text-sm text-muted">Write a review</p>

      <fieldset className="mt-10">
        <legend className="mb-2">Your rating</legend>
        <div className="flex">
          {[1, 2, 3, 4, 5].map((star) => (
            <label key={star} className="cursor-pointer rounded px-1 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent">
              <input
                type="radio" name="rating" value={star} className="sr-only"
                checked={rating === star} onChange={() => setRating(star)}
              />
              <span aria-hidden className={`text-5xl ${star <= rating ? "text-accent" : "text-line"}`}>★</span>
              <span className="sr-only">{star} {star === 1 ? "star" : "stars"}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label htmlFor="comment" className="mt-8 mb-2 block">Your comment</label>
      <textarea
        id="comment" rows={4} value={comment} onChange={(e) => setComment(e.target.value)}
        className="w-full rounded-md border border-line bg-white p-3"
      />

      {error && <p role="alert" className="mt-3 text-accent">{error}</p>}

      <button
        type="submit" disabled={!rating || !comment.trim() || sending}
        className="mt-6 rounded-md bg-ink px-5 py-3 text-paper disabled:cursor-not-allowed disabled:opacity-40"
      >
        {sending ? "Submitting…" : "Submit"}
      </button>
    </form>
  );
}

"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import type { Review } from "@/lib/types";
import { useRestaurant } from "@/lib/useRestaurant";

function ReviewText({ review }: { review: Review }) {
  return (
    <>
      <p className="text-accent" aria-label={`${review.rating} out of 5 stars`}>
        {"★".repeat(review.rating)}
        <span className="text-line">{"★".repeat(5 - review.rating)}</span>
      </p>
      <p className="mt-1 break-words">{review.comment}</p>
      <p className="mt-1 text-sm text-muted">
        {new Date(review.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
      </p>
    </>
  );
}

export default function RestaurantPage() {
  const { id } = useParams<{ id: string }>();
  const { data, error } = useRestaurant(id);

  if (error) return <p role="alert">{error}</p>;
  if (!data) return <p className="text-muted">Loading…</p>;

  return (
    <>
      <h1 className="text-2xl font-semibold">{data.name}</h1>
      <p className="text-sm text-muted">{data.cuisine}, {data.area}</p>

      {data.latestReview ? (
        <>
          <p className="mt-10 flex items-baseline gap-4">
            <span className="text-8xl font-semibold tracking-tight">{data.averageRating}</span>
            <span className="text-sm text-muted">
              out of 5<br />
              {data.totalReviews} {data.totalReviews === 1 ? "review" : "reviews"}
            </span>
          </p>

          <section className="mt-10 rounded-md border-l-4 border-accent bg-white p-5">
            <h2 className="mb-2 text-sm font-semibold">Latest review</h2>
            <ReviewText review={data.latestReview} />
          </section>

          {data.reviews.length > 0 && (
            <ul className="mt-6 divide-y divide-line">
              {data.reviews.map((review) => (
                <li key={review.id} className="py-5">
                  <ReviewText review={review} />
                </li>
              ))}
            </ul>
          )}
        </>
      ) : (
        <p className="mt-10">No reviews yet. Be the first to tell people how it was.</p>
      )}

      <Link href={`/review/${id}`} className="mt-8 inline-block rounded-md bg-ink px-5 py-3 text-paper">
        Write a review
      </Link>
    </>
  );
}

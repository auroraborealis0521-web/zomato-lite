import { db, isValidId } from "@/lib/db";

const reject = (error: string) => Response.json({ error }, { status: 400 });

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const { restaurantId, rating, comment } = body ?? {};

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return reject("Rating must be a whole number from 1 to 5.");
  }
  if (typeof comment !== "string" || comment.trim() === "") {
    return reject("Comment cannot be empty.");
  }

  const sql = db();
  const found = isValidId(restaurantId)
    ? await sql`SELECT 1 FROM restaurants WHERE id = ${restaurantId}`
    : [];
  if (found.length === 0) return reject("That restaurant does not exist.");

  const [row] = await sql`
    INSERT INTO reviews (restaurant_id, rating, comment)
    VALUES (${restaurantId}, ${rating}, ${comment.trim()})
    RETURNING id`;

  return Response.json({ success: true, reviewId: row.id }, { status: 201 });
}

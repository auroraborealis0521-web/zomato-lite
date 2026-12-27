import { redirect } from "next/navigation";

// There is only one restaurant, so the front door leads straight to it.
export default function Home() {
  redirect("/restaurant/1");
}

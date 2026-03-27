// app/blog/page.tsx
import { redirect } from "next/navigation";

export default function BlogRedirect() {
  redirect("/blogs");
}

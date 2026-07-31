import { redirect } from "next/navigation";

/**
 * /home agora redireciona para /feed (Feed-First architecture).
 * O redirect é server-side para zero flash de conteúdo.
 */
export default function HomePage() {
  redirect("/feed");
}

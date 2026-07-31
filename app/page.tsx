import { redirect } from "next/navigation";

/**
 * Entrada feed-first do MVP. O redirecionamento acontece no servidor,
 * antes de qualquer interface pública ser renderizada.
 */
export default function RootPage() {
  redirect("/feed");
}

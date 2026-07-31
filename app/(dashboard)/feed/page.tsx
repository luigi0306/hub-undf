import type { Metadata } from "next";
import { PostFeed } from "@/components/feed/PostFeed";

export const metadata: Metadata = {
  title: "Feed · Hub UnDF",
  description:
    "Acompanhe iniciativas estudantis, comunicados oficiais, eventos e grupos de estudo da UnDF.",
};

export default function FeedPage() {
  return <PostFeed />;
}

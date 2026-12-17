import type { Metadata } from "next";
import { crmContentStrict } from "@/lib/crm-content";
import BlogListClient from "./BlogListClient";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Studio stories, tips, and behind-the-scenes from Podversal Studio  Greater Noida's professional podcast and video production studio.",
};

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string | null;
  category: string;
  tags: string[];
  publishedAt: string | null;
  author: { name: string };
}

async function getPosts(): Promise<BlogPost[]> {
  return (await crmContentStrict<BlogPost[]>("blogs", { revalidate: 3600 })) ?? [];
}

export default async function BlogPage() {
  const posts = await getPosts();
  return <BlogListClient initialPosts={posts} />;
}

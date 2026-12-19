import { listPosts } from "#lib/posts.js";
import { dev } from "$app/env";

export async function load() {
  // Drafts are visible while developing so you can read them in place.
  return { posts: await listPosts(dev) };
}

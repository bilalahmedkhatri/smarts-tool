import type { PostRow } from './types';
import { mediaUrl } from './urls';

export function postView(post: PostRow) {
  const src = post.cover?.media_type.startsWith('image/') && post.cover.media_type !== 'image/svg+xml' ? mediaUrl(post.cover.public_url) : undefined;
  return {
    title: post.title, excerpt: post.excerpt, slug: post.slug,
    category: post.category_name || 'Guides',
    publishDate: new Date(post.published_at).toISOString(),
    modifiedDate: new Date(post.updated_at).toISOString(),
    avatar: mediaUrl(post.author_avatar_url),
    visual: src ? { src, alt: post.cover?.alt_text || post.title } : undefined,
  };
}

export const POSTS_PER_PAGE = 12;
export const blogPagePath = (page: number) => page === 1 ? "/blog" : `/blog/page/${page}`;
export function paginatePosts<T>(posts: T[], page: number) {
  const totalPages = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));
  if (!Number.isInteger(page) || page < 1 || page > totalPages) return undefined;
  return { posts: posts.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE), totalPages, currentPage: page };
}

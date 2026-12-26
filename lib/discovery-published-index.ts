import 'server-only';
import { BlogUnavailableError } from '@/lib/blog/database';
import { publishedIndex } from '@/lib/blog/queries';

/** Discovery must still expose static routes during known database outages. */
export async function discoveryPublishedIndex() {
  try { return await publishedIndex(); }
  catch (error) {
    if (!(error instanceof BlogUnavailableError)) throw error;
    console.warn('Discovery: blog index temporarily unavailable', error.code);
    return [];
  }
}

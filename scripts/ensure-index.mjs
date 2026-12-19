// Runs before `next build`: creates the Pinecone index when it is missing, using the
// same code as `npm run keys`. It never changes or deletes an existing index, never
// prints the key, and never fails the build.
import { ensureIndex } from './setup-lib.mjs';

const apiKey = process.env.PINECONE_API_KEY?.trim();
const name = process.env.PINECONE_INDEX?.trim() || 'mba-copilot';

if (!apiKey) {
  console.log('[index] PINECONE_API_KEY is not set: skipped.');
} else {
  try {
    const result = await ensureIndex(apiKey, name);
    console.log(result.ok ? `[index] "${name}" is ready${result.created ? ' (just created)' : ''}.` : `[index] ${result.problem}`);
  } catch (error) {
    console.log(`[index] Could not reach Pinecone: ${error?.name ?? 'error'}.`);
  }
}

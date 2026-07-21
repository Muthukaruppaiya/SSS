/**
 * Resolves files from Vite's public directory in local development and when
 * the app is hosted below the GitHub Pages repository path.
 */
export function publicAsset(path) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
}

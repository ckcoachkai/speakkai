import { mkdirSync, readFileSync, existsSync, realpathSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

// Pages distinguishes case. Keep one set of models at the existing URL.
// Only the HTML shell needs a second spelling. Workers resolve beside main.js.
export function geoAlias(html) {
  if (!html.includes('href="https://speakkai.com/geo/"') ||
      !html.includes('src="./main.js') || !html.includes('href="./studio.css')) {
    throw new Error('The Speaker Lens entry point is incomplete')
  }
  return html.replaceAll('href="./', 'href="../GEO/').replaceAll('src="./', 'src="../GEO/')
}

export function deliverGeo(root = 'dist') {
  const source = path.resolve(root, 'GEO/index.html')
  const alias = path.resolve(root, 'geo/index.html')
  const shell = geoAlias(readFileSync(source, 'utf8'))
  // A case-insensitive checkout already serves the page at both spellings.
  if (existsSync(alias) && realpathSync.native(alias) === realpathSync.native(source)) return
  mkdirSync(path.dirname(alias), { recursive: true })
  writeFileSync(alias, shell)
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  deliverGeo()
  console.log('Speaker Lens ready at /geo/ and /GEO/.')
}

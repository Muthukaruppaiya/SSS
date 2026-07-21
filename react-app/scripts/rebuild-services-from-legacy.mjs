/**
 * Rebuild React service pages from _legacy/*.html main content
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '../..')
const legacy = path.join(root, '_legacy')
const outDir = path.resolve(__dirname, '../src/pages/services')

const MAP = [
  { file: 'pharmacy.html', name: 'PharmacyPage', dest: 'PharmacyPage.jsx' },
  { file: 'canteen.html', name: 'CanteenPage', dest: 'CanteenPage.jsx' },
  { file: 'opticare.html', name: 'OpticarePage', dest: 'OpticarePage.jsx' },
  { file: 'dialysis.html', name: 'DialysisPage', dest: 'DialysisPage.jsx' },
  { file: 'radiology.html', name: 'RadiologyPage', dest: 'RadiologyPage.jsx' },
  { file: 'bloodbank.html', name: 'BloodBankPage', dest: 'BloodBankPage.jsx' },
  { file: 'medicalcentre.html', name: 'MedicalCentrePage', dest: 'MedicalCentrePage.jsx' },
  { file: 'diagnosticcentre.html', name: 'DiagnosticCentrePage', dest: 'DiagnosticCentrePage.jsx' },
  { file: 'crematorium.html', name: 'CrematoriumPage', dest: 'CrematoriumPage.jsx' },
  { file: 'petrolbunk.html', name: 'PetrolBunkPage', dest: 'PetrolBunkPage.jsx' },
  { file: 'projectdivision.html', name: 'ProjectDivisionPage', dest: 'ProjectDivisionPage.jsx' },
  { file: 'ssscdpschool.html', name: 'CdpSchoolPage', dest: 'CdpSchoolPage.jsx' },
]

const REPLACEMENTS = [
  [/href="index\.html"/g, 'href="/"'],
  [/href="about\.html"/g, 'href="/about"'],
  [/href="career\.html"/g, 'href="/career"'],
  [/href="contact\.html"/g, 'href="/contact"'],
  [/href="pharmacy\.html"/g, 'href="/services/pharmacy"'],
  [/href="canteen\.html"/g, 'href="/services/canteen"'],
  [/href="opticare\.html"/g, 'href="/services/opticare"'],
  [/href="dialysis\.html"/g, 'href="/services/dialysis"'],
  [/href="radiology\.html"/g, 'href="/services/radiology"'],
  [/href="bloodbank\.html"/g, 'href="/services/blood-bank"'],
  [/href="medicalcentre\.html"/g, 'href="/services/medical-centre"'],
  [/href="diagnosticcentre\.html"/g, 'href="/services/diagnostic-centre"'],
  [/href="crematorium\.html"/g, 'href="/services/crematorium"'],
  [/href="petrolbunk\.html"/g, 'href="/services/petrol-bunk"'],
  [/href="projectdivision\.html"/g, 'href="/services/project-division"'],
  [/href="ssscdpschool\.html"/g, 'href="/services/cdp-school"'],
  [/href="index\.html#([^"]+)"/g, 'href="/#$1"'],
  [/src="images\//g, 'src="/images/'],
  [/url\('images\//g, "url('/images/"],
  [/url\("images\//g, 'url("/images/'],
  [/href="download\//g, 'href="/download/'],
]

function extractMain(html) {
  const m = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)
  if (!m) throw new Error('No <main> found')
  let content = m[1].trim()
  content = content.replace(/<script[\s\S]*?<\/script>/gi, '')
  for (const [re, rep] of REPLACEMENTS) content = content.replace(re, rep)
  return content
}

fs.mkdirSync(outDir, { recursive: true })

for (const p of MAP) {
  const raw = fs.readFileSync(path.join(legacy, p.file), 'utf8')
  const html = extractMain(raw)
  const escaped = html.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${')
  const component = `import HtmlContent from '../../components/shared/HtmlContent'

const HTML = \`${escaped}\`

export default function ${p.name}() {
  return <HtmlContent html={HTML} />
}
`
  fs.writeFileSync(path.join(outDir, p.dest), component)
  console.log('OK', p.dest, `(${html.length} chars)`)
}

console.log('Done — rebuilt', MAP.length, 'service pages from _legacy HTML')

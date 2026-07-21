/**
 * One-time helper: extract <main> from legacy HTML and emit React page shells
 * that render cleaned HTML via a ContentHtml component.
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const legacy = path.resolve(__dirname, '../../_legacy')
const outDir = path.resolve(__dirname, '../src/pages')
const servicesOut = path.resolve(outDir, 'services')

const LINK_MAP = [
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

function cleanMain(html) {
  let m = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)
  if (!m) throw new Error('No main found')
  let content = m[1].trim()
  for (const [re, rep] of LINK_MAP) content = content.replace(re, rep)
  // strip scripts
  content = content.replace(/<script[\s\S]*?<\/script>/gi, '')
  return content
}

const pages = [
  { file: 'about.html', name: 'AboutPage', dest: 'AboutPage.jsx' },
  { file: 'contact.html', name: 'ContactPage', dest: 'ContactPage.jsx' },
  { file: 'career.html', name: 'CareerPage', dest: 'CareerPage.jsx' },
  { file: 'pharmacy.html', name: 'PharmacyPage', dest: 'services/PharmacyPage.jsx' },
  { file: 'canteen.html', name: 'CanteenPage', dest: 'services/CanteenPage.jsx' },
  { file: 'opticare.html', name: 'OpticarePage', dest: 'services/OpticarePage.jsx' },
  { file: 'dialysis.html', name: 'DialysisPage', dest: 'services/DialysisPage.jsx' },
  { file: 'radiology.html', name: 'RadiologyPage', dest: 'services/RadiologyPage.jsx' },
  { file: 'bloodbank.html', name: 'BloodBankPage', dest: 'services/BloodBankPage.jsx' },
  { file: 'medicalcentre.html', name: 'MedicalCentrePage', dest: 'services/MedicalCentrePage.jsx' },
  { file: 'diagnosticcentre.html', name: 'DiagnosticCentrePage', dest: 'services/DiagnosticCentrePage.jsx' },
  { file: 'crematorium.html', name: 'CrematoriumPage', dest: 'services/CrematoriumPage.jsx' },
  { file: 'petrolbunk.html', name: 'PetrolBunkPage', dest: 'services/PetrolBunkPage.jsx' },
  { file: 'projectdivision.html', name: 'ProjectDivisionPage', dest: 'services/ProjectDivisionPage.jsx' },
  { file: 'ssscdpschool.html', name: 'CdpSchoolPage', dest: 'services/CdpSchoolPage.jsx' },
]

fs.mkdirSync(servicesOut, { recursive: true })

for (const p of pages) {
  const raw = fs.readFileSync(path.join(legacy, p.file), 'utf8')
  const html = cleanMain(raw)
  const escaped = html.replace(/`/g, '\\`').replace(/\$\{/g, '\\${')
  const component = `import HtmlContent from '../../components/shared/HtmlContent'

const HTML = \`${escaped}\`

export default function ${p.name}() {
  return <HtmlContent html={HTML} />
}
`.replace(
    "import HtmlContent from '../../components/shared/HtmlContent'",
    p.dest.startsWith('services/')
      ? "import HtmlContent from '../../components/shared/HtmlContent'"
      : "import HtmlContent from '../components/shared/HtmlContent'",
  )

  fs.writeFileSync(path.join(outDir, p.dest), component)
  console.log('Wrote', p.dest)
}

console.log('Done')

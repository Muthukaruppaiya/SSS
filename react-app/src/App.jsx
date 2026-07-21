import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import CareerPage from './pages/CareerPage'
import ServicesPage from './pages/ServicesPage'
import PharmacyPage from './pages/services/PharmacyPage'
import CanteenPage from './pages/services/CanteenPage'
import OpticarePage from './pages/services/OpticarePage'
import DialysisPage from './pages/services/DialysisPage'
import RadiologyPage from './pages/services/RadiologyPage'
import BloodBankPage from './pages/services/BloodBankPage'
import MedicalCentrePage from './pages/services/MedicalCentrePage'
import DiagnosticCentrePage from './pages/services/DiagnosticCentrePage'
import CrematoriumPage from './pages/services/CrematoriumPage'
import PetrolBunkPage from './pages/services/PetrolBunkPage'
import ProjectDivisionPage from './pages/services/ProjectDivisionPage'
import CdpSchoolPage from './pages/services/CdpSchoolPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="career" element={<CareerPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="services/pharmacy" element={<PharmacyPage />} />
          <Route path="services/canteen" element={<CanteenPage />} />
          <Route path="services/opticare" element={<OpticarePage />} />
          <Route path="services/dialysis" element={<DialysisPage />} />
          <Route path="services/radiology" element={<RadiologyPage />} />
          <Route path="services/blood-bank" element={<BloodBankPage />} />
          <Route path="services/medical-centre" element={<MedicalCentrePage />} />
          <Route path="services/diagnostic-centre" element={<DiagnosticCentrePage />} />
          <Route path="services/crematorium" element={<CrematoriumPage />} />
          <Route path="services/petrol-bunk" element={<PetrolBunkPage />} />
          <Route path="services/project-division" element={<ProjectDivisionPage />} />
          <Route path="services/cdp-school" element={<CdpSchoolPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

import HtmlContent from '../../components/shared/HtmlContent'

const HTML = `<section class="subpage-hero">
      <div class="subpage-hero-bg"><img src="/images/medicalcenterbanner.jpg" alt=""></div>
      <div class="subpage-hero-blob"></div>
      <div class="container subpage-hero-content">
        <div class="subpage-breadcrumb"><a href="/">Home</a><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg><a href="/#services">Services</a><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg><span>Medical Centre</span></div>
        <span class="subpage-badge">Consultation ₹30 · ~43 Consultants · Free Emergency Ambulance</span>
        <h1 class="subpage-title">SSS Medical Centre</h1>
      </div>
    </section>
    <section class="subpage-section">
      <div class="container subpage-layout">
        <div class="subpage-main">
          <div class="content-block">
            <h2>Affordable and Accessible Healthcare</h2>
            <p>The Medical Centre was established on <em>April 14, 2010</em> as an <strong>outpatient-only</strong> facility (no inpatient or overnight stay). More than <strong>1,000 patients</strong> are served every day.</p>
            <p>A nominal consultation fee of <strong>₹30</strong> (including a <strong>free review within 10 days</strong>) applies to every doctor, including specialists, along with a <strong>one-time registration fee of ₹30</strong>. Around <strong>43 consultants</strong>, including <strong>25 MD</strong> doctors plus orthopaedic and dental specialists, serve the public.</p>
            <div class="info-box">
              <div class="info-box-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg></div>
              <div class="info-box-body">
                <h4>Free Emergency Ambulance</h4>
                <p>A free emergency ambulance service is available.</p>
              </div>
            </div>
          </div>
          <div class="content-block">
            <h2>Specialities</h2>
            <p>General Medicine · Neurology · Paediatrics · Ophthalmology · Dermatology · ENT · Pulmonology · Dental · Gynaecology · Orthopaedics · Cardiology · Physiotherapy · Diabetology · Ayurveda</p>
            <p><strong>Working hours:</strong> 5:30 AM – 8:00 PM; Sunday until 3:00 PM.</p>
          </div>
          <div class="content-block">
            <h2>Physicians Consultation Timings</h2>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Consultants</th><th>From</th><th>To</th><th>Availability</th></tr></thead>
                <tbody>
                  <tr><td><strong>General</strong></td><td>7:30 AM<br>7:30 AM</td><td>9:00 PM<br>5:00 PM</td><td>Monday–Saturday<br>Sunday</td></tr>
                  <tr><td><strong>Gynaecologist</strong></td><td>9:00 AM</td><td>5:00 PM</td><td>Monday–Saturday</td></tr>
                  <tr><td><strong>Cardiologist</strong></td><td>9:00 AM</td><td>9:00 PM</td><td>Monday–Saturday</td></tr>
                  <tr><td><strong>Dentist</strong></td><td>8:00 AM<br>8:00 AM</td><td>8:00 PM<br>5:00 PM</td><td>Monday–Saturday<br>Sunday</td></tr>
                  <tr><td><strong>Radiologist</strong></td><td>7:00 AM</td><td>7:00 PM</td><td>Monday–Saturday</td></tr>
                  <tr><td><strong>Physiotherapist</strong></td><td>6:30 AM<br>8:00 AM</td><td>8:30 PM<br>5:00 PM</td><td>Monday–Saturday</td></tr>
                  <tr><td><strong>Pediatrician</strong></td><td>8:30 AM<br>9:00 AM</td><td>8:00 PM<br>12:00 PM</td><td>Monday–Saturday</td></tr>
                  <tr><td><strong>Orthopedician</strong></td><td>9:00 AM</td><td>8:00 PM</td><td>Monday–Saturday</td></tr>
                  <tr><td><strong>ENT</strong></td><td>9:00 AM</td><td>8:30 PM</td><td>Monday–Saturday</td></tr>
                  <tr><td><strong>Ophthalmologist</strong></td><td>7:30 AM<br>10:00 AM</td><td>8:00 PM<br>1:00 PM</td><td>Monday–Saturday<br>Sunday</td></tr>
                  <tr><td><strong>Pulmonologist</strong></td><td>2:00 PM<br>5:30 PM</td><td>5:00 PM<br>7:30 PM</td><td>Monday–Friday<br>Monday, Wednesday, Friday</td></tr>
                  <tr><td><strong>Neurologist</strong></td><td>8:00 AM</td><td>4:00 PM</td><td>Monday–Saturday</td></tr>
                  <tr><td><strong>Dermatologist</strong></td><td>9:00 AM</td><td>7:00 PM</td><td>Monday–Saturday</td></tr>
                  <tr><td><strong>General Surgery</strong></td><td>9:30 AM<br>2:00 PM</td><td>7:00 PM<br>5:00 PM</td><td>Monday–Friday<br>Sunday</td></tr>
                  <tr><td><strong>Diabetology</strong></td><td>8:00 AM<br>9:00 AM</td><td>9:00 PM<br>5:00 PM</td><td>Monday–Saturday<br>Sunday</td></tr>
                  <tr><td><strong>Dietician</strong></td><td>8:00 AM</td><td>7:00 PM</td><td>Monday–Saturday</td></tr>
                  <tr><td><strong>Dialysis</strong></td><td>6:00 AM</td><td>7:00 PM</td><td>Monday–Saturday by appointment only</td></tr>
                  <tr><td><strong>Ayurveda</strong></td><td>9:00 AM</td><td>6:00 PM</td><td>Monday–Saturday</td></tr>
                </tbody>
              </table>
            </div>
            <p style="font-size:.88rem;color:var(--text-muted);font-style:italic;">The above indicated timings are tentative and subject to change without prior notice. For doctor consultation appointments contact: 84899 33118 / 84899 33183.</p>
            <div class="service-imgs-grid">
              <div class="simg-item"><img src="/images/medicalcenterbanner.jpg" alt="Medical Centre"></div>
              <div class="simg-item"><img src="/images/medicalcenter_clinic.jpg" alt="Consultation Clinic"></div>
            </div>
          </div>
          <div class="content-block">
            <h2>Our Commitment</h2>
            <p>Our commitment is to make quality healthcare affordable and accessible to everyone who walks through our doors.</p>
          </div>
        </div>
        <div class="subpage-sidebar">
          <div class="sidebar-card">
            <img src="/images/medicalcenterbanner.jpg" alt="Medical Centre" class="sidebar-img">
            <div class="sidebar-card-body">
              <h4><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> Hours &amp; Contact</h4>
              <div class="info-list">
                <div class="info-list-item"><div class="info-list-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div><div><strong>Open</strong>5:30 AM – 8:00 PM</div></div>
                <div class="info-list-item"><div class="info-list-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div><div><strong>Sunday</strong>Upto 3:00 PM</div></div>
                <div class="info-list-item"><div class="info-list-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.19 15.9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.11 5h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 12.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21 19.92z"/></svg></div><div><strong>Mobile</strong>+91 84899 33111 / 33133</div></div>
                <div class="info-list-item"><div class="info-list-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.19 15.9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.11 5h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 12.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21 19.92z"/></svg></div><div><strong>Doctor Consultation</strong>+91 84899 33118 / 33183</div></div>
                <div class="info-list-item"><div class="info-list-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.19 15.9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.11 5h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 12.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21 19.92z"/></svg></div><div><strong>Landline</strong>+91 422 2205500</div></div>
              </div>
            </div>
          </div>
          <div class="sidebar-card primary-card">
            <div class="sidebar-card-body">
              <h4><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg> At a Glance</h4>
              <div class="qs-grid">
                <div class="qs-box"><span class="qs-num">₹30</span><span class="qs-lbl">Consultation</span></div>
                <div class="qs-box"><span class="qs-num">₹30</span><span class="qs-lbl">Registration (once)</span></div>
                <div class="qs-box"><span class="qs-num">~43</span><span class="qs-lbl">Consultants</span></div>
                <div class="qs-box"><span class="qs-num">1000+</span><span class="qs-lbl">Patients Daily</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>`

export default function MedicalCentrePage() {
  return <HtmlContent html={HTML} section="Services: Medical Centre" />
}

import HtmlContent from '../../components/shared/HtmlContent'

const HTML = `<section class="subpage-hero">
      <div class="subpage-hero-bg"><img src="/images/pic3.jpg" alt=""></div>
      <div class="subpage-hero-blob"></div>
      <div class="container subpage-hero-content">
        <div class="subpage-breadcrumb"><a href="/">Home</a><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg><a href="/#services">Services</a><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg><span>Blood Bank</span></div>
        <span class="subpage-badge">License No. 319 · Open 24×7 · No Holiday</span>
        <h1 class="subpage-title">SSS Blood Bank</h1>
      </div>
    </section>
    <section class="subpage-section">
      <div class="container subpage-layout">
        <div class="subpage-main">
          <div class="content-block">
            <h2>Working of the Blood Bank</h2>
            <p>Blood bank (License No. <strong>319</strong>) was started on <em>11th March 2011</em>. It is a <strong>24×7</strong> operating blood bank with round-the-clock operation — no holiday. It provides service in transfusion medicine, testing, and blood components production through programs and services performed by its experienced Senior Medical Officer and technologists. Above <strong>1,000 issues</strong> are given in a month.</p>
            <div class="info-box">
              <div class="info-box-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22a7 7 0 0 0 7-7c0-4.3-7-13-7-13S5 10.7 5 15a7 7 0 0 0 7 7z"/></svg></div>
              <div class="info-box-body">
                <h4>Your Role</h4>
                <p>This Blood Bank is for the service of the public and patients in need. We look forward to the kind co-operation of all of you to show your support for such a noble cause.</p>
              </div>
            </div>
          </div>
          <div class="content-block">
            <h2>Services Offered</h2>
            <p>Whole Blood · Packed Red Cells · Platelets · Fresh Frozen Plasma · Cryo-Precipitate</p>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Item</th><th>Price (₹)</th></tr></thead>
                <tbody>
                  <tr><td><strong>Whole Blood</strong></td><td class="price-cell">600</td></tr>
                  <tr><td><strong>Any Individual Component</strong></td><td class="price-cell">700</td></tr>
                  <tr><td><strong>Cryo Precipitate</strong></td><td class="price-cell">750</td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <div class="content-block">
            <h2>Donor Eligibility — Medical Examination</h2>
            <p>Any healthy adult (male or female) can donate blood whose age is between <strong>18 to 60 years</strong>. Hemoglobin should not be less than 12.5 g/dl; pulse 70 to 90/minute with no irregularities; temperature normal (oral temp. not exceeding 37.5°C); body weight not less than 45 kg. Medical examination is done for eligibility of donors by the blood bank medical officer.</p>
          </div>
          <div class="content-block">
            <h2>Collection, Recovery &amp; Testing</h2>
            <p><strong>Collection:</strong> Blood is collected in pleasant surroundings and air-conditioned comfort under aseptic conditions. Each donation is monitored by a haemomixer which ensures proper mixing with anticoagulant and measures exact volume (350 ml or 450 ml). Collection time should not exceed 10 minutes.</p>
            <p><strong>Donor recovery:</strong> After donation, the donor is provided with hot/cool drinks and snacks and kept under observation for 15 minutes.</p>
            <p><strong>Grouping and cross matching:</strong> All blood groups are detected by advanced techniques including cell and serum grouping. Full panel cross-match using saline, 22% bovine albumin and anti-human globulin (Coomb’s serum) takes approximately 60–90 minutes; latest Gel Technology takes only about 25 minutes.</p>
            <p><strong>Testing for transmissible disease:</strong> Each unit is screened by internationally approved methods for Hepatitis B, Hepatitis C, HIV (1&amp;2), syphilis, Malaria and SGPT. Testing is done by ELISA or rapid methods. A sophisticated automatic ELISA Processor EVOLIS TWIN PLUS BIORAD obtains accurate results in about 2 hours.</p>
          </div>
          <div class="content-block">
            <h2>Components, Storage &amp; Issue</h2>
            <p>A donor unit is separated within 6 hours into Packed Red Cells, Platelet concentrate, Fresh Frozen Plasma and Cryoprecipitate using T-ACE II+ under aseptic laminar flow. Buffy coat method with T-ACE II+ TERUMO automatic component extractor yields superior platelet quality and more plasma.</p>
            <p>Whole blood and packed red cells stored at 2–6°C for 35–42 days; platelets at 22°C with agitation for 5 days; FFP at −30°C for one year; Cryoprecipitate at −70°C for one year. Components are issued based on clinical need — PRCs for anaemia/surgery, platelets for low counts, plasma for burns/liver/kidney disease, cryo for haemophilia — and transported in thermocol boxes with care.</p>
            <h3>Blood Group Availability</h3>
            <div class="blood-input-row">
              <select id="bloodGroupSelect" class="form-select">
                <option value="" disabled selected>Select Blood Group…</option>
                <option value="O+">O Positive (O+)</option>
                <option value="O-">O Negative (O-)</option>
                <option value="A+">A Positive (A+)</option>
                <option value="A-">A Negative (A-)</option>
                <option value="B+">B Positive (B+)</option>
                <option value="B-">B Negative (B-)</option>
                <option value="AB+">AB Positive (AB+)</option>
                <option value="AB-">AB Negative (AB-)</option>
              </select>
              <button class="btn btn-primary" id="checkBloodBtn" style="flex-shrink:0;">Check Stock</button>
            </div>
            <div class="blood-result" id="bloodResult">
              <div class="blood-placeholder">Select a blood group and click "Check Stock" to view current inventory.</div>
            </div>
            <span class="blood-disclaimer">* Stock displayed is indicative. For emergency supply, call +91 84899 33122 directly.</span>
          </div>
        </div>
        <div class="subpage-sidebar">
          <div class="sidebar-card">
            <img src="/images/pic3.jpg" alt="Blood Bank" class="sidebar-img">
            <div class="sidebar-card-body">
              <h4><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> Blood Bank Contacts</h4>
              <div class="info-list">
                <div class="info-list-item"><div class="info-list-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div><div><strong>Operating Hours</strong>24×7 · No Holiday</div></div>
                <div class="info-list-item"><div class="info-list-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.19 15.9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.11 5h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 12.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21 19.92z"/></svg></div><div><strong>Mobile</strong>+91 84899 33122 / 33126 / 33127</div></div>
                <div class="info-list-item"><div class="info-list-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.19 15.9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.11 5h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 12.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21 19.92z"/></svg></div><div><strong>Landline</strong>+91 422 2205500</div></div>
                <div class="info-list-item"><div class="info-list-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></div><div><strong>Email</strong>bloodbank@shanthisocialservices.org</div></div>
              </div>
            </div>
          </div>
          <div class="sidebar-card primary-card">
            <div class="sidebar-card-body">
              <h4><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22a7 7 0 0 0 7-7c0-4.3-7-13-7-13S5 10.7 5 15a7 7 0 0 0 7 7z"/></svg> Prices</h4>
              <div class="qs-grid">
                <div class="qs-box"><span class="qs-num">₹600</span><span class="qs-lbl">Whole Blood</span></div>
                <div class="qs-box"><span class="qs-num">₹700</span><span class="qs-lbl">Component</span></div>
                <div class="qs-box"><span class="qs-num">₹750</span><span class="qs-lbl">Cryo</span></div>
                <div class="qs-box"><span class="qs-num">1000+</span><span class="qs-lbl">Issues/Month</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>`

export default function BloodBankPage() {
  return <HtmlContent html={HTML} />
}

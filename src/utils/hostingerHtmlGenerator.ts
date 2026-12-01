export interface HostingerExportConfig {
  etaText: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function generateSimpleHostingerHtml(config: HostingerExportConfig): string {
  const eta = escapeHtml(config.etaText);
  const email = escapeHtml(config.contactEmail);
  const phone = escapeHtml(config.contactPhone);
  const address = escapeHtml(config.address);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>AKSHAT MAHAYIDYALAS — Under Development</title>
  <style>
    /* Simple, clean styles — easy to read and edit */
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: Georgia, "Times New Roman", serif;
      background-color: #fbf9f5;
      color: #1c1917;
      line-height: 1.6;
    }
    .sans { font-family: Arial, Helvetica, sans-serif; }
    .container { max-width: 1080px; margin: 0 auto; padding: 0 20px; }

    /* Top Header */
    header {
      background: #ffffff;
      border-bottom: 1px solid #e7e2d8;
      padding: 16px 0;
    }
    .nav-wrap {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 16px;
    }
    .brand { font-size: 20px; font-weight: bold; color: #1c1917; text-decoration: none; }
    nav a {
      font-family: Arial, sans-serif;
      font-size: 14px;
      color: #44403c;
      text-decoration: none;
      margin-left: 18px;
    }
    nav a:hover { color: #1e3a8a; text-decoration: underline; }

    /* Server Maintenance / Error Notice Banner */
    .notice-bar {
      background-color: #fffbeb;
      border-bottom: 1px solid #fde68a;
      padding: 16px 0;
    }
    .notice-box {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      flex-wrap: wrap;
      gap: 12px;
    }
    .notice-title {
      font-family: Arial, sans-serif;
      font-size: 14px;
      font-weight: bold;
      color: #92400e;
      margin-bottom: 4px;
    }
    .notice-text {
      font-family: Arial, sans-serif;
      font-size: 14px;
      color: #78350f;
      max-width: 760px;
    }
    .btn {
      display: inline-block;
      font-family: Arial, sans-serif;
      font-size: 13px;
      font-weight: bold;
      padding: 10px 16px;
      background: #1e3a8a;
      color: #ffffff;
      text-decoration: none;
      border: none;
      border-radius: 6px;
      cursor: pointer;
    }
    .btn:hover { background: #172554; }
    .btn-outline {
      background: #ffffff;
      color: #1c1917;
      border: 1px solid #d6d3d1;
    }
    .btn-outline.active {
      background: #1e3a8a;
      color: #ffffff;
      border-color: #1e3a8a;
    }

    /* Sections */
    section { padding: 48px 0; border-bottom: 1px solid #e7e2d8; }
    h1 { font-size: 36px; margin-bottom: 12px; line-height: 1.2; }
    h2 { font-size: 26px; margin-bottom: 12px; }
    h3 { font-size: 19px; margin-bottom: 8px; }
    p { margin-bottom: 12px; color: #44403c; }

    /* Simple Grid */
    .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px; }
    .grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px; }
    .card {
      background: #ffffff;
      border: 1px solid #e7e2d8;
      border-radius: 8px;
      padding: 20px;
    }
    .photo-box {
      background: #f3efe7;
      border: 1px solid #e7e2d8;
      border-radius: 8px;
      padding: 24px;
      text-align: center;
      margin-bottom: 14px;
    }
    .photo-box img {
      max-width: 100%;
      height: auto;
      border-radius: 6px;
      display: block;
      margin: 0 auto 10px auto;
    }
    .filter-row { margin-bottom: 20px; display: flex; gap: 10px; flex-wrap: wrap; }
    .meta { font-family: Arial, sans-serif; font-size: 13px; color: #57534e; margin-bottom: 8px; }

    /* Footer */
    footer { padding: 32px 0; font-family: Arial, sans-serif; font-size: 13px; color: #57534e; }

    /* Opening Prototype Pop-up */
    .popup-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(28, 25, 23, 0.72);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      z-index: 999;
    }
    .popup-card {
      background: #ffffff;
      border: 1px solid #d6d3d1;
      border-radius: 10px;
      max-width: 500px;
      width: 100%;
      padding: 28px;
      box-shadow: 0 20px 45px rgba(0, 0, 0, 0.25);
    }
    .popup-badge {
      font-family: Arial, sans-serif;
      font-size: 12px;
      font-weight: bold;
      color: #9a3412;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-bottom: 8px;
    }
  </style>
</head>
<body>

  <!-- OPENING PROTOTYPE POP-UP -->
  <div id="prototype-popup" class="popup-backdrop" role="dialog" aria-modal="true">
    <div class="popup-card">
      <div class="popup-badge">Prototype Notice · Server Error</div>
      <h2 style="margin-bottom: 10px;">AKSHAT MAHAYIDYALAS — Prototype Website</h2>
      <p>
        This website is a <strong>prototype</strong>. The website is already deployed on the server, and the <strong>original website with original data</strong> is going to be deployed within <strong>2 to 3 days</strong>.
      </p>
      <p style="background: #fffbeb; border: 1px solid #fde68a; padding: 10px 12px; border-radius: 6px; font-size: 14px; color: #78350f;">
        Due to a server error, this update is taking additional time. Degree dates and library volume figures are set to <strong>000</strong> as prototype placeholders.
      </p>
      <div style="text-align: right; margin-top: 16px;">
        <button class="btn" onclick="closePrototypePopup()">Continue to Prototype</button>
      </div>
    </div>
  </div>

  <!-- 1. TOP NAVIGATION -->
  <header>
    <div class="container nav-wrap">
      <a href="#top" class="brand">AKSHAT MAHAYIDYALAS</a>
      <nav>
        <a href="#profile">College Profile</a>
        <a href="#courses">UG &amp; PG Courses</a>
        <a href="#facilities">Library &amp; Lab</a>
        <a href="#activities">Social Activities</a>
        <a href="#update-label">Update Website</a>
      </nav>
    </div>
  </header>

  <!-- 2. SERVER ERROR / UNDER DEVELOPMENT NOTICE -->
  <div class="notice-bar" id="top">
    <div class="container notice-box">
      <div>
        <div class="notice-title">PROTOTYPE NOTICE: Website Already Deployed — Server Error (Updating in 2–3 Days)</div>
        <div class="notice-text">
          This website for <strong>AKSHAT MAHAYIDYALAS</strong> is a prototype. It is already deployed on the server, and the original website with original data will be deployed within <strong>2 to 3 days</strong> (${eta}). Due to a server error, this is taking time.
        </div>
      </div>
      <a href="#update-label" class="btn">Update Label</a>
    </div>
  </div>

  <!-- 3. INTRODUCTION & CAMPUS PHOTO -->
  <section>
    <div class="container grid-2">
      <div>
        <p class="meta">Official Sample Homepage · ${eta}</p>
        <h1>Welcome to AKSHAT MAHAYIDYALAS</h1>
        <p>
          AKSHAT MAHAYIDYALAS is a higher education institute dedicated to undergraduate and postgraduate studies in Arts, Science, Commerce, and Computer Applications.
        </p>
        <p>
          While our full portal is undergoing updates over the next 2–3 days, visitors and students can review our college profile, degree courses, library, laboratory facilities, and campus activities on this page.
        </p>
      </div>
      <div class="photo-box">
        <!-- EDIT HERE: Upload your campus photo as campus.jpg in your server public_html folder -->
        <svg width="80" height="56" viewBox="0 0 80 56" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="6" y="20" width="68" height="30" stroke="#78716c" stroke-width="2" fill="#fbf9f5"/>
          <polygon points="40,6 4,20 76,20" stroke="#78716c" stroke-width="2" fill="#e7e2d8"/>
          <rect x="33" y="32" width="14" height="18" stroke="#78716c" stroke-width="2"/>
        </svg>
        <p class="meta" style="margin-top: 10px;">Campus Main Building — AKSHAT MAHAYIDYALAS</p>
        <p class="sans" style="font-size: 12px; color: #78716c;">Tip: Replace this block with &lt;img src="campus.jpg" alt="Campus"&gt;</p>
      </div>
    </div>
  </section>

  <!-- 4. COLLEGE PROFILE -->
  <section id="profile">
    <div class="container">
      <h2>College Profile</h2>
      <p>
        AKSHAT MAHAYIDYALAS focuses on disciplined classroom teaching, practical laboratory training, and moral values. Students from both urban and nearby rural regions learn together in a supportive academic environment.
      </p>
      <div class="grid-3" style="margin-top: 20px;">
        <div class="card">
          <h3>Academic Programs</h3>
          <p>Undergraduate (3 Years) &amp; Postgraduate (2 Years) degree courses.</p>
        </div>
        <div class="card">
          <h3>Campus Hours</h3>
          <p>Monday to Saturday, 08:30 AM to 04:00 PM.</p>
        </div>
        <div class="card">
          <h3>Admissions Desk</h3>
          <p>${address}<br />Email: ${email}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- 5. COURSES (UNDERGRADUATE & POSTGRADUATE) WITH SIMPLE JAVASCRIPT FILTER -->
  <section id="courses">
    <div class="container">
      <h2>Courses Available (UG &amp; PG)</h2>
      <p>Click a button below to filter Undergraduate or Postgraduate courses:</p>

      <div class="filter-row">
        <button class="btn btn-outline active" onclick="filterCourses('ALL', this)">All Courses</button>
        <button class="btn btn-outline" onclick="filterCourses('UG', this)">Undergraduate (UG)</button>
        <button class="btn btn-outline" onclick="filterCourses('PG', this)">Postgraduate (PG)</button>
      </div>

      <div class="grid-3" id="course-list">
        <div class="card course-item" data-level="UG">
          <p class="meta">Undergraduate · Degree Date: 000</p>
          <h3>Bachelor of Arts (B.A.)</h3>
          <p>Hindi, English, History, Political Science, Sociology, Economics.</p>
        </div>
        <div class="card course-item" data-level="UG">
          <p class="meta">Undergraduate · Degree Date: 000</p>
          <h3>Bachelor of Science (B.Sc.)</h3>
          <p>Physics, Chemistry, Mathematics, Botany, Zoology.</p>
        </div>
        <div class="card course-item" data-level="UG">
          <p class="meta">Undergraduate · Degree Date: 000</p>
          <h3>Bachelor of Commerce (B.Com.)</h3>
          <p>Accounting, Business Law, Taxation, Corporate Finance.</p>
        </div>
        <div class="card course-item" data-level="UG">
          <p class="meta">Undergraduate · Degree Date: 000</p>
          <h3>B.C.A. &amp; B.B.A.</h3>
          <p>Programming, Web Design, Databases, and Business Management.</p>
        </div>
        <div class="card course-item" data-level="PG">
          <p class="meta">Postgraduate · Degree Date: 000</p>
          <h3>Master of Arts (M.A.)</h3>
          <p>Specializations in History, Political Science, and Sociology.</p>
        </div>
        <div class="card course-item" data-level="PG">
          <p class="meta">Postgraduate · Degree Date: 000</p>
          <h3>Master of Science (M.Sc.) &amp; M.Com.</h3>
          <p>Advanced studies in Science disciplines and Financial Management.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- 6. LIBRARY & LABORATORY FACILITIES -->
  <section id="facilities">
    <div class="container">
      <h2>Library &amp; Laboratory Facilities</h2>
      <div class="grid-2" style="margin-top: 16px;">
        <div class="card">
          <h3>Central Library Facility (Volume: 000)</h3>
          <p>
            Library Volume: 000 textbooks, reference books, university question banks, daily newspapers, and a quiet 140-seat reading room open Monday through Saturday.
          </p>
        </div>
        <div class="card">
          <h3>Science &amp; Computer Laboratories</h3>
          <p>
            Separate Physics, Chemistry, Botany, and Zoology practical labs along with a 45-computer lab for practical classes and student project work.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- 7. SOCIAL ACTIVITIES -->
  <section id="activities">
    <div class="container">
      <h2>Social Activities &amp; Student Life</h2>
      <div class="grid-2" style="margin-top: 16px;">
        <div class="card">
          <h3>NSS &amp; Community Service</h3>
          <p>Cleanliness drives, literacy outreach, and annual blood donation camps organized with local health centers.</p>
        </div>
        <div class="card">
          <h3>Tree Plantation &amp; Cultural Meet</h3>
          <p>Annual green campus plantation drive, sports tournaments, debates, and cultural celebrations.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- 8. UPDATE WEBSITE LABEL (FOR ADMIN USE) -->
  <section id="update-label">
    <div class="container">
      <div class="card" style="background: #fffbeb; border-color: #fde68a;">
        <h2>Website Update &amp; Maintenance Label</h2>
        <p>
          <strong>Current Server Status:</strong> Already hosted on server, temporary setup error reported. Full update scheduled within 2–3 days.
        </p>
        <p id="status-preview" class="sans" style="font-size: 14px; color: #78350f;">
          To update this page later: Open Server File Manager &rarr; public_html &rarr; Edit index.html directly.
        </p>
        <button class="btn" onclick="showUpdateReminder()">Check Update Checklist</button>
      </div>
    </div>
  </section>

  <!-- FOOTER -->
  <footer>
    <div class="container">
      <p><strong>AKSHAT MAHAYIDYALAS</strong> · ${address} · Phone: ${phone} · Email: ${email}</p>
      <p>Temporary Under-Development Page · Full Portal Update Within 2–3 Days.</p>
    </div>
  </footer>

  <!-- SIMPLE VANILLA JAVASCRIPT -->
  <script>
    // Close opening prototype notice popup
    function closePrototypePopup() {
      var popup = document.getElementById('prototype-popup');
      if (popup) {
        popup.style.display = 'none';
      }
    }

    // Filter UG and PG courses
    function filterCourses(level, clickedBtn) {
      var cards = document.querySelectorAll('.course-item');
      for (var i = 0; i < cards.length; i++) {
        var cardLevel = cards[i].getAttribute('data-level');
        if (level === 'ALL' || cardLevel === level) {
          cards[i].style.display = 'block';
        } else {
          cards[i].style.display = 'none';
        }
      }

      // Update active button style
      var buttons = document.querySelectorAll('.filter-row .btn');
      for (var j = 0; j < buttons.length; j++) {
        buttons[j].classList.remove('active');
      }
      clickedBtn.classList.add('active');
    }

    // Simple interactive reminder inside the Update Label section
    function showUpdateReminder() {
      var box = document.getElementById('status-preview');
      box.innerHTML = 'Checklist: 1) Add real campus photos in public_html/images. 2) Confirm final admission dates. 3) Remove the temporary error notice banner once testing passes.';
    }
  </script>

</body>
</html>
`;
}

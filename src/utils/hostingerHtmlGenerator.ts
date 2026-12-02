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
  <title>AKSHAT MAHAYIDYALAY — Official Website</title>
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
      padding: 28px;
      text-align: center;
      margin-bottom: 14px;
    }
    .filter-row { margin-bottom: 20px; display: flex; gap: 10px; flex-wrap: wrap; }
    .meta { font-family: Arial, sans-serif; font-size: 13px; color: #57534e; margin-bottom: 8px; }

    /* Footer */
    footer { padding: 32px 0; font-family: Arial, sans-serif; font-size: 13px; color: #57534e; }
  </style>
</head>
<body>

  <!-- 1. TOP NAVIGATION -->
  <header>
    <div class="container nav-wrap">
      <a href="#top" class="brand">AKSHAT MAHAYIDYALAY</a>
      <nav>
        <a href="#profile">About Us</a>
        <a href="#courses">Courses</a>
        <a href="#facilities">Library &amp; Lab</a>
        <a href="#activities">Social Activities</a>
        <a href="#update-label">Updates</a>
      </nav>
    </div>
  </header>

  <!-- 2. INTRODUCTION & CAMPUS PHOTO -->
  <section id="top">
    <div class="container grid-2">
      <div>
        <p class="meta">Affiliated to Awadhesh Pratap Singh University, Rewa (M.P.) · ${eta}</p>
        <h1>AKSHAT MAHAYIDYALAY</h1>
        <p>
          Akshat College was founded in 2019–20 with the aim of providing rural education to the poor and improving the level of education in rural areas—ensuring that the sons and daughters of rural areas do not have to travel to distant cities for education.
        </p>
      </div>
      <div class="photo-box">
        <!-- EDIT HERE: Upload your campus photo as campus.jpg in your server public_html folder -->
        <svg width="80" height="56" viewBox="0 0 80 56" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="6" y="20" width="68" height="30" stroke="#78716c" stroke-width="2" fill="#fbf9f5"/>
          <polygon points="40,6 4,20 76,20" stroke="#78716c" stroke-width="2" fill="#e7e2d8"/>
          <rect x="33" y="32" width="14" height="18" stroke="#78716c" stroke-width="2"/>
        </svg>
        <p class="meta" style="margin-top: 10px;">Campus Main Building — AKSHAT MAHAYIDYALAY</p>
        <p class="sans" style="font-size: 12px; color: #78716c;">Gram Panchayat Sitpur, 8 km from Satna (M.P.)</p>
      </div>
    </div>
  </section>

  <!-- 3. COLLEGE PROFILE -->
  <section id="profile">
    <div class="container">
      <h2>College Profile &amp; Director&apos;s Vision</h2>
      <p>
        Akshat Mahavidyalaya is located 8 km from Satna in Gram Panchayat Sitpur (Madhya Pradesh) and is affiliated with Awadhesh Pratap Singh University, Rewa.
      </p>
      <div class="grid-3" style="margin-top: 20px;">
        <div class="card">
          <h3>Affiliation &amp; Founding</h3>
          <p>Founded in 2019–20 · Affiliated to Awadhesh Pratap Singh University, Rewa (M.P.).</p>
        </div>
        <div class="card">
          <h3>Location</h3>
          <p>${address}</p>
        </div>
        <div class="card">
          <h3>Contact</h3>
          <p>Email: ${email}<br />Phone: ${phone}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- 4. COURSES (UNDERGRADUATE & POSTGRADUATE) -->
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
          <p class="meta">Undergraduate · 3 Years · Degree Date: 000</p>
          <h3>Bachelor of Arts (B.A.)</h3>
          <p>Undergraduate Arts &amp; Humanities program as per NEP 2020.</p>
        </div>
        <div class="card course-item" data-level="UG">
          <p class="meta">Undergraduate · 3 Years · Degree Date: 000</p>
          <h3>Bachelor of Science (B.Sc.)</h3>
          <p>Undergraduate Science degree with supervised Science Lab practicals.</p>
        </div>
        <div class="card course-item" data-level="UG">
          <p class="meta">Undergraduate · 3 Years · Degree Date: 000</p>
          <h3>Bachelor of Commerce (B.Com.)</h3>
          <p>Undergraduate Commerce &amp; Accounting degree program.</p>
        </div>
        <div class="card course-item" data-level="PG">
          <p class="meta">Postgraduate · 2 Years · Degree Date: 000</p>
          <h3>Master of Arts (M.A.)</h3>
          <p>Postgraduate Humanities program under APS University, Rewa.</p>
        </div>
        <div class="card course-item" data-level="PG">
          <p class="meta">Postgraduate · 2 Years · Degree Date: 000</p>
          <h3>Master of Social Work (M.S.W.)</h3>
          <p>Rural development, social welfare, and community fieldwork.</p>
        </div>
        <div class="card course-item" data-level="PG">
          <p class="meta">Postgraduate Diploma · 1 Year · Degree Date: 000</p>
          <h3>P.G.D.C.A.</h3>
          <p>Post Graduate Diploma in Computer Applications with Computer Lab training.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- 5. LIBRARY & LABORATORY FACILITIES -->
  <section id="facilities">
    <div class="container">
      <h2>Library &amp; Laboratory Facilities</h2>
      <div class="grid-2" style="margin-top: 16px;">
        <div class="card">
          <h3>Central Library (Volume: 000)</h3>
          <p>
            Supervised by the College Librarian, all course books in the library are available free of cost from the college as per NEP 2020. Library Volume: 000.
          </p>
        </div>
        <div class="card">
          <h3>Science Lab &amp; Computer Lab</h3>
          <p>
            Dedicated Science Laboratory for B.Sc. practicals and Computer Laboratory supporting P.G.D.C.A. and digital training.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- 6. SOCIAL ACTIVITIES -->
  <section id="activities">
    <div class="container">
      <h2>Social Activities &amp; Rural Outreach</h2>
      <div class="grid-2" style="margin-top: 16px;">
        <div class="card">
          <h3>Tree Plantation &amp; Cleanliness</h3>
          <p>Planting trees in surrounding villages and conducting cleanliness campaigns across Gram Panchayat Sitpur.</p>
        </div>
        <div class="card">
          <h3>Voter Awareness &amp; Health Camps</h3>
          <p>Creating voter awareness in the village Gram Panchayat and organizing community Health &amp; Jal awareness camps.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- 7. WEBSITE UPDATES -->
  <section id="update-label">
    <div class="container">
      <div class="card">
        <h2>Admissions &amp; Website Updates</h2>
        <p id="status-preview" class="sans" style="font-size: 14px; color: #57534e;">
          Contact the Administrative Office at ${address} for admissions and course notices.
        </p>
      </div>
    </div>
  </section>

  <!-- FOOTER -->
  <footer>
    <div class="container">
      <p><strong>AKSHAT MAHAYIDYALAY</strong> · ${address} · Phone: ${phone} · Email: ${email}</p>
      <p>Affiliated to Awadhesh Pratap Singh University, Rewa (M.P.) · Founded 2019–20.</p>
    </div>
  </footer>

  <!-- SIMPLE VANILLA JAVASCRIPT -->
  <script>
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

      var buttons = document.querySelectorAll('.filter-row .btn');
      for (var j = 0; j < buttons.length; j++) {
        buttons[j].classList.remove('active');
      }
      clickedBtn.classList.add('active');
    }
  </script>

</body>
</html>
`;
}

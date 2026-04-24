import { useState, useEffect, useRef } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');`;

const styles = `
  ${FONTS}
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bg: #efe8da;
    --bg2: #EDEAE2;
    --card: #FAFAF7;
    --ink: #1A1A16;
    --ink2: #5A5A52;
    --ink3: #9A9A90;
    --accent: #C8F04A;
    --accent2: #1A1A16;
    --border: rgba(26,26,22,0.1);
    --border2: rgba(26,26,22,0.2);
    --red: #FF4D2E;
    --teal: #00B896;
    --radius: 14px;
    --font-head: 'Syne', sans-serif;
    --font-body: 'DM Sans', sans-serif;
  }
  body { background: var(--bg); color: var(--ink); font-family: var(--font-body); min-height: 100vh; }

  /* NAV */
  .nav { position: sticky; top: 0; z-index: 100; background: var(--bg); border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; padding: 0 32px; height: 60px; }
  .nav-logo { font-family: var(--font-head); font-weight: 800; font-size: 20px; letter-spacing: -0.5px; display: flex; align-items: center; gap: 8px; cursor: pointer; }
  .logo-dot { width: 8px; height: 8px; background: var(--accent); border-radius: 50%; display: inline-block; }
  .nav-links { display: flex; gap: 4px; align-items: center; }
  .nav-link { font-size: 14px; color: var(--ink2); padding: 7px 14px; border-radius: 99px; cursor: pointer; transition: all 0.15s; border: 1px solid transparent; background: none; font-family: var(--font-body); }
  .nav-link:hover { background: var(--bg2); color: var(--ink); }
  .nav-link.active { background: var(--ink); color: var(--accent); border-color: var(--ink); }
  .nav-cta { font-size: 13px; font-weight: 500; background: var(--accent); color: var(--ink); padding: 8px 18px; border-radius: 99px; cursor: pointer; border: none; font-family: var(--font-body); transition: opacity 0.15s; }
  .nav-cta:hover { opacity: 0.85; }

  /* HERO */
  .hero { padding: 72px 32px 56px; max-width: 1100px; margin: 0 auto; }
  .hero-eyebrow { display: inline-flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink2); background: var(--bg2); padding: 5px 12px; border-radius: 99px; margin-bottom: 24px; border: 1px solid var(--border); }
  .hero-eyebrow-dot { width: 6px; height: 6px; background: var(--teal); border-radius: 50%; animation: pulse 2s infinite; }
  @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(0.8)} }
  .hero-title { font-family: var(--font-head); font-size: clamp(42px, 6vw, 72px); font-weight: 800; line-height: 1.0; letter-spacing: -2px; color: var(--ink); max-width: 700px; margin-bottom: 20px; }
  .hero-title em { font-style: normal; background: var(--accent); padding: 0 8px; border-radius: 6px; }
  .hero-sub { font-size: 17px; color: var(--ink2); max-width: 480px; line-height: 1.6; margin-bottom: 40px; font-weight: 300; }
  .hero-search { display: flex; gap: 10px; max-width: 560px; }
  .search-wrap { flex: 1; position: relative; }
  .search-icon { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); color: var(--ink3); pointer-events: none; }
  .search-input { width: 100%; padding: 13px 14px 13px 42px; background: var(--card); border: 1px solid var(--border2); border-radius: var(--radius); font-size: 15px; font-family: var(--font-body); color: var(--ink); outline: none; transition: border-color 0.15s; }
  .search-input::placeholder { color: var(--ink3); }
  .search-input:focus { border-color: var(--ink); }
  .search-btn { padding: 13px 22px; background: var(--ink); color: var(--accent); border: none; border-radius: var(--radius); font-size: 14px; font-weight: 500; font-family: var(--font-head); cursor: pointer; white-space: nowrap; transition: opacity 0.15s; }
  .search-btn:hover { opacity: 0.85; }
  .hero-stats { display: flex; gap: 32px; margin-top: 36px; }
  .stat { display: flex; flex-direction: column; gap: 2px; }
  .stat-num { font-family: var(--font-head); font-size: 22px; font-weight: 700; color: var(--ink); }
  .stat-label { font-size: 12px; color: var(--ink3); }

  /* FILTERS */
  .filters-bar { padding: 0 32px; max-width: 1100px; margin: 0 auto 32px; display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
  .filter-label { font-size: 12px; color: var(--ink3); font-weight: 500; margin-right: 4px; text-transform: uppercase; letter-spacing: 0.06em; }
  .filter-btn { font-size: 13px; padding: 7px 16px; border-radius: 99px; border: 1px solid var(--border2); background: var(--card); color: var(--ink2); cursor: pointer; font-family: var(--font-body); transition: all 0.15s; }
  .filter-btn:hover { border-color: var(--ink); color: var(--ink); }
  .filter-btn.active { background: var(--ink); color: var(--accent); border-color: var(--ink); }
  .filter-count { font-size: 12px; color: var(--ink3); margin-left: auto; }

  /* GRID */
  .jobs-section { max-width: 1100px; margin: 0 auto; padding: 0 32px 80px; }
  .jobs-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 16px; }

  /* JOB CARD */
  .job-card { background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); padding: 20px; cursor: pointer; transition: all 0.18s; position: relative; overflow: hidden; }
  .job-card:hover { border-color: var(--ink); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.07); }
  .job-card.featured { border-color: var(--accent); background: #FAFFF0; }
  .featured-badge { position: absolute; top: 0; right: 0; background: var(--accent); color: var(--ink); font-size: 10px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; padding: 4px 10px; border-radius: 0 var(--radius) 0 10px; font-family: var(--font-head); }
  .card-top { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 14px; }
  .company-logo { width: 40px; height: 40px; border-radius: 10px; background: var(--bg2); border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; font-family: var(--font-head); font-weight: 800; font-size: 14px; color: var(--ink); flex-shrink: 0; }
  .save-btn { width: 32px; height: 32px; border-radius: 8px; border: 1px solid var(--border); background: transparent; cursor: pointer; display: flex; align-items: center; justify-content: center; color: var(--ink3); transition: all 0.15s; font-size: 15px; }
  .save-btn:hover, .save-btn.saved { background: var(--bg2); color: var(--ink); border-color: var(--ink2); }
  .job-title { font-family: var(--font-head); font-size: 16px; font-weight: 700; color: var(--ink); margin-bottom: 4px; line-height: 1.3; }
  .job-company { font-size: 13px; color: var(--ink2); margin-bottom: 12px; }
  .job-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 14px; }
  .tag { font-size: 11px; font-weight: 500; padding: 4px 10px; border-radius: 99px; letter-spacing: 0.03em; }
  .tag-type { background: var(--bg2); color: var(--ink2); border: 1px solid var(--border); }
  .tag-remote { background: #E8F9F5; color: #007A63; border: 1px solid rgba(0,184,150,0.2); }
  .tag-onsite { background: #FFF0ED; color: #B33220; border: 1px solid rgba(255,77,46,0.2); }
  .tag-hybrid { background: #F0F0FF; color: #3A3AA0; border: 1px solid rgba(58,58,160,0.2); }
  .card-footer { display: flex; align-items: center; justify-content: space-between; padding-top: 14px; border-top: 1px solid var(--border); }
  .job-location { font-size: 12px; color: var(--ink3); display: flex; align-items: center; gap: 5px; }
  .job-pay { font-family: var(--font-head); font-size: 13px; font-weight: 700; color: var(--ink); }
  .job-time { font-size: 11px; color: var(--ink3); }

  /* EMPTY STATE */
  .empty { text-align: center; padding: 80px 32px; color: var(--ink3); }
  .empty-icon { font-size: 48px; margin-bottom: 16px; }
  .empty h3 { font-family: var(--font-head); font-size: 20px; color: var(--ink2); margin-bottom: 8px; }
  .empty p { font-size: 14px; }

  /* DETAIL PAGE */
  .detail-wrap { max-width: 760px; margin: 0 auto; padding: 40px 32px 80px; }
  .back-btn { display: inline-flex; align-items: center; gap: 8px; font-size: 14px; color: var(--ink2); cursor: pointer; margin-bottom: 32px; padding: 8px 0; border: none; background: none; font-family: var(--font-body); transition: color 0.15s; }
  .back-btn:hover { color: var(--ink); }
  .detail-header { background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); padding: 28px; margin-bottom: 20px; }
  .detail-company-row { display: flex; align-items: center; gap: 14px; margin-bottom: 20px; }
  .detail-logo { width: 52px; height: 52px; border-radius: 12px; background: var(--bg2); border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; font-family: var(--font-head); font-weight: 800; font-size: 18px; color: var(--ink); }
  .detail-company-info h3 { font-family: var(--font-head); font-size: 15px; font-weight: 700; }
  .detail-company-info p { font-size: 13px; color: var(--ink3); }
  .detail-title { font-family: var(--font-head); font-size: 28px; font-weight: 800; letter-spacing: -0.5px; margin-bottom: 12px; }
  .detail-meta { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 20px; }
  .detail-actions { display: flex; gap: 10px; }
  .apply-btn { flex: 1; padding: 14px; background: var(--ink); color: var(--accent); border: none; border-radius: var(--radius); font-size: 15px; font-weight: 600; font-family: var(--font-head); cursor: pointer; transition: opacity 0.15s; }
  .apply-btn:hover { opacity: 0.85; }
  .save-btn-lg { padding: 14px 20px; background: transparent; color: var(--ink); border: 1px solid var(--border2); border-radius: var(--radius); font-size: 14px; font-family: var(--font-body); cursor: pointer; transition: all 0.15s; }
  .save-btn-lg:hover { border-color: var(--ink); background: var(--bg2); }
  .detail-section { background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); padding: 24px; margin-bottom: 16px; }
  .detail-section h4 { font-family: var(--font-head); font-size: 14px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: var(--ink3); margin-bottom: 14px; }
  .detail-section p { font-size: 15px; color: var(--ink2); line-height: 1.7; }
  .detail-list { list-style: none; display: flex; flex-direction: column; gap: 8px; }
  .detail-list li { font-size: 15px; color: var(--ink2); display: flex; gap: 10px; align-items: flex-start; line-height: 1.5; }
  .detail-list li::before { content: ''; width: 5px; height: 5px; background: var(--accent); border-radius: 50%; margin-top: 8px; flex-shrink: 0; }
  .detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .detail-kv { display: flex; flex-direction: column; gap: 3px; }
  .detail-kv span:first-child { font-size: 11px; text-transform: uppercase; letter-spacing: 0.07em; color: var(--ink3); }
  .detail-kv span:last-child { font-size: 14px; color: var(--ink); font-weight: 500; }

  /* POST JOB PAGE */
  .post-wrap { max-width: 640px; margin: 0 auto; padding: 40px 32px 80px; }
  .post-title { font-family: var(--font-head); font-size: 32px; font-weight: 800; letter-spacing: -1px; margin-bottom: 6px; }
  .post-sub { font-size: 15px; color: var(--ink2); margin-bottom: 36px; }
  .form-group { margin-bottom: 20px; }
  .form-label { display: block; font-size: 13px; font-weight: 500; color: var(--ink2); margin-bottom: 7px; letter-spacing: 0.02em; }
  .form-label span { color: var(--red); }
  .form-input, .form-select, .form-textarea { width: 100%; padding: 12px 14px; background: var(--card); border: 1px solid var(--border2); border-radius: 10px; font-size: 15px; font-family: var(--font-body); color: var(--ink); outline: none; transition: border-color 0.15s; }
  .form-input::placeholder, .form-textarea::placeholder { color: var(--ink3); }
  .form-input:focus, .form-select:focus, .form-textarea:focus { border-color: var(--ink); }
  .form-input.error, .form-textarea.error { border-color: var(--red); }
  .form-textarea { resize: vertical; min-height: 120px; line-height: 1.6; }
  .form-select { appearance: none; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%235A5A52' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 14px center; cursor: pointer; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .field-error { font-size: 12px; color: var(--red); margin-top: 5px; }
  .form-divider { border: none; border-top: 1px solid var(--border); margin: 28px 0; }
  .submit-btn { width: 100%; padding: 15px; background: var(--ink); color: var(--accent); border: none; border-radius: var(--radius); font-size: 16px; font-weight: 700; font-family: var(--font-head); cursor: pointer; transition: opacity 0.15s; letter-spacing: 0.02em; }
  .submit-btn:hover { opacity: 0.85; }
  .submit-btn:disabled { opacity: 0.5; cursor: not-allowed; }
  .toast { position: fixed; bottom: 32px; left: 50%; transform: translateX(-50%) translateY(80px); background: var(--ink); color: var(--accent); padding: 13px 24px; border-radius: 99px; font-size: 14px; font-family: var(--font-head); font-weight: 600; transition: transform 0.3s; z-index: 200; white-space: nowrap; }
  .toast.show { transform: translateX(-50%) translateY(0); }

  @media (max-width: 640px) {
    .nav { padding: 0 16px; }
    .hero { padding: 40px 16px 36px; }
    .hero-title { font-size: 36px; }
    .hero-search { flex-direction: column; }
    .hero-stats { gap: 20px; }
    .filters-bar, .jobs-section { padding-left: 16px; padding-right: 16px; }
    .form-row { grid-template-columns: 1fr; }
    .detail-grid { grid-template-columns: 1fr; }
    .detail-wrap, .post-wrap { padding: 24px 16px 60px; }
  }
`;

const INITIAL_JOBS = [
  { id: 1, title: "Frontend Developer Intern", company: "DevStudio", companyInitials: "DS", location: "Dehradun", type: "Internship", mode: "Hybrid", pay: "₹15k/mo", posted: "2 days ago", featured: true, description: "Join our growing team and work on real client projects using React and modern CSS. You'll be mentored by senior developers and ship features from week one.", requirements: ["Basic React knowledge", "HTML & CSS proficiency", "Eager to learn"], responsibilities: ["Build UI components", "Fix bugs and improve performance", "Collaborate in daily standups"] },
  { id: 2, title: "Social Media Manager", company: "LocalBuzz", companyInitials: "LB", location: "Remote", type: "Part-time", mode: "Remote", pay: "₹8k/mo", posted: "1 day ago", featured: false, description: "Manage Instagram and LinkedIn pages for a local marketing agency. Creative freedom, flexible hours, great for students.", requirements: ["Good writing skills", "Familiarity with Canva or Figma", "Eye for design"], responsibilities: ["Create 3 posts/week", "Engage with comments", "Monthly analytics report"] },
  { id: 3, title: "Content Writer", company: "EduReach", companyInitials: "ER", location: "Remote", type: "Gig", mode: "Remote", pay: "₹500/article", posted: "3 days ago", featured: false, description: "Write well-researched articles on education and career topics. Flexible deadlines, per-article payment.", requirements: ["Strong written English", "Research skills", "SEO basics a plus"], responsibilities: ["Write 800–1200 word articles", "Revise based on feedback", "Meet weekly deadlines"] },
  { id: 4, title: "Campus Brand Ambassador", company: "Swiggy", companyInitials: "SW", location: "Dehradun", type: "Part-time", mode: "On-site", pay: "₹12k/mo", posted: "Today", featured: true, description: "Represent Swiggy on campus, run activations, grow the user base. Stipend + performance bonuses.", requirements: ["Active campus network", "Good communication", "Self-motivated"], responsibilities: ["Run referral campaigns", "Host events", "Weekly reporting"] },
  { id: 5, title: "Video Editor", company: "Reel Media", companyInitials: "RM", location: "Remote", type: "Gig", mode: "Remote", pay: "₹1k/video", posted: "5 days ago", featured: false, description: "Edit short-form videos (Reels, YouTube Shorts) for local creators. Quick turnarounds, ongoing work available.", requirements: ["Premiere Pro or CapCut", "Good sense of pacing", "Portfolio of edits"], responsibilities: ["Edit 5–10 min raw footage to 60s", "Add captions & music", "Deliver within 24hrs"] },
  { id: 6, title: "Data Entry Assistant", company: "Inventra", companyInitials: "IN", location: "Dehradun", type: "Part-time", mode: "On-site", pay: "₹7k/mo", posted: "1 week ago", featured: false, description: "Assist the operations team with data entry, filing, and basic Excel work. Great for first-time job seekers.", requirements: ["Basic Excel knowledge", "Attention to detail", "Reliable"], responsibilities: ["Enter daily inventory data", "Verify records", "Assist team with reports"] },
];

function Toast({ message, show }) {
  return <div className={`toast${show ? " show" : ""}`}>{message}</div>;
}

function Nav({ page, setPage }) {
  return (
    <nav className="nav">
      <div className="nav-logo" onClick={() => setPage("home")}>
        <span className="logo-dot" />GigBoard
      </div>
      <div className="nav-links">
        <button className={`nav-link${page === "home" ? " active" : ""}`} onClick={() => setPage("home")}>Browse</button>
        <button className={`nav-link${page === "saved" ? " active" : ""}`} onClick={() => setPage("saved")}>Saved</button>
      </div>
      <button className="nav-cta" onClick={() => setPage("post")}>+ Post a gig</button>
    </nav>
  );
}

function JobCard({ job, onView, saved, onSave }) {
  return (
    <div className={`job-card${job.featured ? " featured" : ""}`} onClick={() => onView(job)}>
      {job.featured && <div className="featured-badge">Featured</div>}
      <div className="card-top">
        <div className="company-logo">{job.companyInitials}</div>
        <button className={`save-btn${saved ? " saved" : ""}`} onClick={e => { e.stopPropagation(); onSave(job.id); }}>
          {saved ? "♥" : "♡"}
        </button>
      </div>
      <div className="job-title">{job.title}</div>
      <div className="job-company">{job.company}</div>
      <div className="job-tags">
        <span className="tag tag-type">{job.type}</span>
        <span className={`tag tag-${job.mode === "Remote" ? "remote" : job.mode === "On-site" ? "onsite" : "hybrid"}`}>{job.mode}</span>
      </div>
      <div className="card-footer">
        <div className="job-location">
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M8 1.5C5.5 1.5 3.5 3.5 3.5 6C3.5 9.5 8 14.5 8 14.5C8 14.5 12.5 9.5 12.5 6C12.5 3.5 10.5 1.5 8 1.5ZM8 7.5C7.17 7.5 6.5 6.83 6.5 6C6.5 5.17 7.17 4.5 8 4.5C8.83 4.5 9.5 5.17 9.5 6C9.5 6.83 8.83 7.5 8 7.5Z" fill="currentColor"/></svg>
          {job.location}
        </div>
        <div>
          <div className="job-pay">{job.pay}</div>
          <div className="job-time">{job.posted}</div>
        </div>
      </div>
    </div>
  );
}

function HomePage({ jobs, setPage, setCurrentJob, savedIds, onSave }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Internship", "Part-time", "Gig"];

  const filtered = jobs.filter(j => {
    const matchSearch = j.title.toLowerCase().includes(search.toLowerCase()) ||
      j.company.toLowerCase().includes(search.toLowerCase()) ||
      j.location.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "All" || j.type === filter;
    return matchSearch && matchFilter;
  });

  function handleView(job) { setCurrentJob(job); setPage("detail"); }

  return (
    <>
      <div className="hero">
        <div className="hero-eyebrow"><span className="hero-eyebrow-dot" />Live opportunities near you</div>
        <h1 className="hero-title">Find gigs that<br /><em>actually matter.</em></h1>
        <p className="hero-sub">Real opportunities for students and locals — internships, part-time jobs, and freelance gigs all in one place.</p>
        <div className="hero-search">
          <div className="search-wrap">
            <svg className="search-icon" width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="6.5" cy="6.5" r="4.5" stroke="currentColor" strokeWidth="1.5"/><path d="M10 10L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
            <input className="search-input" placeholder="Search by role, company, location…" value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <button className="search-btn">Search</button>
        </div>
        <div className="hero-stats">
          <div className="stat"><div className="stat-num">{jobs.length}</div><div className="stat-label">Open positions</div></div>
          <div className="stat"><div className="stat-num">{jobs.filter(j => j.mode === "Remote").length}</div><div className="stat-label">Remote roles</div></div>
          <div className="stat"><div className="stat-num">{jobs.filter(j => j.featured).length}</div><div className="stat-label">Featured gigs</div></div>
        </div>
      </div>

      <div className="filters-bar">
        <span className="filter-label">Filter</span>
        {filters.map(f => (
          <button key={f} className={`filter-btn${filter === f ? " active" : ""}`} onClick={() => setFilter(f)}>{f}</button>
        ))}
        <span className="filter-count">{filtered.length} job{filtered.length !== 1 ? "s" : ""} found</span>
      </div>

      <div className="jobs-section">
        {filtered.length === 0 ? (
          <div className="empty">
            <div className="empty-icon">🔍</div>
            <h3>No results found</h3>
            <p>Try a different search term or clear the filters.</p>
          </div>
        ) : (
          <div className="jobs-grid">
            {filtered.map(job => (
              <JobCard key={job.id} job={job} onView={handleView} saved={savedIds.includes(job.id)} onSave={onSave} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}

function DetailPage({ job, setPage, saved, onSave, onApply }) {
  if (!job) return null;
  return (
    <div className="detail-wrap">
      <button className="back-btn" onClick={() => setPage("home")}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        Back to listings
      </button>
      <div className="detail-header">
        <div className="detail-company-row">
          <div className="detail-logo">{job.companyInitials}</div>
          <div className="detail-company-info">
            <h3>{job.company}</h3>
            <p>Posted {job.posted}</p>
          </div>
        </div>
        <div className="detail-title">{job.title}</div>
        <div className="detail-meta">
          <span className="tag tag-type">{job.type}</span>
          <span className={`tag tag-${job.mode === "Remote" ? "remote" : job.mode === "On-site" ? "onsite" : "hybrid"}`}>{job.mode}</span>
          <span className="tag tag-type">{job.location}</span>
          <span className="tag tag-type">{job.pay}</span>
        </div>
        <div className="detail-actions">
          <button className="apply-btn" onClick={onApply}>Apply now</button>
          <button className="save-btn-lg" onClick={() => onSave(job.id)}>{saved ? "♥ Saved" : "♡ Save"}</button>
        </div>
      </div>
      <div className="detail-section">
        <h4>About the role</h4>
        <p>{job.description}</p>
      </div>
      <div className="detail-section">
        <h4>Responsibilities</h4>
        <ul className="detail-list">{job.responsibilities.map((r, i) => <li key={i}>{r}</li>)}</ul>
      </div>
      <div className="detail-section">
        <h4>Requirements</h4>
        <ul className="detail-list">{job.requirements.map((r, i) => <li key={i}>{r}</li>)}</ul>
      </div>
      <div className="detail-section">
        <h4>Details</h4>
        <div className="detail-grid">
          <div className="detail-kv"><span>Location</span><span>{job.location}</span></div>
          <div className="detail-kv"><span>Type</span><span>{job.type}</span></div>
          <div className="detail-kv"><span>Mode</span><span>{job.mode}</span></div>
          <div className="detail-kv"><span>Compensation</span><span>{job.pay}</span></div>
        </div>
      </div>
    </div>
  );
}

function PostPage({ setPage, onPost }) {
  const [form, setForm] = useState({ title: "", company: "", location: "", type: "Internship", mode: "Remote", pay: "", description: "" });
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!form.title.trim()) e.title = "Job title is required";
    if (!form.company.trim()) e.company = "Company name is required";
    if (!form.location.trim()) e.location = "Location is required";
    if (!form.description.trim()) e.description = "Description is required";
    return e;
  }

  function handleSubmit() {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    onPost({ ...form, id: Date.now(), companyInitials: form.company.slice(0, 2).toUpperCase(), posted: "Just now", featured: false, requirements: [], responsibilities: [] });
    setPage("home");
  }

  function set(field, val) { setForm(f => ({ ...f, [field]: val })); setErrors(e => ({ ...e, [field]: undefined })); }

  return (
    <div className="post-wrap">
      <button className="back-btn" onClick={() => setPage("home")}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        Back
      </button>
      <div className="post-title">Post a gig</div>
      <p className="post-sub">Fill in the details and your listing goes live instantly.</p>

      <div className="form-group">
        <label className="form-label">Job title <span>*</span></label>
        <input className={`form-input${errors.title ? " error" : ""}`} placeholder="e.g. Frontend Developer Intern" value={form.title} onChange={e => set("title", e.target.value)} />
        {errors.title && <div className="field-error">{errors.title}</div>}
      </div>
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Company / Your name <span>*</span></label>
          <input className={`form-input${errors.company ? " error" : ""}`} placeholder="e.g. DevStudio" value={form.company} onChange={e => set("company", e.target.value)} />
          {errors.company && <div className="field-error">{errors.company}</div>}
        </div>
        <div className="form-group">
          <label className="form-label">Location <span>*</span></label>
          <input className={`form-input${errors.location ? " error" : ""}`} placeholder="e.g. Dehradun or Remote" value={form.location} onChange={e => set("location", e.target.value)} />
          {errors.location && <div className="field-error">{errors.location}</div>}
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Job type</label>
          <select className="form-select" value={form.type} onChange={e => set("type", e.target.value)}>
            <option>Internship</option><option>Part-time</option><option>Gig</option><option>Full-time</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Work mode</label>
          <select className="form-select" value={form.mode} onChange={e => set("mode", e.target.value)}>
            <option>Remote</option><option>On-site</option><option>Hybrid</option>
          </select>
        </div>
      </div>
      <div className="form-group">
        <label className="form-label">Compensation</label>
        <input className="form-input" placeholder="e.g. ₹15k/mo or ₹500/article" value={form.pay} onChange={e => set("pay", e.target.value)} />
      </div>
      <hr className="form-divider" />
      <div className="form-group">
        <label className="form-label">Job description <span>*</span></label>
        <textarea className={`form-textarea${errors.description ? " error" : ""}`} placeholder="Describe the role, what you're looking for, and any perks or benefits…" value={form.description} onChange={e => set("description", e.target.value)} />
        {errors.description && <div className="field-error">{errors.description}</div>}
      </div>
      <button className="submit-btn" onClick={handleSubmit}>Post listing →</button>
    </div>
  );
}

function SavedPage({ jobs, savedIds, setPage, setCurrentJob, onSave }) {
  const saved = jobs.filter(j => savedIds.includes(j.id));
  function handleView(job) { setCurrentJob(job); setPage("detail"); }
  return (
    <div className="jobs-section" style={{ paddingTop: 40 }}>
      <h2 style={{ fontFamily: "var(--font-head)", fontSize: 24, fontWeight: 800, marginBottom: 24, letterSpacing: -0.5 }}>Saved gigs</h2>
      {saved.length === 0 ? (
        <div className="empty"><div className="empty-icon">♡</div><h3>Nothing saved yet</h3><p>Tap the heart on any listing to save it here.</p></div>
      ) : (
        <div className="jobs-grid">
          {saved.map(job => <JobCard key={job.id} job={job} onView={handleView} saved={true} onSave={onSave} />)}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("home");
  const [jobs, setJobs] = useState(INITIAL_JOBS);
  const [currentJob, setCurrentJob] = useState(null);
  const [savedIds, setSavedIds] = useState([]);
  const [toast, setToast] = useState({ show: false, message: "" });

  function showToast(msg) {
    setToast({ show: true, message: msg });
    setTimeout(() => setToast(t => ({ ...t, show: false })), 2500);
  }

  function onSave(id) {
    setSavedIds(ids => ids.includes(id) ? ids.filter(i => i !== id) : [...ids, id]);
    showToast(savedIds.includes(id) ? "Removed from saved" : "Saved!");
  }

  function onPost(job) { setJobs(j => [job, ...j]); showToast("Listing posted!"); }
  function onApply() { showToast("Application sent! (demo)"); }

  return (
    <>
      <style>{styles}</style>
      <Nav page={page} setPage={setPage} />
      {page === "home" && <HomePage jobs={jobs} setPage={setPage} setCurrentJob={setCurrentJob} savedIds={savedIds} onSave={onSave} />}
      {page === "detail" && <DetailPage job={currentJob} setPage={setPage} saved={savedIds.includes(currentJob?.id)} onSave={onSave} onApply={onApply} />}
      {page === "post" && <PostPage setPage={setPage} onPost={onPost} />}
      {page === "saved" && <SavedPage jobs={jobs} savedIds={savedIds} setPage={setPage} setCurrentJob={setCurrentJob} onSave={onSave} />}
      <Toast message={toast.message} show={toast.show} />
    </>
  );
}
/* =========================================================
   LAYOUT.CSS — kerangka aplikasi (sidebar + topbar + konten)
   ========================================================= */
.app{ display:flex; min-height:100vh; }

/* ---- Sidebar ---- */
.sidebar{
  width:220px; flex-shrink:0; background:var(--blue-deep); color:#fff;
  display:flex; flex-direction:column; padding:20px 12px; gap:2px;
  position:sticky; top:0; height:100vh; overflow-y:auto;
}
.brand{
  font-family:var(--font-display); font-size:20px; font-weight:700;
  padding:8px 12px 20px;
}
.brand span{ color:var(--orange-signal); }

.nav-item{
  display:flex; align-items:center; gap:10px; padding:10px 12px;
  border-radius:var(--radius-sm); color:#CBD8FF; text-decoration:none;
  font-size:14px; cursor:pointer; border:none; background:none;
  width:100%; text-align:left; font-family:var(--font-body);
  transition:background var(--transition-fast), color var(--transition-fast);
}
.nav-item:hover{ background:rgba(255,255,255,0.08); color:#fff; }
.nav-item.active{ background:var(--orange-signal); color:#1A1200; font-weight:600; }
.nav-item .icon{ width:18px; text-align:center; }

/* Responsive: sidebar jadi bottom-bar horizontal di layar sempit (HP) */
@media (max-width: 720px){
  .app{ flex-direction:column; }
  .sidebar{
    width:100%; height:auto; position:fixed; bottom:0; left:0; z-index:50;
    flex-direction:row; overflow-x:auto; padding:8px; box-shadow:0 -4px 12px rgba(0,0,0,0.15);
  }
  .brand{ display:none; }
  .nav-item{ flex-direction:column; font-size:10px; padding:6px 10px; white-space:nowrap; }
  .main{ padding-bottom:80px !important; }
}

/* ---- Main content ---- */
.main{ flex:1; padding:28px 32px; overflow-y:auto; }

.topbar{
  display:flex; justify-content:space-between; align-items:center;
  margin-bottom:24px; flex-wrap:wrap; gap:12px;
}

.toggle-dark{
  background:var(--white); border:1px solid var(--border); border-radius:20px;
  padding:8px 16px; cursor:pointer; font-family:var(--font-body); color:var(--ink);
  box-shadow:var(--shadow);
}

/* Setiap halaman/modul dirender ke dalam #page-container.
   .page-enter dipakai router.js untuk memicu animasi transisi halus. */
.page-enter{ animation:pageFadeIn var(--transition-page); }
@keyframes pageFadeIn{
  from{ opacity:0; transform:translateY(6px); }
  to{ opacity:1; transform:translateY(0); }
}

.grid{ display:grid; gap:16px; }
.grid-2{ grid-template-columns:repeat(2, 1fr); }
.grid-3{ grid-template-columns:repeat(3, 1fr); }
.grid-4{ grid-template-columns:repeat(4, 1fr); }
@media (max-width: 900px){
  .grid-2, .grid-3, .grid-4{ grid-template-columns:1fr 1fr; }
}
@media (max-width: 560px){
  .grid-2, .grid-3, .grid-4{ grid-template-columns:1fr; }
}

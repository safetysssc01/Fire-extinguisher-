/* ============================================================
   RESET & BASE
   ============================================================ */
* { margin: 0; padding: 0; box-sizing: border-box; }

body {
    background: linear-gradient(135deg, #e8f1f8 0%, #d4e5f0 100%);
    font-family: 'Inter', 'Sarabun', sans-serif;
    padding: 24px 20px;
    color: #1e293b;
    min-height: 100vh;
    overflow-x: clip;
}

.main-container { max-width: 1440px; margin: 0 auto; width: 100%; }

/* ============================================================
   TABS
   ============================================================ */
.tabs {
    display: flex;
    gap: 12px;
    margin-bottom: 28px;
    flex-wrap: wrap;
    background: rgba(255, 255, 255, 0.85);
    backdrop-filter: blur(20px);
    padding: 8px 16px;
    border-radius: 80px;
    border: 1px solid rgba(59, 130, 246, 0.2);
    width: fit-content;
    box-shadow: 0 4px 20px rgba(30, 58, 95, 0.08);
}

.tab-btn {
    background: transparent;
    border: none;
    padding: 12px 28px;
    border-radius: 60px;
    font-weight: 700;
    font-size: 0.95rem;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 10px;
    transition: all 0.3s ease;
    color: #475569;
    font-family: inherit;
}

.tab-btn.active {
    background: linear-gradient(125deg, #1fb0f3, #60c5f5);
    color: #ffffff;
    box-shadow: 0 8px 20px rgba(31, 176, 243, 0.35);
}

.tab-pane { display: none; animation: fadeIn 0.4s ease; }
.tab-pane.active-pane { display: block; }

@keyframes fadeIn {
    from { opacity: 0; transform: translateY(15px); }
    to { opacity: 1; transform: translateY(0); }
}

/* ============================================================
   DASHBOARD HEADER
   ============================================================ */
.dashboard-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    margin-bottom: 28px;
    gap: 20px;
}

.title-section h1 {
    font-size: 1.9rem;
    font-weight: 800;
    background: linear-gradient(135deg, #1e40af, #3b82f6);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
}

.title-section p { color: #64748b; font-size: 0.85rem; margin-top: 4px; }

.action-buttons { display: flex; gap: 12px; flex-wrap: wrap; }

.btn-primary {
    background: linear-gradient(105deg, #3b82f6, #60a5fa);
    border: none;
    padding: 12px 24px;
    border-radius: 60px;
    font-weight: 700;
    color: white;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 10px;
    box-shadow: 0 4px 15px rgba(59, 130, 246, 0.35);
    transition: transform 0.2s;
    font-family: inherit;
    font-size: 0.9rem;
}
.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(59, 130, 246, 0.45); }
.btn-primary:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

.btn-outline {
    background: #ffffff;
    border: 1px solid #93c5fd;
    padding: 12px 24px;
    border-radius: 60px;
    font-weight: 600;
    color: #1e40af;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 10px;
    transition: all 0.2s ease;
    font-family: inherit;
    font-size: 0.9rem;
}
.btn-outline:hover { background: #eff6ff; border-color: #3b82f6; color: #1e3a8a; }

/* ============================================================
   STATS
   ============================================================ */
.stats-row {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 20px;
    margin-bottom: 28px;
}
.stats-row.stats-row-5 { grid-template-columns: repeat(5, minmax(0, 1fr)); }

.stat-card {
    background: #ffffff;
    border-radius: 24px;
    padding: 20px;
    border: 1px solid #e2e8f0;
    text-align: center;
    transition: all 0.2s;
    box-shadow: 0 2px 12px rgba(30, 58, 95, 0.06);
}
.stat-card:hover { transform: translateY(-4px); box-shadow: 0 8px 24px rgba(30, 58, 95, 0.12); }
.stat-icon { font-size: 2.2rem; margin-bottom: 8px; color: #3b82f6; }
.stat-value { font-size: 2rem; font-weight: 800; margin-top: 6px; color: #1e293b; }
.stat-label { color: #64748b; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 1px; margin-top: 4px; }

.stat-card.danger { background: linear-gradient(135deg, #fee2e2, #fecaca); border-color: #fca5a5; }
.stat-card.danger .stat-icon { color: #dc2626; }
.stat-card.danger .stat-value { color: #991b1b; }
.stat-card.danger .stat-label { color: #b91c1c; }

.stat-card.warning { background: linear-gradient(135deg, #fef3c7, #fde68a); border-color: #fcd34d; }
.stat-card.warning .stat-icon { color: #d97706; }
.stat-card.warning .stat-value { color: #92400e; }
.stat-card.warning .stat-label { color: #b45309; }

/* ============================================================
   CHARTS
   ============================================================ */
.charts-row { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 20px; margin-bottom: 28px; }
.chart-card { background: #ffffff; border-radius: 24px; padding: 20px; border: 1px solid #e2e8f0; min-width: 0; box-shadow: 0 2px 12px rgba(30, 58, 95, 0.06); }
.chart-title { font-size: 1rem; font-weight: 600; margin-bottom: 14px; display: flex; align-items: center; gap: 10px; color: #1e40af; }
canvas { max-height: 240px; width: 100%; }

/* ============================================================
   FILTER BAR
   ============================================================ */
.filter-bar {
    display: flex; flex-wrap: wrap; gap: 12px;
    background: #ffffff; padding: 14px 20px; border-radius: 80px;
    margin-bottom: 20px; align-items: center; justify-content: space-between;
    border: 1px solid #e2e8f0; box-shadow: 0 2px 12px rgba(30, 58, 95, 0.06);
}

.filter-group { display: flex; gap: 10px; flex-wrap: wrap; flex: 1; }

.filter-group input,
.filter-group select {
    background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 60px;
    padding: 10px 18px; color: #1e293b; min-width: 140px;
    font-size: 0.85rem; font-family: inherit;
}

.filter-group input:focus,
.filter-group select:focus {
    outline: none; border-color: #3b82f6; background: #ffffff;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.reset-btn {
    background: #f1f5f9; border: 1px solid #cbd5e1; border-radius: 40px;
    padding: 8px 20px; color: #475569; cursor: pointer;
    display: flex; align-items: center; gap: 8px;
    font-size: 0.85rem; font-weight: 600; transition: 0.2s; font-family: inherit;
}
.reset-btn:hover { background: #e2e8f0; }

/* ============================================================
   TABLE
   ============================================================ */
.table-wrapper {
    background: #ffffff; border-radius: 24px; padding: 20px;
    border: 1px solid #e2e8f0; display: none; box-shadow: 0 2px 12px rgba(30, 58, 95, 0.06);
}
.table-wrapper.show-table { display: block; }

.table-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; flex-wrap: wrap; gap: 12px; }
.table-header h3 { color: #1e40af; font-size: 1.1rem; }
.record-count { color: #64748b; font-size: 0.8rem; }

.table-container { width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch; }
table { width: 100%; min-width: 800px; border-collapse: collapse; }

th {
    text-align: left; padding: 14px 12px; color: #1e40af;
    font-weight: 700; border-bottom: 2px solid #dbeafe;
    white-space: nowrap; font-size: 0.8rem; text-transform: uppercase;
    background: #f0f9ff;
}

td {
    padding: 12px; border-bottom: 1px solid #e2e8f0;
    color: #334155; white-space: nowrap; font-size: 0.85rem;
}

tr:hover td { background: #f8fafc; }

.badge-status {
    background: #10b981; padding: 4px 12px; border-radius: 60px;
    font-size: 0.7rem; font-weight: 700; display: inline-block;
    white-space: nowrap; color: #ffffff;
}

.expire-badge {
    display: inline-block; padding: 2px 8px; border-radius: 4px;
    font-size: 0.65rem; font-weight: bold; margin-left: 6px;
    vertical-align: middle; white-space: nowrap;
}
.expire-badge.expired { background: #dc2626; color: #fff; animation: pulse 1.5s infinite; }
.expire-badge.warning { background: #f59e0b; color: #fff; }

@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.55; } }

.action-icon {
    background: none; border: none; font-size: 1rem;
    margin: 0 4px; cursor: pointer; transition: all 0.2s ease;
}
.action-icon.viewBtn { color: #06b6d4; }
.action-icon.viewBtn:hover { color: #0891b2; transform: scale(1.15); }
.action-icon.updateBtn { color: #f59e0b; }
.action-icon.updateBtn:hover { color: #d97706; transform: scale(1.15); }

/* ============================================================
   MODAL
   ============================================================ */
.modal {
    position: fixed; top: 0; left: 0; width: 100%; height: 100%;
    background: rgba(15, 23, 42, 0.6); backdrop-filter: blur(8px);
    display: flex; align-items: center; justify-content: center;
    visibility: hidden; opacity: 0; transition: 0.2s; z-index: 1200;
}
.modal.active { visibility: visible; opacity: 1; }

.modal-content {
    background: #ffffff; border-radius: 32px; max-width: 750px; width: 90%;
    padding: 28px; border: 2px solid #dbeafe; max-height: 85vh; overflow-y: auto;
    box-shadow: 0 20px 60px rgba(30, 58, 95, 0.3);
}
.modal-content h3 {
    margin-bottom: 20px; font-size: 1.4rem; color: #1e40af;
    display: flex; align-items: center; gap: 10px;
}

.form-row { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 16px; margin: 20px 0; }
.form-field { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.form-field label { font-size: 0.75rem; font-weight: 600; color: #475569; }

.form-field input,
.form-field select {
    background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 40px;
    padding: 10px 16px; color: #1e293b; font-size: 0.85rem;
    font-family: inherit; transition: all 0.2s;
    width: 100%;
    box-sizing: border-box;
}
.form-field input:focus,
.form-field select:focus {
    outline: none; border-color: #3b82f6; background: #ffffff;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}
.form-field input[readonly] { background: #f1f5f9; color: #64748b; cursor: default; }

.modal-buttons { display: flex; justify-content: flex-end; gap: 12px; margin-top: 16px; }
.btn-cancel {
    background: #f1f5f9; border: 1px solid #cbd5e1; border-radius: 40px;
    padding: 10px 24px; color: #475569; cursor: pointer;
    font-weight: 600; font-family: inherit; font-size: 0.9rem;
}
.btn-cancel:hover { background: #e2e8f0; }

/* ============================================================
   MODAL SECTIONS
   ============================================================ */
.form-section-title {
    font-size: 1rem; font-weight: 700; color: #1e40af;
    padding: 10px 16px; background: #eff6ff; border-left: 5px solid #3b82f6;
    border-radius: 8px; margin: 16px 0 12px 0;
    display: flex; align-items: center; gap: 8px;
}
.form-section-title.editable { background: #fef3c7; border-left-color: #f59e0b; color: #92400e; }
.editable-row { background: #fffbeb; padding: 16px; border-radius: 16px; border: 1px dashed #fcd34d; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 16px; }
.editable-row .form-field label { color: #92400e; }
.editable-row .form-field input,
.editable-row .form-field select { background: #ffffff; border-color: #fcd34d; }
.editable-row .form-field input:focus,
.editable-row .form-field select:focus { border-color: #f59e0b; box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.15); }

/* ============================================================
   VIEW TANK PANE
   ============================================================ */
.view-tank-container {
    background: #dbeafe; padding: 22px 26px; border-radius: 8px;
    max-width: 900px; width: 100%; margin: 20px auto;
    font-family: 'Sarabun', 'Inter', sans-serif; color: #1e3a5f;
    box-shadow: 0 6px 32px rgba(30, 58, 95, 0.25);
    border: 2px solid #1e3a5f; overflow: hidden; box-sizing: border-box;
}

.vt-header { display: grid; grid-template-columns: 120px minmax(0, 1fr) 34px; gap: 14px; align-items: start; margin-bottom: 18px; padding-bottom: 14px; border-bottom: 3px solid #1e3a5f; width: 100%; }
.vt-brand { background: #1e40af; color: #fff; padding: 8px 6px; border-radius: 4px; text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; font-size: 0.5rem; font-weight: 800; line-height: 1.15; border: 2px solid #fff; box-shadow: 0 0 0 2px #1e40af; min-height: 62px; word-break: break-word; }
.vt-brand i { font-size: 1.1rem; color: #FFD700; }
.vt-header-center { padding-top: 0; min-width: 0; overflow: hidden; }
.vt-title { background: #1e3a5f; color: #fff; padding: 8px 20px; border-radius: 4px; font-size: 1.5rem; margin-bottom: 10px; display: block; width: 100%; font-weight: 800; letter-spacing: 0.5px; box-sizing: border-box; text-align: center; }

.vt-id-row { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; min-width: 0; }
.vt-id-row label { font-weight: 800; font-size: 1.7rem; color: #1e3a5f; min-width: 40px; }
.vt-id-value { background: #cbd5e1; border-radius: 4px; padding: 4px 20px; font-size: 1.15rem; font-weight: 800; color: #1e3a5f; min-width: 140px; text-align: center; border: 1px solid #94a3b8; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.vt-close { background: #dc2626; color: #fff; border: none; border-radius: 50%; width: 34px; height: 34px; cursor: pointer; font-size: 0.95rem; flex-shrink: 0; }
.vt-close:hover { background: #b91c1c; transform: scale(1.05); }

.vt-body { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; width: 100%; align-items: start; }
.vt-col-left, .vt-col-right { min-width: 0; max-width: 100%; }

.vt-section { background: #f0f9ff; border-radius: 6px; padding: 12px 14px; margin-bottom: 12px; border: 1px solid #93c5fd; display: flex; flex-direction: column; gap: 8px; }
.vt-section-title { background: #1e40af; color: #fff; padding: 6px 14px; border-radius: 4px; font-size: 0.95rem; margin-bottom: 10px; display: inline-block; font-weight: 800; word-break: break-word; }
.vt-section-title-dark { color: #1e40af; font-size: 1.35rem; margin-bottom: 8px; font-weight: 800; }

.vt-info-list { display: flex; flex-direction: column; gap: 6px; }
.vt-info-row { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); gap: 8px; align-items: center; margin-bottom: 5px; }
.vt-label { font-weight: 700; font-size: 0.85rem; color: #1e3a5f; }
.vt-value { background: #cbd5e1; padding: 6px 10px; border-radius: 4px; font-size: 0.78rem; min-height: 28px; display: flex; align-items: center; justify-content: center; color: #1e3a5f; border: 1px solid #94a3b8; text-align: center; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; }
.vt-note { font-size: 0.8rem; color: #1e3a5f; line-height: 1.5; margin-bottom: 10px; padding-left: 10px; border-left: 4px solid #1e40af; font-weight: 600; }

.vt-table-wrap { width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch; }
.vt-table { width: 100%; min-width: 280px; border-collapse: separate; border-spacing: 2px; }
.vt-table th { background: #93a8f4; color: #1e3a5f; padding: 4px 2px; font-size: 0.6rem; font-weight: 800; border-radius: 3px; text-align: center; white-space: nowrap; }
.vt-table td { background: #e0e7ff; padding: 4px 2px; font-size: 0.58rem; border-radius: 3px; text-align: center; color: #1e3a5f; border: 1px solid #c7d2fe; white-space: nowrap; height: 22px; }
.vt-table td.pass { background: #a7f3d0 !important; color: #065f46 !important; font-weight: 800; }
.vt-table td.fail { background: #fecaca !important; color: #991b1b !important; font-weight: 800; }

.vt-photo-wrap { display: flex; justify-content: center; margin-top: 12px; width: 100%; padding: 12px 0; }
.vt-photo { width: 180px; height: 220px; background: #e0e7ff; border: 3px solid #1e3a5f; border-radius: 90px 90px 12px 12px; display: flex; align-items: center; justify-content: center; color: #94a3b8; font-size: 4rem; overflow: hidden; flex-shrink: 0; }
.vt-photo img { width: 100%; height: 100%; object-fit: cover; cursor: zoom-in; transition: transform 0.2s; }
.vt-photo img:hover { transform: scale(1.05); }

.vt-checklist { display: flex; flex-direction: column; gap: 5px; }
.vt-check-row { display: grid; grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr); gap: 8px; align-items: center; }
.vt-check-row > span:first-child { font-size: 0.76rem; color: #1e3a5f; padding: 3px 0; font-weight: 600; line-height: 1.3; }
.vt-check-value { background: #cbd5e1; padding: 5px 8px; border-radius: 4px; font-size: 0.76rem; text-align: center; color: #1e3a5f; min-height: 26px; display: flex; align-items: center; justify-content: center; border: 1px solid #94a3b8; font-weight: 700; }
.vt-check-value.pass { background: #a7f3d0; color: #065f46; border-color: #10b981; }
.vt-check-value.fail { background: #fecaca; color: #991b1b; border-color: #dc2626; }

.vt-inspector-row { display: grid; grid-template-columns: 1fr 1.5fr; gap: 10px; align-items: center; background: #93c5fd; padding: 10px 14px; border-radius: 6px; margin-top: 10px; border: 2px solid #1e40af; }
.vt-inspector-label { font-size: 1.25rem; font-weight: 800; color: #1e3a5f; text-align: center; }
.vt-inspector-value { background: #fff; padding: 6px 14px; border: 2px solid #1e3a5f; border-radius: 4px; font-size: 0.9rem; text-align: center; min-height: 34px; display: flex; align-items: center; justify-content: center; color: #1e3a5f; font-weight: 800; }

.vt-footer { display: flex; justify-content: flex-end; gap: 10px; margin-top: 14px; padding-top: 12px; border-top: 2px solid #93c5fd; flex-wrap: wrap; }
.vt-btn { padding: 8px 20px; border-radius: 6px; border: none; font-size: 0.85rem; font-weight: 800; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; transition: all 0.2s; font-family: inherit; }
.vt-btn-primary { background: #1e40af; color: #fff; }
.vt-btn-primary:hover { background: #1e3a5f; transform: translateY(-2px); }
.vt-btn-secondary { background: #cbd5e1; color: #1e3a5f; }
.vt-btn-secondary:hover { background: #94a3b8; }

/* ============================================================
   IMAGE FULLSCREEN & UPLOAD
   ============================================================ */
.image-fullscreen { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0, 0, 0, 0.95); display: none; align-items: center; justify-content: center; z-index: 2000; cursor: zoom-out; padding: 20px; }
.image-fullscreen.active { display: flex; }
.image-fullscreen img { max-width: 100%; max-height: 100%; object-fit: contain; border-radius: 8px; }
.image-fullscreen .close-btn { position: absolute; top: 20px; right: 20px; background: #dc2626; color: white; border: none; width: 44px; height: 44px; border-radius: 50%; font-size: 1.3rem; cursor: pointer; display: flex; align-items: center; justify-content: center; }

.image-upload-box { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; background: #f8fafc; border: 2px dashed #93c5fd; border-radius: 20px; padding: 20px; cursor: pointer; transition: all 0.2s; min-height: 140px; text-align: center; position: relative; overflow: hidden; }
.image-upload-box:hover { background: #eff6ff; border-color: #3b82f6; }
.image-upload-box i { font-size: 2rem; color: #3b82f6; }
.image-upload-box span { font-size: 0.85rem; font-weight: 600; color: #1e40af; }
.image-upload-box small { font-size: 0.7rem; color: #64748b; }
.image-upload-box img { max-width: 100%; max-height: 200px; object-fit: contain; border-radius: 12px; }
.image-upload-box.has-image { border-style: solid; border-color: #10b981; background: #ecfdf5; padding: 8px; }
.image-upload-box .remove-img-btn { position: absolute; top: 8px; right: 8px; background: #dc2626; color: #fff; border: none; width: 30px; height: 30px; border-radius: 50%; cursor: pointer; font-size: 0.9rem; display: flex; align-items: center; justify-content: center; z-index: 10; }
.image-upload-box .remove-img-btn:hover { background: #b91c1c; transform: scale(1.1); }

/* ============================================================
   TANK CARD LIST
   ============================================================ */
.card-list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
    gap: 14px;
}

.tank-card {
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-left: 6px solid #10b981;
    border-radius: 18px;
    padding: 16px 18px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    cursor: pointer;
    box-shadow: 0 2px 12px rgba(30, 58, 95, 0.06);
    transition: transform 0.2s, box-shadow 0.2s;
}
.tank-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 24px rgba(30, 58, 95, 0.14);
}
.tank-card.status-active  { border-left-color: #10b981; }
.tank-card.status-warning { border-left-color: #f59e0b; background: #fffbeb; }
.tank-card.status-expired { border-left-color: #dc2626; background: #fef2f2; }

.tank-info { flex: 1; min-width: 0; }

.tank-id {
    font-size: 1.05rem;
    font-weight: 800;
    color: #1e40af;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 6px;
}

.tank-type {
    font-size: 0.72rem;
    font-weight: 700;
    padding: 3px 10px;
    border-radius: 60px;
}

.tank-location {
    font-size: 0.82rem;
    color: #64748b;
    line-height: 1.5;
    display: flex;
    gap: 6px;
    align-items: flex-start;
}
.tank-location i { color: #3b82f6; margin-top: 3px; }

.tank-action {
    color: #93c5fd;
    font-size: 1.1rem;
    flex-shrink: 0;
}
.tank-card:hover .tank-action { color: #3b82f6; }

/* ============================================================
   RESPONSIVE (MOBILE MODERN)
   ============================================================ */
@media (max-width: 1100px) {
    .vt-body { grid-template-columns: 1fr; }
}

@media (max-width: 900px) {
    .charts-row { grid-template-columns: 1fr; }
    .stats-row.stats-row-5 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}

@media (max-width: 768px) {
    body { padding: 16px 12px; }

    .tabs { width: 100%; justify-content: center; gap: 8px; padding: 6px 10px; }
    .tab-btn { padding: 8px 14px; font-size: 0.8rem; gap: 6px; }

    /* Stats Scroll มือถือ */
    .stats-row {
        display: flex !important;
        overflow-x: auto;
        gap: 12px !important;
        padding-bottom: 8px;
        scroll-snap-type: x mandatory;
        scrollbar-width: none;
    }
    .stats-row::-webkit-scrollbar { display: none; }

    .stat-card {
        flex: 0 0 130px;
        padding: 12px 8px !important;
        border-radius: 16px !important;
        scroll-snap-align: start;
    }
    .stat-icon { font-size: 1.5rem !important; margin-bottom: 4px; }
    .stat-value { font-size: 1.3rem !important; }
    .stat-label { font-size: 0.6rem !important; }

    .dashboard-header { flex-direction: column !important; align-items: stretch !important; gap: 12px !important; }
    .title-section h1 { font-size: 1.3rem !important; text-align: center !important; }
    .action-buttons { justify-content: center !important; }
    .action-buttons button, .btn-primary, .btn-outline { padding: 8px 14px !important; font-size: 0.7rem !important; }

    .filter-bar { padding: 12px !important; border-radius: 20px !important; flex-direction: column !important; align-items: stretch !important; }
    .filter-group { flex-direction: column !important; }
    .filter-group input, .filter-group select { width: 100% !important; }

    /* Charts */
    canvas { max-height: 200px; }

    /* Table Mobile */
    .table-wrapper { padding: 12px !important; border-radius: 18px !important; }
    table {
        width: 100% !important;
        min-width: 100% !important;
        table-layout: auto;
    }
    th, td {
        padding: 8px 4px !important;
        font-size: 0.75rem !important;
        white-space: normal;
        word-break: break-word;
    }

    table th:nth-child(2), table td:nth-child(2),
    table th:nth-child(3), table td:nth-child(3),
    table th:nth-child(5), table td:nth-child(5),
    table th:nth-child(6), table td:nth-child(6),
    table th:nth-child(8), table td:nth-child(8) {
        display: none !important;
    }

    table th:nth-child(1), table td:nth-child(1) { width: 25% !important; text-align: left; }
    table th:nth-child(4), table td:nth-child(4) { width: 50% !important; text-align: left; }
    table th:nth-child(7), table td:nth-child(7) { width: 25% !important; text-align: center; }
    table td:nth-child(1) a { display: block; padding: 4px 0; font-weight: 800; color: #1e40af; }

    /* Modal Bottom Sheet */
    .modal { align-items: flex-end !important; padding: 0 !important; }
    .modal-content {
        border-radius: 24px 24px 0 0 !important;
        max-height: 92vh !important;
        width: 100% !important;
        max-width: 100% !important;
        padding: 24px 20px 0 20px !important;
        margin: 0 !important;
        display: flex;
        flex-direction: column;
    }
    .modal-content h3 { font-size: 1.1rem !important; justify-content: center; margin-bottom: 16px; }

    /* Form 1 Column */
    .form-row, .editable-row {
        display: flex !important;
        flex-direction: column !important;
        gap: 14px !important;
        margin: 0 0 20px 0 !important;
        padding: 16px !important;
        width: 100% !important;
        box-sizing: border-box !important;
    }
    .editable-row {
        background: #fffbeb !important;
        border: 1.5px dashed #fcd34d !important;
        border-radius: 16px !important;
    }

    .form-field { width: 100% !important; min-width: 0 !important; }
    .form-field label { font-size: 0.8rem !important; font-weight: 700 !important; color: #1e40af !important; margin-bottom: 4px !important; white-space: normal !important; }
    .form-field input, .form-field select {
        width: 100% !important;
        box-sizing: border-box !important;
        padding: 12px 16px !important;
        font-size: 0.9rem !important;
        border-radius: 12px !important;
        border: 1.5px solid #cbd5e1 !important;
        background: #f8fafc !important;
    }

    .form-section-title {
        font-size: 0.9rem !important;
        padding: 12px 16px !important;
        border-radius: 12px !important;
        margin: 10px 0 16px 0 !important;
    }

    /* Sticky Footer Modal */
    .modal-buttons {
        position: sticky;
        bottom: 0;
        background: #ffffff;
        padding: 16px 0 !important;
        margin-top: auto !important;
        display: flex !important;
        gap: 10px !important;
        width: 100% !important;
        box-shadow: 0 -4px 15px rgba(0,0,0,0.05);
        border-top: 1px solid #f1f5f9;
    }
    .modal-buttons button {
        flex: 1 !important;
        padding: 14px 0 !important;
        font-size: 0.95rem !important;
        border-radius: 12px !important;
        justify-content: center !important;
    }

    /* View Tank Mobile */
    .view-tank-container { padding: 14px !important; max-width: 100% !important; }
    .vt-header {
        grid-template-columns: minmax(0, 1fr) 40px !important;
        gap: 10px !important;
    }
    .vt-brand {
        grid-column: 1 / -1;
        grid-row: 2;
        padding: 6px !important;
        font-size: 0.5rem !important;
    }
    .vt-header-center { grid-column: 1; grid-row: 1; }
    .vt-close { grid-column: 2; grid-row: 1; }
    .vt-title { font-size: 1.1rem !important; padding: 8px 14px !important; }
    .vt-id-row label { font-size: 1.3rem !important; }
    .vt-id-value { font-size: 1rem !important; padding: 5px 14px !important; min-width: 110px !important; }
    .vt-body { grid-template-columns: 1fr !important; gap: 10px !important; }
    .vt-section { padding: 10px !important; }
    .vt-section-title { font-size: 0.9rem !important; padding: 5px 12px !important; }
    .vt-photo { width: 120px !important; height: 145px !important; font-size: 2.5rem !important; border-radius: 60px 60px 10px 10px !important; }
    .vt-footer { flex-direction: column !important; }
    .vt-btn { width: 100% !important; justify-content: center !important; }

    /* Touch targets — เฉพาะปุ่มที่ต้องการ */
    .tab-btn,
    .dash-btn,
    .tank-item-btn,
    .vt-btn,
    .reset-btn {
        min-height: 44px;
    }
    .vt-close {
        min-width: 34px;
        min-height: 34px;
    }
    .action-icon {
        padding: 8px !important;
        min-width: 36px;
        min-height: 36px;
    }
    .reset-btn, .filter-bar .btn-outline { width: 100% !important; justify-content: center !important; }
}

@media (max-width: 480px) {
    body { padding: 10px 8px !important; }
    .tab-btn { padding: 6px 10px !important; font-size: 0.7rem !important; }
    .stat-icon { font-size: 1.3rem !important; }
    .stat-value { font-size: 1.1rem !important; }
    .stat-label { font-size: 0.5rem !important; }
    canvas { max-height: 180px !important; }

    .view-tank-container { padding: 10px !important; }
    .vt-title { font-size: 0.9rem !important; padding: 6px 10px !important; }
    .vt-id-row { flex-direction: column !important; align-items: flex-start !important; gap: 6px !important; }
    .vt-id-row label { font-size: 1.1rem !important; }
    .vt-id-value { font-size: 0.9rem !important; padding: 4px 10px !important; min-width: 90px !important; }
    .vt-section { padding: 8px !important; }
    .vt-section-title { font-size: 0.8rem !important; padding: 5px 10px !important; }
    .vt-label { font-size: 0.7rem !important; }
    .vt-value { font-size: 0.68rem !important; padding: 5px 6px !important; }
    .vt-table th, .vt-table td { font-size: 0.58rem !important; padding: 4px 2px !important; height: 20px !important; }
    .vt-photo { width: 100px !important; height: 120px !important; font-size: 2rem !important; border-radius: 50px 50px 8px 8px !important; }
    .vt-inspector-label { font-size: 0.95rem !important; }
    .vt-inspector-value { font-size: 0.72rem !important; padding: 6px !important; }

    /* Card list */
    .card-list { grid-template-columns: 1fr; gap: 10px; }
    .tank-card { padding: 14px; border-radius: 14px; }
}

/* ============================================================
   SMALL PHONE (≈5 นิ้ว / กว้าง ≤ 400px)
   ============================================================ */
@media (max-width: 400px) {
    body { padding: 8px 6px !important; font-size: 13px; }

    /* Header */
    .dashboard-header { gap: 8px !important; margin-bottom: 14px; }
    .title-section h1,
    .title-section h2 { font-size: 1rem !important; line-height: 1.3; text-align: center; }
    .action-buttons { gap: 6px !important; }
    .action-buttons button,
    .btn-primary, .btn-outline {
        padding: 6px 10px !important;
        font-size: 0.68rem !important;
        gap: 5px !important;
        min-height: 36px !important;
    }

    /* Stats */
    .stats-row { gap: 8px !important; margin-bottom: 14px; }
    .stat-card { flex: 0 0 96px !important; padding: 8px 4px !important; border-radius: 12px !important; }
    .stat-icon  { font-size: 1.1rem !important; margin-bottom: 2px; }
    .stat-value { font-size: 1rem !important; margin-top: 2px; }
    .stat-label { font-size: 0.5rem !important; letter-spacing: 0; }

    /* Charts */
    .charts-row { gap: 10px; margin-bottom: 14px; }
    .chart-card { padding: 12px; border-radius: 16px; }
    .chart-title { font-size: 0.8rem; margin-bottom: 8px; }
    canvas { max-height: 150px !important; }

    /* Filter */
    .filter-bar { padding: 10px !important; gap: 8px !important; border-radius: 16px !important; }
    .filter-group { gap: 6px !important; }
    .filter-group input,
    .filter-group select {
        padding: 8px 12px !important;
        font-size: 0.78rem !important;
        min-width: 0;
        border-radius: 10px;
    }
    .reset-btn, .filter-bar .btn-outline {
        padding: 6px 12px !important;
        font-size: 0.72rem !important;
        min-height: 36px !important;
    }

    /* Card list */
    .table-header h3 { font-size: 0.85rem; }
    .record-count { font-size: 0.7rem; }
    .card-list { gap: 8px; }
    .tank-card { padding: 10px 12px; border-radius: 12px; border-left-width: 4px; }
    .tank-id { font-size: 0.85rem; gap: 5px; margin-bottom: 3px; }
    .tank-type { font-size: 0.6rem; padding: 2px 7px; }
    .tank-location { font-size: 0.7rem; line-height: 1.4; }
    .tank-action { font-size: 0.85rem; }
    .expire-badge { font-size: 0.55rem; padding: 1px 5px; margin-left: 2px; }

    /* Modal (Add / Edit) */
    .modal-content {
        padding: 16px 12px 0 12px !important;
        border-radius: 18px 18px 0 0 !important;
        max-height: 94vh !important;
    }
    .modal-content h3 { font-size: 0.95rem !important; margin-bottom: 10px !important; }

    .form-section-title {
        font-size: 0.75rem !important;
        padding: 8px 10px !important;
        margin: 6px 0 10px 0 !important;
        border-radius: 8px !important;
    }
    .form-row, .editable-row {
        gap: 10px !important;
        padding: 10px !important;
        margin-bottom: 12px !important;
    }
    .form-field label { font-size: 0.7rem !important; margin-bottom: 2px !important; }
    .form-field input,
    .form-field select {
        padding: 8px 10px !important;
        font-size: 0.8rem !important;
        border-radius: 8px !important;
        min-height: 36px;
    }
    .image-upload-box { min-height: 90px; padding: 10px; border-radius: 12px; }
    .image-upload-box i { font-size: 1.4rem; }
    .image-upload-box span { font-size: 0.75rem; }
    .image-upload-box small { font-size: 0.6rem; }
    .image-upload-box img { max-height: 120px; }

    .modal-buttons { padding: 10px 0 !important; gap: 8px !important; }
    .modal-buttons button {
        padding: 9px 0 !important;
        font-size: 0.8rem !important;
        border-radius: 8px !important;
        min-height: 38px !important;
    }

    /* View Tank */
    .view-tank-container { padding: 8px !important; margin: 6px auto; border-width: 1px; }
    .vt-header { gap: 6px !important; margin-bottom: 10px; padding-bottom: 8px; }
    .vt-title { font-size: 0.8rem !important; padding: 5px 8px !important; margin-bottom: 6px; }
    .vt-id-row label { font-size: 0.95rem !important; min-width: 0; }
    .vt-id-value { font-size: 0.8rem !important; padding: 3px 8px !important; min-width: 70px !important; }
    .vt-close { width: 32px !important; height: 32px !important; min-width: 32px !important; min-height: 32px !important; }

    .vt-section { padding: 8px !important; margin-bottom: 8px; }
    .vt-section-title { font-size: 0.72rem !important; padding: 4px 8px !important; margin-bottom: 6px; }
    .vt-section-title-dark { font-size: 0.95rem; }
    .vt-note { font-size: 0.65rem; line-height: 1.4; }

    .vt-info-row { gap: 6px; margin-bottom: 3px; }
    .vt-label { font-size: 0.65rem !important; }
    .vt-value { font-size: 0.62rem !important; padding: 4px 5px !important; min-height: 24px; }

    .vt-table th { font-size: 0.5rem !important; }
    .vt-table td { font-size: 0.5rem !important; height: 18px !important; }

    .vt-check-row { gap: 6px; }
    .vt-check-row > span:first-child { font-size: 0.64rem; }
    .vt-check-value { font-size: 0.64rem; padding: 3px 5px; min-height: 22px; }

    .vt-photo { width: 90px !important; height: 108px !important; border-width: 2px; }
    .vt-inspector-row { padding: 6px 8px; gap: 6px; }
    .vt-inspector-label { font-size: 0.8rem !important; }
    .vt-inspector-value { font-size: 0.68rem !important; padding: 4px !important; min-height: 28px; }

    .vt-footer { gap: 6px; margin-top: 8px; padding-top: 8px; }
    .vt-btn { padding: 8px 10px !important; font-size: 0.75rem !important; min-height: 38px !important; }

    /* Login */
    #loginOverlay > div { padding: 22px 16px !important; max-width: 320px !important; }
    #loginOverlay h2 { font-size: 1.2rem; }
    #loginOverlay input, #loginOverlay button { font-size: 0.9rem !important; padding: 10px !important; }
}

/* ============================================================
   PRINT
   ============================================================ */
@media print {
    body { background: white !important; padding: 0 !important; }
    .tabs,
    .vt-close,
    .vt-footer,
    .btn-outline,
    .btn-primary,
    .action-bar,
    .warning-glass,
    .stats-row,
    .charts-row,
    .filter-bar,
    .card-list,
    .dashboard-header,
    .table-wrapper { display: none !important; }
    .view-tank-container {
        box-shadow: none !important;
        border: none !important;
        margin: 0 !important;
        padding: 15mm !important;
        width: 210mm !important;
        max-width: 210mm !important;
        page-break-inside: avoid;
    }
    .tab-pane:not(.active-pane) { display: none !important; }
}

/* Safe area */
@supports (padding: max(0px)) {
    body {
        padding-left: max(20px, env(safe-area-inset-left));
        padding-right: max(20px, env(safe-area-inset-right));
    }
}

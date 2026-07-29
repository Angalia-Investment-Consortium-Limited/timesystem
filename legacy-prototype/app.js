/**
 * TISEZA TIME Dashboard - Premium Application Controller
 * Handles application state, mock data, role permissions, routing, and dynamic components.
 */

// --- GLOBAL MOCK DATA ---
const mockData = {
  investors: [
    { id: "INV-001", name: "Sino-Tanzania Industrial Park", country: "China", sector: "Manufacturing", region: "Dar es Salaam", committed: 120000000, realized: 95000000, progress: 79, status: "Active", officer: "John Mushi", jobs: 4200 },
    { id: "INV-002", name: "Kilombero Sugar expansion Project", country: "South Africa", sector: "Agriculture", region: "Morogoro", committed: 85000000, realized: 68000000, progress: 80, status: "Active", officer: "Sarah Mwita", jobs: 2800 },
    { id: "INV-003", name: "Kinyerezi III Gas Power Plant", country: "Tanzania", sector: "Energy", region: "Dar es Salaam", committed: 250000000, realized: 180000000, progress: 72, status: "Active", officer: "David Lyimo", jobs: 1200 },
    { id: "INV-004", name: "Ngorongoro Eco-Lodge Project", country: "United Kingdom", sector: "Tourism", region: "Arusha", committed: 45000000, realized: 45000000, progress: 100, status: "Completed", officer: "Grace Karia", jobs: 600 },
    { id: "INV-005", name: "Mwanza Gold Refinery", country: "India", sector: "Mining", region: "Mwanza", committed: 65000000, realized: 32000000, progress: 49, status: "Active", officer: "John Mushi", jobs: 950 },
    { id: "INV-006", name: "Tanga Cement Modernization", country: "Kenya", sector: "Manufacturing", region: "Tanga", committed: 50000000, realized: 12000000, progress: 24, status: "Suspended", officer: "David Lyimo", jobs: 450 },
    { id: "INV-007", name: "Mtwara Fertilizer plant", country: "United States", sector: "Manufacturing", region: "Mtwara", committed: 310000000, realized: 0, progress: 0, status: "Cancelled", officer: "Sarah Mwita", jobs: 0 },
    { id: "INV-008", name: "Dodoma ICT & Science Park", country: "Tanzania", sector: "Infrastructure", region: "Dodoma", committed: 95000000, realized: 38000000, progress: 40, status: "Active", officer: "Grace Karia", jobs: 1100 }
  ],
  
  projects: [
    { id: "PRJ-101", title: "Sino-Tanzania Tech Hub", investor: "Sino-Tanzania Industrial Park", sector: "Manufacturing", stage: "In Progress", budget: 45000000, realized: 38000000, risk: "Low", completion: 84 },
    { id: "PRJ-102", title: "Sugarcane Estate Expansion", investor: "Kilombero Sugar", sector: "Agriculture", stage: "Approved", budget: 30000000, realized: 15000000, risk: "Medium", completion: 50 },
    { id: "PRJ-103", title: "Gas Turbine Block B", investor: "Kinyerezi III", sector: "Energy", stage: "In Progress", budget: 120000000, realized: 80000000, risk: "Medium", completion: 66 },
    { id: "PRJ-104", title: "Luxury Safari Village", investor: "Ngorongoro Eco-Lodge", sector: "Tourism", stage: "Operational", budget: 45000000, realized: 45000000, risk: "Low", completion: 100 },
    { id: "PRJ-105", title: "Smelter Induction Furnaces", investor: "Mwanza Gold Refinery", sector: "Mining", stage: "Pipeline", budget: 25000000, realized: 2000000, risk: "High", completion: 8 },
    { id: "PRJ-106", title: "Tanga Clinker Unit 2", investor: "Tanga Cement", sector: "Manufacturing", stage: "Pipeline", budget: 50000000, realized: 12000000, risk: "High", completion: 24 }
  ],

  messages: [
    { id: "MSG-001", sender: "Sino-Tanzania Industrial Park", subject: "Customs clearance delay - Zone B", date: "Jul 18, 2026", excerpt: "Dear Commissioner, we are experiencing some challenges with port clearance for...", text: "Dear Commissioner,\n\nWe are experiencing some challenges with port clearance for our assembly machinery at Dar es Salaam Port (Zone B). We would appreciate TISEZA's intervention as per our investment incentive agreement.\n\nBest regards,\nMr. Chang, Director", status: "unread", category: "Inquiry" },
    { id: "MSG-002", sender: "Sarah Mwita (M&E Officer)", subject: "Risk Flag: Mwanza Gold Refinery", date: "Jul 17, 2026", excerpt: "Environmental impact evaluation has been flagged for review due to tailings dam...", text: "Hello,\n\nThe environmental impact evaluation for Mwanza Gold Refinery has been flagged by NEMC. Work has been slowed down. Recommend scheduling an emergency project review next Tuesday.\n\nRegards,\nSarah Mwita", status: "read", category: "Alert" },
    { id: "MSG-003", sender: "Kilombero Sugar Project", subject: "Q2 Employment & Investment report", date: "Jul 15, 2026", excerpt: "Please find attached our Q2 compliance and job generation figures for our sugar...", text: "Dear Team,\n\nPlease find attached our Q2 compliance and job generation figures for our Morogoro estate. We have onboarded 400 new local outgrowers.\n\nWarm regards,\nPeter Naude", status: "read", category: "Report" }
  ],

  regionStats: {
    "Dar es Salaam": { projects: 12, investment: 370000000, jobs: 5400, topSector: "Manufacturing" },
    "Morogoro": { projects: 4, investment: 85000000, jobs: 2800, topSector: "Agriculture" },
    "Arusha": { projects: 6, investment: 65000000, jobs: 950, topSector: "Tourism" },
    "Mwanza": { projects: 3, investment: 65000000, jobs: 950, topSector: "Mining" },
    "Tanga": { projects: 5, investment: 50000000, jobs: 450, topSector: "Manufacturing" },
    "Dodoma": { projects: 7, investment: 95000000, jobs: 1100, topSector: "Infrastructure" },
    "Mtwara": { projects: 2, investment: 310000000, jobs: 0, topSector: "Manufacturing" }
  },

  auditLogs: [
    { timestamp: "2026-07-19 01:10:45", user: "John Mushi (Sector Officer)", action: "Updated sino-tanzania progress to 79%", ip: "192.168.1.14" },
    { timestamp: "2026-07-19 00:45:12", user: "System Admin", action: "Approved API key generation for TRA portal", ip: "10.0.4.120" },
    { timestamp: "2026-07-18 23:30:00", user: "Grace Karia (M&E)", action: "Exported Q2 National Investment Report PDF", ip: "192.168.1.25" }
  ]
};

// --- APPLICATION STATE ---
let state = {
  currentRole: "executive",
  portalMode: "auth",
  currentTab: "executive",
  viewportSize: "desktop",
  filters: {
    year: "2026",
    region: "All",
    sector: "All",
    status: "All"
  },
  selectedInvestor: null,
  selectedProject: null,
  activeImportStep: 1,
  activeImportFile: null,
  selectedCommThread: "MSG-001",
  reportFields: ["name", "country", "sector", "region", "committed", "realized", "progress", "status"],
  gisSelectedRegion: "Dar es Salaam"
};

// --- ROLE DEFINITIONS ---
const rolePermissions = {
  executive: {
    name: "Executive Director",
    tabs: ["executive", "portfolio", "monitoring", "me", "analytics", "gis", "communication", "reports", "admin", "import"],
    desc: "Full oversight, read-only analytics, reports export, approvals"
  },
  me_officer: {
    name: "M&E Officer",
    tabs: ["executive", "portfolio", "monitoring", "me", "analytics", "reports", "import"],
    desc: "Manage projects, record progress, run performance matrices, import data"
  },
  sector_officer: {
    name: "Sector Officer (Manufacturing)",
    tabs: ["portfolio", "monitoring", "analytics", "reports"],
    desc: "Update specific sector portfolios and monitor timelines"
  },
  regional_officer: {
    name: "Regional Officer (Dar es Salaam)",
    tabs: ["portfolio", "monitoring", "gis", "reports"],
    desc: "Oversight of regional project list and map metrics"
  },
  comm_officer: {
    name: "Communications Officer",
    tabs: ["portfolio", "communication", "reports"],
    desc: "Engage investors, manage inbox, send announcements"
  },
  admin: {
    name: "System Administrator",
    tabs: ["executive", "portfolio", "monitoring", "admin", "import"],
    desc: "Manage users, inspect audit logs, system configurations"
  }
};

// --- INITIALIZATION ---
document.addEventListener("DOMContentLoaded", () => {
  setupDevToolbar();
  setupMobileSidebar();
  setupSidebarNavigation();
  setupHeaderEvents();
  setupGlobalFilters();
  setupInvestorPortfolio();
  setupProjectMonitoring();
  setupMEPage();
  setupGISMap();
  setupCommunicationCentre();
  setupReportBuilder();
  setupExcelImport();
  setupAdminPage();
  setupModals();
  
  // Render default dashboard state
  // applyRolePermissions(state.currentRole);
  // renderExecutiveDashboard();
});

// --- HELPER: SHOW TOAST ---
function showToast(title, message, type = "success") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  
  let icon = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" style="width:18px;height:18px;color:var(--tz-green);">
      <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>`;
  
  if (type === "warning") {
    icon = `
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" style="width:18px;height:18px;color:var(--warning);">
        <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
      </svg>`;
  } else if (type === "danger") {
    icon = `
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" style="width:18px;height:18px;color:var(--danger);">
        <path stroke-linecap="round" stroke-linejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>`;
  }
  
  toast.innerHTML = `
    ${icon}
    <div class="toast-content">
      <div class="toast-title">${title}</div>
      <div class="toast-msg">${message}</div>
    </div>
    <button class="toast-close" onclick="this.parentElement.remove()">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" style="width:14px;height:14px;"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
    </button>
  `;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 4000);
}

// --- SETUP: DEVELOPER PREVIEW TOOLBAR ---
function setupDevToolbar() {
  const roleSelect = document.getElementById("dev-role-select");
  if (roleSelect) {
    roleSelect.addEventListener("change", (e) => {
      state.currentRole = e.target.value;
      applyRolePermissions(state.currentRole);
      showToast("Role Switched", `Now viewing as ${rolePermissions[state.currentRole].name}`, "info");
    });
  }
}

// --- SETUP: MOBILE SIDEBAR DRAWER TOGGLE ---
function setupMobileSidebar() {
  const hamburger = document.querySelector(".hamburger-menu");
  const sidebars = document.querySelectorAll("aside.sidebar");
  const appContainer = document.getElementById("app-container");

  if (hamburger && sidebar && appContainer) {
    // Toggle sidebar on hamburger click
    hamburger.addEventListener("click", (e) => {
      e.stopPropagation();
      sidebar.classList.toggle("open");
      appContainer.classList.toggle("sidebar-open");
    });

    // Close sidebar when clicking outside on the backdrop overlay
    document.addEventListener("click", (e) => {
      if (sidebar.classList.contains("open")) {
        if (!sidebar.contains(e.target) && !hamburger.contains(e.target)) {
          sidebar.classList.remove("open");
          appContainer.classList.remove("sidebar-open");
        }
      }
    });
  }
}


// --- AUTHENTICATION & PORTAL MANAGEMENT ---
function showAuthScreen(screenId) {
  document.querySelectorAll('.auth-page').forEach(page => {
    page.classList.remove('active');
  });
  document.getElementById(screenId).classList.add('active');
}

function handleLogin(e, mode) {
  e.preventDefault();
  state.portalMode = mode;
  
  document.getElementById('auth-container').classList.remove('active');
  document.getElementById('app-container').style.display = 'flex';
  
  if (mode === 'internal') {
    document.getElementById('sidebar-internal').style.display = 'flex';
    document.getElementById('sidebar-investor').style.display = 'none';
    
    // Default staff view
    state.currentRole = 'executive';
    applyRolePermissions('executive');
    
    // Show dev toolbar for staff if hidden
    const toolbar = document.getElementById('dev-toolbar');
    if(toolbar) toolbar.style.display = 'flex';
  } else if (mode === 'investor') {
    document.getElementById('sidebar-internal').style.display = 'none';
    document.getElementById('sidebar-investor').style.display = 'flex';
    
    // Hide dev toolbar for investor portal illusion
    const toolbar = document.getElementById('dev-toolbar');
    if(toolbar) toolbar.style.display = 'none';
    
    switchTab('inv-home');
  }
}

function handleLogout() {
  state.portalMode = 'auth';
  document.getElementById('app-container').style.display = 'none';
  document.getElementById('auth-container').classList.add('active');
  showAuthScreen('screen-landing');
  
  const toolbar = document.getElementById('dev-toolbar');
  if(toolbar) toolbar.style.display = 'flex';
}

// --- ROLE ACCESS CONTROL ---
function applyRolePermissions(role) {
  const perm = rolePermissions[role];
  
  // Update sidebar profile card
  document.getElementById("profile-name").innerText = perm.name;
  document.getElementById("profile-role-text").innerText = perm.desc;
  
  // Hide all sidebar links by default, then show allowed ones
  const sidebarItems = document.querySelectorAll(".sidebar-menu .menu-item");
  let firstAllowedTab = null;
  
  sidebarItems.forEach(item => {
    const tabId = item.dataset.tab;
    if (perm.tabs.includes(tabId)) {
      item.style.display = "block";
      if (!firstAllowedTab) firstAllowedTab = tabId;
    } else {
      item.style.display = "none";
    }
  });

  // Switch to the first allowed tab if the current one is not permitted
  if (!perm.tabs.includes(state.currentTab)) {
    switchTab(firstAllowedTab);
  } else {
    switchTab(state.currentTab);
  }
}

// --- TAB ROUTER ---
function setupSidebarNavigation() {
  const sidebarLinks = document.querySelectorAll(".sidebar-menu .menu-item");
  sidebarLinks.forEach(item => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      const tabId = item.dataset.tab;
      switchTab(tabId);
    });
  });
}

function switchTab(tabId) {
  state.currentTab = tabId;
  
  // Close mobile sidebar on tab change
  const sidebars = document.querySelectorAll("aside.sidebar");
  const appContainer = document.getElementById("app-container");
  if (sidebars.length > 0 && appContainer) {
    sidebars.forEach(s => s.classList.remove("open"));
    appContainer.classList.remove("sidebar-open");
  }
  
  // Update active sidebar item styling
  const sidebarLinks = document.querySelectorAll(".sidebar-menu .menu-item");
  sidebarLinks.forEach(link => {
    if (link.dataset.tab === tabId) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  // Hide all screens, show active screen
  const screens = document.querySelectorAll(".page-container");
  screens.forEach(screen => {
    if (screen.id === `screen-${tabId}`) {
      screen.classList.add("active");
    } else {
      screen.classList.remove("active");
    }
  });

  // Trigger screen-specific renderings
  if (tabId === "executive") renderExecutiveDashboard();
  if (tabId === "portfolio") renderPortfolioTable();
  if (tabId === "monitoring") renderProjectMonitoring();
  if (tabId === "me") renderMEPage();
  if (tabId === "analytics") renderAnalyticsCharts();
  if (tabId === "gis") renderGISPanel();
  if (tabId === "communication") renderCommunicationInbox();
  if (tabId === "reports") renderReportBuilder();
  if (tabId === "admin") renderAdminLogs();
  if (tabId === "alerts") renderAlerts();
  if (tabId === "investor-portal") renderInvestorPortal();
}

// --- GLOBAL FILTERS & SEARCH ---
function setupHeaderEvents() {
  const searchInput = document.getElementById("header-search");
  searchInput.addEventListener("input", (e) => {
    const val = e.target.value.toLowerCase();
    if (state.currentTab === "portfolio") {
      renderPortfolioTable(val);
    } else if (state.currentTab === "monitoring") {
      renderProjectMonitoring(val);
    }
  });
}

function setupGlobalFilters() {
  const filterYear = document.getElementById("filter-year");
  const filterRegion = document.getElementById("filter-region");
  const filterSector = document.getElementById("filter-sector");

  const handler = () => {
    state.filters.year = filterYear.value;
    state.filters.region = filterRegion.value;
    state.filters.sector = filterSector.value;
    
    showToast("Filters Applied", "Recalculating dashboard statistics...", "info");
    
    // Refresh active views
    if (state.currentTab === "executive") renderExecutiveDashboard();
    if (state.currentTab === "portfolio") renderPortfolioTable();
    if (state.currentTab === "analytics") renderAnalyticsCharts();
  };

  filterYear.addEventListener("change", handler);
  filterRegion.addEventListener("change", handler);
  filterSector.addEventListener("change", handler);
}

// --- SCREEN 1: EXECUTIVE DASHBOARD ---
function renderExecutiveDashboard() {
  // Filter datasets based on global filters
  let filteredInvestors = mockData.investors.filter(inv => {
    if (state.filters.region !== "All" && inv.region !== state.filters.region) return false;
    if (state.filters.sector !== "All" && inv.sector !== state.filters.sector) return false;
    return true;
  });

  // Recalculate KPIs
  const totalCommit = filteredInvestors.reduce((sum, inv) => sum + inv.committed, 0);
  const totalRealized = filteredInvestors.reduce((sum, inv) => sum + inv.realized, 0);
  const jobsCreated = filteredInvestors.reduce((sum, inv) => sum + inv.jobs, 0);
  const realizedPercent = totalCommit > 0 ? Math.round((totalRealized / totalCommit) * 100) : 0;
  
  const activeCount = filteredInvestors.filter(inv => inv.status === "Active").length;
  const completedCount = filteredInvestors.filter(inv => inv.status === "Completed").length;
  const suspendedCount = filteredInvestors.filter(inv => inv.status === "Suspended").length;

  // Set DOM text
  document.getElementById("kpi-total-investors").innerText = filteredInvestors.length;
  document.getElementById("kpi-committed-investment").innerText = `$${(totalCommit / 1000000).toFixed(1)}M`;
  document.getElementById("kpi-realized-investment").innerText = `$${(totalRealized / 1000000).toFixed(1)}M`;
  document.getElementById("kpi-realization-rate").innerText = `${realizedPercent}%`;
  document.getElementById("kpi-jobs-created").innerText = jobsCreated.toLocaleString();
  document.getElementById("kpi-active-projects").innerText = activeCount;
  document.getElementById("kpi-completed-projects").innerText = completedCount;
  document.getElementById("kpi-suspended-projects").innerText = suspendedCount;

  // Render recent reviews
  const reviewsContainer = document.getElementById("dashboard-reviews-list");
  reviewsContainer.innerHTML = mockData.projects.slice(0, 3).map(p => `
    <div style="display:flex; justify-content:space-between; align-items:center; padding:10px; background:var(--slate-50); border-radius:var(--radius-sm); border-left:4px solid ${p.risk === 'High' ? 'var(--danger)' : 'var(--tz-green)'};">
      <div>
        <div style="font-weight:600; font-size:13px; color:var(--slate-800);">${p.title}</div>
        <div style="font-size:11px; color:var(--slate-500);">${p.investor} | ${p.sector}</div>
      </div>
      <div style="display:flex; flex-direction:column; align-items:flex-end;">
        <span class="badge ${p.risk === 'High' ? 'danger' : p.risk === 'Medium' ? 'warning' : 'success'}">${p.risk} Risk</span>
        <span style="font-size:11px; color:var(--slate-400); margin-top:2px;">${p.completion}% complete</span>
      </div>
    </div>
  `).join("");

  // Render recent actions/notifications
  const notifyContainer = document.getElementById("dashboard-notify-list");
  notifyContainer.innerHTML = mockData.messages.slice(0, 3).map(m => `
    <div style="display:flex; gap:10px; align-items:flex-start; font-size:12.5px;">
      <div style="width:8px; height:8px; border-radius:50%; background-color:var(--tz-blue); margin-top:6px; flex-shrink:0;"></div>
      <div>
        <div style="font-weight:600; color:var(--slate-700);">${m.sender}</div>
        <div style="color:var(--slate-500); font-size:12px;">${m.subject}</div>
        <div style="color:var(--slate-400); font-size:11px;">${m.date}</div>
      </div>
    </div>
  `).join("");

  // Render quick charts (SVGs) in Executive Screen
  renderExecutiveCharts(filteredInvestors);
}

function renderExecutiveCharts(filteredInvestors) {
  const chartContainer = document.getElementById("exec-sector-distribution-chart");
  if (!chartContainer) return;

  // Group by sector
  const sectors = {};
  filteredInvestors.forEach(inv => {
    sectors[inv.sector] = (sectors[inv.sector] || 0) + inv.realized;
  });

  const maxVal = Math.max(...Object.values(sectors), 1);
  const rowsHtml = Object.entries(sectors).map(([sector, val]) => {
    const pct = Math.round((val / maxVal) * 100);
    return `
      <div style="display:flex; flex-direction:column; gap:4px;">
        <div style="display:flex; justify-content:space-between; font-size:12px; color:var(--slate-700);">
          <span>${sector}</span>
          <span style="font-weight:600;">$${(val/1000000).toFixed(1)}M</span>
        </div>
        <div style="height:8px; width:100%; background:var(--slate-100); border-radius:99px; overflow:hidden;">
          <div style="height:100%; width:${pct}%; background:var(--tz-green); border-radius:99px;"></div>
        </div>
      </div>
    `;
  }).join("");

  chartContainer.innerHTML = `<div style="display:flex; flex-direction:column; gap:12px; width:100%;">${rowsHtml}</div>`;
}

// --- SCREEN 2: INVESTOR PORTFOLIO ---
function setupInvestorPortfolio() {
  const filterInput = document.getElementById("portfolio-filter-status");
  filterInput.addEventListener("change", (e) => {
    state.filters.status = e.target.value;
    renderPortfolioTable();
  });
}

function renderPortfolioTable(searchVal = "") {
  const tbody = document.getElementById("portfolio-table-body");
  if (!tbody) return;

  let list = mockData.investors.filter(inv => {
    if (state.filters.region !== "All" && inv.region !== state.filters.region) return false;
    if (state.filters.sector !== "All" && inv.sector !== state.filters.sector) return false;
    if (state.filters.status !== "All" && inv.status !== state.filters.status) return false;
    if (searchVal && !inv.name.toLowerCase().includes(searchVal) && !inv.country.toLowerCase().includes(searchVal)) return false;
    return true;
  });

  if (list.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="9" style="text-align:center; padding:40px 0; color:var(--slate-400);">
          <div class="empty-state">
            <div class="empty-illustration">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" style="width:40px;height:40px;"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 13.5h3.86a2.25 2.25 0 012.008 1.24l.885 1.77a2.25 2.25 0 002.007 1.24h1.98a2.25 2.25 0 002.007-1.24l.885-1.77a2.25 2.25 0 012.007-1.24h3.86m-18 0h18" /></svg>
            </div>
            <div>No investors match the current filter criteria</div>
          </div>
        </td>
      </tr>`;
    return;
  }

  tbody.innerHTML = list.map(inv => `
    <tr style="cursor:pointer;" onclick="openInvestorDetails('${inv.id}')">
      <td style="font-weight:600; color:var(--slate-900);">${inv.name}</td>
      <td>${inv.country}</td>
      <td>${inv.sector}</td>
      <td>${inv.region}</td>
      <td style="font-family:'IBM Plex Sans'; font-weight:500;">$${inv.committed.toLocaleString()}</td>
      <td style="font-family:'IBM Plex Sans'; font-weight:500;">$${inv.realized.toLocaleString()}</td>
      <td>
        <div class="progress-container">
          <div class="progress-bar">
            <div class="progress-fill green" style="width: ${inv.progress}%"></div>
          </div>
          <span class="progress-text">${inv.progress}%</span>
        </div>
      </td>
      <td><span class="badge ${inv.status === 'Active' ? 'success' : inv.status === 'Completed' ? 'info' : inv.status === 'Suspended' ? 'warning' : 'danger'}">${inv.status}</span></td>
      <td>
        <div style="display:flex; align-items:center; gap:8px;">
          <div style="width:24px; height:24px; border-radius:50%; background-color:var(--slate-200); display:flex; align-items:center; justify-content:center; font-size:10px; font-weight:bold; color:var(--slate-700);">
            ${inv.officer.split(' ').map(x=>x[0]).join('')}
          </div>
          <span>${inv.officer}</span>
        </div>
      </td>
    </tr>
  `).join("");
}

function openInvestorDetails(id) {
  const inv = mockData.investors.find(i => i.id === id);
  if (!inv) return;
  state.selectedInvestor = inv;

  document.getElementById("drawer-title").innerText = inv.name;
  
  const body = document.getElementById("drawer-body-content");
  body.innerHTML = `
    <div style="display:flex; flex-direction:column; gap:16px;">
      <!-- Profile Header Grid -->
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; background:var(--slate-50); padding:16px; border-radius:var(--radius-md);">
        <div>
          <span style="font-size:11px; text-transform:uppercase; color:var(--slate-400); font-weight:600;">Investor ID</span>
          <div style="font-weight:600; font-size:14px; color:var(--slate-800);">${inv.id}</div>
        </div>
        <div>
          <span style="font-size:11px; text-transform:uppercase; color:var(--slate-400); font-weight:600;">Origin Country</span>
          <div style="font-weight:600; font-size:14px; color:var(--slate-800);">${inv.country}</div>
        </div>
        <div>
          <span style="font-size:11px; text-transform:uppercase; color:var(--slate-400); font-weight:600;">Target Sector</span>
          <div style="font-weight:600; font-size:14px; color:var(--slate-800);">${inv.sector}</div>
        </div>
        <div>
          <span style="font-size:11px; text-transform:uppercase; color:var(--slate-400); font-weight:600;">Region</span>
          <div style="font-weight:600; font-size:14px; color:var(--slate-800);">${inv.region}</div>
        </div>
      </div>

      <!-- Financial Metrics -->
      <div>
        <h4 style="font-size:13px; font-weight:600; color:var(--slate-700); margin-bottom:8px;">Financial Realization</h4>
        <div style="display:flex; justify-content:space-between; margin-bottom:6px; font-size:12px;">
          <span>Committed: <strong>$${inv.committed.toLocaleString()}</strong></span>
          <span>Realized: <strong>$${inv.realized.toLocaleString()}</strong></span>
        </div>
        <div class="progress-container">
          <div class="progress-bar" style="height:10px;">
            <div class="progress-fill green" style="width: ${inv.progress}%"></div>
          </div>
          <span class="progress-text" style="font-size:14px;">${inv.progress}%</span>
        </div>
      </div>

      <!-- Associated Projects -->
      <div>
        <h4 style="font-size:13px; font-weight:600; color:var(--slate-700); margin-bottom:8px;">Active Projects</h4>
        <div style="display:flex; flex-direction:column; gap:8px;">
          ${mockData.projects.filter(p => p.investor === inv.name || inv.name.startsWith(p.investor)).map(p => `
            <div style="border:1px solid var(--slate-200); padding:10px; border-radius:var(--radius-sm); display:flex; justify-content:space-between; align-items:center;">
              <div>
                <span style="font-weight:600; font-size:12.5px; color:var(--slate-800);">${p.title}</span>
                <div style="font-size:11px; color:var(--slate-400);">${p.stage}</div>
              </div>
              <span class="badge ${p.risk === 'High' ? 'danger' : 'success'}">${p.risk} Risk</span>
            </div>
          `).join("") || '<div style="font-size:12px; color:var(--slate-400); font-style:italic;">No project files found under this portfolio</div>'}
        </div>
      </div>

      <!-- Timeline & Log History -->
      <div>
        <h4 style="font-size:13px; font-weight:600; color:var(--slate-700); margin-bottom:8px;">Interaction Timeline</h4>
        <div class="timeline">
          <div class="timeline-item">
            <div class="timeline-dot success"></div>
            <div class="timeline-content">
              <div class="timeline-header">
                <span class="timeline-title">Audit Review Completed</span>
                <span class="timeline-time">Today, 10:15 AM</span>
              </div>
              <div class="timeline-body">Realized investment updated after VAT clearance.</div>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-dot info"></div>
            <div class="timeline-content">
              <div class="timeline-header">
                <span class="timeline-title">Site Visit Inspected</span>
                <span class="timeline-time">Jul 12, 2026</span>
              </div>
              <div class="timeline-body">M&E Officer visited zone and confirmed plant base completion.</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Communication notes -->
      <div>
        <h4 style="font-size:13px; font-weight:600; color:var(--slate-700); margin-bottom:8px;">Officer Remarks</h4>
        <textarea id="investor-notes-field" style="width:100%; min-height:80px; padding:8px; border:1px solid var(--slate-200); border-radius:var(--radius-sm); font-size:12.5px;" placeholder="Add private monitoring note..."></textarea>
        <button class="btn btn-primary" style="margin-top:8px; padding:6px 12px; font-size:12px;" onclick="saveInvestorNote()">Save Officer Note</button>
      </div>
    </div>
  `;

  // Show drawer
  document.getElementById("drawer-overlay").classList.add("active");
  document.getElementById("detail-drawer").classList.add("active");
}

function saveInvestorNote() {
  const note = document.getElementById("investor-notes-field").value;
  if (!note.trim()) return;
  showToast("Note Saved", "Private monitoring note added to investor profile history.", "success");
}

// --- SCREEN 3: PROJECT MONITORING ---
function setupProjectMonitoring() {
  const searchInput = document.getElementById("screen-monitoring").querySelector(".search-bar");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      renderProjectMonitoring(e.target.value.toLowerCase());
    });
  }
}

function renderProjectMonitoring(searchVal = "") {
  // Columns correspond to Stages: Pipeline, Approved, In Progress, Operational
  const columns = {
    "Pipeline": document.getElementById("kanban-pipeline"),
    "Approved": document.getElementById("kanban-approved"),
    "In Progress": document.getElementById("kanban-inprogress"),
    "Operational": document.getElementById("kanban-operational")
  };

  // Clear columns
  Object.values(columns).forEach(col => {
    if (col) col.innerHTML = "";
  });

  const list = mockData.projects.filter(p => {
    if (searchVal && !p.title.toLowerCase().includes(searchVal) && !p.investor.toLowerCase().includes(searchVal)) return false;
    return true;
  });

  list.forEach(prj => {
    const colDiv = columns[prj.stage];
    if (!colDiv) return;

    const card = document.createElement("div");
    card.className = "kanban-card";
    card.draggable = true;
    card.innerHTML = `
      <div class="kanban-card-title">${prj.title}</div>
      <div style="font-size:11.5px; color:var(--slate-500);">${prj.investor}</div>
      
      <div class="progress-container">
        <div class="progress-bar">
          <div class="progress-fill blue" style="width: ${prj.completion}%"></div>
        </div>
        <span class="progress-text">${prj.completion}%</span>
      </div>

      <div class="kanban-card-metrics">
        <span>$${(prj.budget/1000000).toFixed(1)}M Budget</span>
        <span class="badge ${prj.risk === 'High' ? 'danger' : prj.risk === 'Medium' ? 'warning' : 'success'}">${prj.risk} Risk</span>
      </div>

      <div class="kanban-card-footer">
        <button class="btn-text" style="font-size:11px; padding:2px;" onclick="openProjectDetails('${prj.id}')">Inspect Project</button>
        <select style="font-size:11px; padding:2px; border:1px solid var(--slate-200); border-radius:4px;" onchange="moveProjectStage('${prj.id}', this.value)">
          <option value="Pipeline" ${prj.stage === 'Pipeline' ? 'selected':''}>Pipeline</option>
          <option value="Approved" ${prj.stage === 'Approved' ? 'selected':''}>Approved</option>
          <option value="In Progress" ${prj.stage === 'In Progress' ? 'selected':''}>In Progress</option>
          <option value="Operational" ${prj.stage === 'Operational' ? 'selected':''}>Operational</option>
        </select>
      </div>
    `;
    colDiv.appendChild(card);
  });

  // Update counts
  Object.keys(columns).forEach(stage => {
    const countSpan = document.getElementById(`count-${stage.toLowerCase().replace(" ", "")}`);
    if (countSpan) {
      countSpan.innerText = mockData.projects.filter(p => p.stage === stage).length;
    }
  });
}

function moveProjectStage(projectId, newStage) {
  const prj = mockData.projects.find(p => p.id === projectId);
  if (!prj) return;
  
  const oldStage = prj.stage;
  prj.stage = newStage;
  
  renderProjectMonitoring();
  showToast("Project Moved", `Moved "${prj.title}" from ${oldStage} to ${newStage}`, "success");
}

function openProjectDetails(id) {
  const prj = mockData.projects.find(p => p.id === id);
  if (!prj) return;
  state.selectedProject = prj;

  document.getElementById("drawer-title").innerText = prj.title;
  const body = document.getElementById("drawer-body-content");
  body.innerHTML = `
    <div style="display:flex; flex-direction:column; gap:16px;">
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; background:var(--slate-50); padding:16px; border-radius:var(--radius-md);">
        <div>
          <span style="font-size:11px; text-transform:uppercase; color:var(--slate-400); font-weight:600;">Project Code</span>
          <div style="font-weight:600; font-size:14px; color:var(--slate-800);">${prj.id}</div>
        </div>
        <div>
          <span style="font-size:11px; text-transform:uppercase; color:var(--slate-400); font-weight:600;">Stage</span>
          <div style="font-weight:600; font-size:14px; color:var(--slate-800);">${prj.stage}</div>
        </div>
        <div>
          <span style="font-size:11px; text-transform:uppercase; color:var(--slate-400); font-weight:600;">Sector Classification</span>
          <div style="font-weight:600; font-size:14px; color:var(--slate-800);">${prj.sector}</div>
        </div>
        <div>
          <span style="font-size:11px; text-transform:uppercase; color:var(--slate-400); font-weight:600;">Risk Status</span>
          <div><span class="badge ${prj.risk === 'High' ? 'danger' : 'success'}">${prj.risk} Risk</span></div>
        </div>
      </div>

      <div>
        <h4 style="font-size:13px; font-weight:600; color:var(--slate-700); margin-bottom:8px;">Milestone Status</h4>
        <div class="progress-container">
          <div class="progress-bar" style="height:10px;">
            <div class="progress-fill blue" style="width: ${prj.completion}%"></div>
          </div>
          <span class="progress-text" style="font-size:14px;">${prj.completion}%</span>
        </div>
      </div>

      <div>
        <h4 style="font-size:13px; font-weight:600; color:var(--slate-700); margin-bottom:8px;">Annual Targets Checklist</h4>
        <div style="display:flex; flex-direction:column; gap:8px; font-size:13px;">
          <label style="display:flex; align-items:center; gap:8px;">
            <input type="checkbox" checked disabled> Environmental Impact Assessment approved
          </label>
          <label style="display:flex; align-items:center; gap:8px;">
            <input type="checkbox" ${prj.completion >= 50 ? 'checked' : ''}> Civil foundations laid
          </label>
          <label style="display:flex; align-items:center; gap:8px;">
            <input type="checkbox" ${prj.completion >= 80 ? 'checked' : ''}> Mechanical machinery installed
          </label>
          <label style="display:flex; align-items:center; gap:8px;">
            <input type="checkbox" ${prj.completion === 100 ? 'checked' : ''}> Grid connection & commissioning
          </label>
        </div>
      </div>

      <div>
        <h4 style="font-size:13px; font-weight:600; color:var(--slate-700); margin-bottom:8px;">Project Actions</h4>
        <div style="display:flex; gap:8px;">
          <button class="btn btn-secondary" onclick="showToast('Review Scheduled', 'Notification dispatched to M&E officer.', 'success')">Schedule Review</button>
          <button class="btn btn-outline" onclick="showToast('Risk Escalated', 'Project flagged for board review.', 'warning')">Escalate Risk</button>
        </div>
      </div>
    </div>
  `;

  // Show drawer
  document.getElementById("drawer-overlay").classList.add("active");
  document.getElementById("detail-drawer").classList.add("active");
}

// --- SCREEN 4: MONITORING & EVALUATION (M&E) ---
function setupMEPage() {
  const matrixCells = document.querySelectorAll(".risk-matrix .risk-cell");
  matrixCells.forEach(cell => {
    cell.addEventListener("click", () => {
      const risk = cell.innerText;
      showToast("Risk Matrix Query", `Filtering scorecards for: ${risk} impact projects`, "info");
    });
  });
}

function renderMEPage() {
  // Scorecard statistics
  const scorecardsGrid = document.getElementById("me-scorecards-grid");
  if (!scorecardsGrid) return;

  const lowRisk = mockData.projects.filter(p => p.risk === "Low").length;
  const medRisk = mockData.projects.filter(p => p.risk === "Medium").length;
  const highRisk = mockData.projects.filter(p => p.risk === "High").length;

  scorecardsGrid.innerHTML = `
    <div style="background:white; border:1px solid var(--border-color); padding:16px; border-radius:var(--radius-md); display:flex; align-items:center; gap:16px;">
      <div style="width:40px; height:40px; border-radius:50%; background:#ecfdf5; display:flex; align-items:center; justify-content:center; color:#10b981;">
        <strong>${lowRisk}</strong>
      </div>
      <div>
        <div style="font-weight:600; font-size:14px;">Stable (Green)</div>
        <div style="font-size:12px; color:var(--slate-500);">Projects executing on schedule with negligible variance.</div>
      </div>
    </div>
    <div style="background:white; border:1px solid var(--border-color); padding:16px; border-radius:var(--radius-md); display:flex; align-items:center; gap:16px;">
      <div style="width:40px; height:40px; border-radius:50%; background:#fef3c7; display:flex; align-items:center; justify-content:center; color:#d97706;">
        <strong>${medRisk}</strong>
      </div>
      <div>
        <div style="font-weight:600; font-size:14px;">Watch List (Yellow)</div>
        <div style="font-size:12px; color:var(--slate-500);">Moderate milestones behind schedule. Requires active monitoring.</div>
      </div>
    </div>
    <div style="background:white; border:1px solid var(--border-color); padding:16px; border-radius:var(--radius-md); display:flex; align-items:center; gap:16px;">
      <div style="width:40px; height:40px; border-radius:50%; background:#fef2f2; display:flex; align-items:center; justify-content:center; color:#ef4444;">
        <strong>${highRisk}</strong>
      </div>
      <div>
        <div style="font-weight:600; font-size:14px;">Critical (Red)</div>
        <div style="font-size:12px; color:var(--slate-500);">High deviation from targets. Immediate field action required.</div>
      </div>
    </div>
  `;
}

// --- SCREEN 5: ANALYTICS ---
function renderAnalyticsCharts() {
  const chartWrapper = document.getElementById("analytics-bars-container");
  if (!chartWrapper) return;

  // Group by sector for realized vs committed
  const sectorMap = {};
  mockData.investors.forEach(inv => {
    if (!sectorMap[inv.sector]) {
      sectorMap[inv.sector] = { committed: 0, realized: 0 };
    }
    sectorMap[inv.sector].committed += inv.committed;
    sectorMap[inv.sector].realized += inv.realized;
  });

  const maxVal = Math.max(...Object.values(sectorMap).map(s => Math.max(s.committed, s.realized)), 1);

  chartWrapper.innerHTML = Object.entries(sectorMap).map(([sector, data]) => {
    const committedPct = (data.committed / maxVal) * 80; // scale to fit vertical chart layout height
    const realizedPct = (data.realized / maxVal) * 80;
    return `
      <div style="display:flex; flex-direction:column; align-items:center; gap:8px; flex:1;">
        <div style="display:flex; gap:6px; height:150px; align-items:flex-end; width:60px; justify-content:center;">
          <!-- Committed bar -->
          <div style="width:16px; height:${committedPct}px; background-color:var(--slate-300); border-radius:4px 4px 0 0;" title="Committed: $${(data.committed/1000000).toFixed(1)}M"></div>
          <!-- Realized bar -->
          <div style="width:16px; height:${realizedPct}px; background-color:var(--tz-green); border-radius:4px 4px 0 0;" title="Realized: $${(data.realized/1000000).toFixed(1)}M"></div>
        </div>
        <div style="font-size:11px; font-weight:600; color:var(--slate-600); text-align:center;">${sector}</div>
      </div>
    `;
  }).join("");
}

// --- SCREEN 6: GIS DASHBOARD ---
function setupGISMap() {
  const regions = document.querySelectorAll(".tanzania-map-svg .map-region");
  regions.forEach(reg => {
    reg.addEventListener("click", () => {
      regions.forEach(r => r.classList.remove("active"));
      reg.classList.add("active");
      state.gisSelectedRegion = reg.getAttribute("data-name");
      renderGISPanel();
      showToast("Region Selected", `Loaded map data for ${state.gisSelectedRegion}`, "info");
    });
  });
}

function renderGISPanel() {
  const regionName = state.gisSelectedRegion;
  const stats = mockData.regionStats[regionName] || { projects: 0, investment: 0, jobs: 0, topSector: "N/A" };

  document.getElementById("gis-region-title").innerText = regionName;
  document.getElementById("gis-projects-count").innerText = stats.projects;
  document.getElementById("gis-investment-total").innerText = `$${(stats.investment / 1000000).toFixed(1)}M`;
  document.getElementById("gis-jobs-count").innerText = stats.jobs.toLocaleString();
  document.getElementById("gis-top-sector").innerText = stats.topSector;

  // Render sublist of projects in that region
  const projectList = mockData.investors.filter(inv => inv.region === regionName);
  const container = document.getElementById("gis-region-projects");
  
  if (projectList.length === 0) {
    container.innerHTML = `<div style="font-size:12px; color:var(--slate-400); font-style:italic; padding:12px;">No active investment portfolios listed in this region.</div>`;
    return;
  }

  container.innerHTML = projectList.map(inv => `
    <div style="border-bottom:1px solid var(--slate-100); padding:8px 0; display:flex; justify-content:space-between; align-items:center;">
      <div>
        <span style="font-size:12px; font-weight:600; color:var(--slate-800);">${inv.name}</span>
        <div style="font-size:10.5px; color:var(--slate-400);">${inv.sector}</div>
      </div>
      <span style="font-size:11px; font-weight:600; color:var(--tz-green);">$${(inv.realized / 1000000).toFixed(1)}M</span>
    </div>
  `).join("");
}

// --- SCREEN 7: COMMUNICATION CENTRE ---
function setupCommunicationCentre() {
  const sendBtn = document.getElementById("comm-send-btn");
  if (sendBtn) {
    sendBtn.addEventListener("click", () => {
      const textarea = document.getElementById("comm-reply-box");
      const text = textarea.value.trim();
      if (!text) return;

      const thread = mockData.messages.find(m => m.id === state.selectedCommThread);
      if (thread) {
        showToast("Message Sent", `Reply sent successfully to ${thread.sender}`, "success");
        textarea.value = "";
      }
    });
  }

  // Audience builder announcment logic
  const launchBtn = document.getElementById("campaign-launch-btn");
  if (launchBtn) {
    launchBtn.addEventListener("click", () => {
      const subject = document.getElementById("announcement-subject").value;
      const sector = document.getElementById("announcement-sector").value;
      
      if (!subject.trim()) {
        showToast("Error", "Please input a subject for the notification campaign", "danger");
        return;
      }

      showToast("Campaign Launched", `Announcement broadcast successfully to all ${sector} investors.`, "success");
      document.getElementById("announcement-subject").value = "";
      document.getElementById("announcement-body").value = "";
    });
  }
}

function renderCommunicationInbox() {
  const container = document.getElementById("comm-inbox-threads");
  if (!container) return;

  container.innerHTML = mockData.messages.map(m => `
    <li class="comm-thread-item ${m.id === state.selectedCommThread ? 'active' : ''}" onclick="selectCommThread('${m.id}')">
      <div class="comm-thread-meta">
        <span style="font-weight:600; color:${m.status === 'unread' ? 'var(--tz-blue)' : 'inherit'}">${m.status.toUpperCase()}</span>
        <span>${m.date}</span>
      </div>
      <div class="comm-thread-sender">${m.sender}</div>
      <div class="comm-thread-subject">${m.subject}</div>
      <div class="comm-thread-excerpt">${m.excerpt}</div>
    </li>
  `).join("");

  // Populate active bubble
  const thread = mockData.messages.find(m => m.id === state.selectedCommThread);
  const detailTitle = document.getElementById("comm-detail-title");
  const detailSender = document.getElementById("comm-detail-sender");
  const detailBody = document.getElementById("comm-detail-body");

  if (thread) {
    detailTitle.innerText = thread.subject;
    detailSender.innerText = `From: ${thread.sender}`;
    detailBody.innerText = thread.text;
  }
}

function selectCommThread(id) {
  state.selectedCommThread = id;
  const msg = mockData.messages.find(m => m.id === id);
  if (msg) msg.status = "read";
  renderCommunicationInbox();
}

// --- SCREEN 8: REPORTS ---
function setupReportBuilder() {
  const checks = document.querySelectorAll(".rb-config input[type='checkbox']");
  checks.forEach(chk => {
    chk.addEventListener("change", () => {
      const fieldName = chk.name;
      if (chk.checked) {
        if (!state.reportFields.includes(fieldName)) state.reportFields.push(fieldName);
      } else {
        state.reportFields = state.reportFields.filter(f => f !== fieldName);
      }
      renderReportBuilder();
    });
  });

  const exportBtn = document.getElementById("report-export-action");
  if (exportBtn) {
    exportBtn.addEventListener("click", () => {
      const format = document.getElementById("report-format").value;
      showToast("Report Exported", `Successfully prepared and downloaded TIME report as ${format}`, "success");
    });
  }
}

function renderReportBuilder() {
  const previewTable = document.getElementById("report-preview-table");
  if (!previewTable) return;

  // Headers
  const columnLabels = {
    name: "Investor",
    country: "Country",
    sector: "Sector",
    region: "Region",
    committed: "Committed ($)",
    realized: "Realized ($)",
    progress: "Progress",
    status: "Status",
    officer: "Officer"
  };

  const headerHtml = `
    <tr>
      ${state.reportFields.map(f => `<th>${columnLabels[f] || f}</th>`).join("")}
    </tr>`;

  // Rows
  const rowsHtml = mockData.investors.map(inv => {
    return `
      <tr>
        ${state.reportFields.map(f => {
          let val = inv[f];
          if (f === "committed" || f === "realized") val = "$" + val.toLocaleString();
          if (f === "progress") val = val + "%";
          return `<td>${val}</td>`;
        }).join("")}
      </tr>`;
  }).join("");

  previewTable.innerHTML = `
    <table class="data-table">
      <thead>${headerHtml}</thead>
      <tbody>${rowsHtml}</tbody>
    </table>
  `;
}

// --- SCREEN 9: SYSTEM ADMINISTRATION ---
function renderAdminLogs() {
  const container = document.getElementById("admin-audit-logs");
  if (!container) return;

  container.innerHTML = mockData.auditLogs.map(l => `
    <tr>
      <td style="color:var(--slate-400); font-family:monospace;">${l.timestamp}</td>
      <td style="font-weight:600;">${l.user}</td>
      <td style="color:var(--slate-800);">${l.action}</td>
      <td style="color:var(--slate-500); font-family:monospace; font-size:11px;">${l.ip}</td>
    </tr>
  `).join("");
}

function setupAdminPage() {
  const backupBtn = document.getElementById("admin-backup-btn");
  if (backupBtn) {
    backupBtn.addEventListener("click", () => {
      showToast("Backup Success", "Database state snapshot taken and archived successfully.", "success");
    });
  }
}

// --- SCREEN 10: EXCEL IMPORT WIZARD ---
function setupExcelImport() {
  const dropArea = document.getElementById("drag-drop-area");
  if (!dropArea) return;

  // File click selector simulation
  dropArea.addEventListener("click", () => {
    state.activeImportFile = "national_investments_2026_q2.xlsx";
    nextImportStep();
    showToast("File Loaded", `Selected ${state.activeImportFile} for verification.`, "success");
  });

  // Drag over handlers
  dropArea.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropArea.classList.add("dragover");
  });

  dropArea.addEventListener("dragleave", () => {
    dropArea.classList.remove("dragover");
  });

  dropArea.addEventListener("drop", (e) => {
    e.preventDefault();
    dropArea.classList.remove("dragover");
    state.activeImportFile = "national_investments_2026_q2.xlsx";
    nextImportStep();
    showToast("File Dropped", `Received ${state.activeImportFile}`, "success");
  });

  // Next / Previous buttons
  document.getElementById("import-btn-next").addEventListener("click", () => {
    nextImportStep();
  });
  
  document.getElementById("import-btn-prev").addEventListener("click", () => {
    prevImportStep();
  });

  document.getElementById("import-btn-cancel").addEventListener("click", () => {
    resetImportWizard();
  });
}

function renderImportWizard() {
  // Toggle visible containers
  const steps = ["step-upload", "step-mapping", "step-validation", "step-completion"];
  steps.forEach((stepId, index) => {
    const el = document.getElementById(stepId);
    if (el) {
      el.style.display = (index + 1 === state.activeImportStep) ? "flex" : "none";
    }
  });

  // Update Stepper indicators
  const stepIndicators = document.querySelectorAll(".wizard-stepper .wizard-step");
  stepIndicators.forEach((ind, index) => {
    ind.className = "wizard-step";
    if (index + 1 === state.activeImportStep) {
      ind.classList.add("active");
    } else if (index + 1 < state.activeImportStep) {
      ind.classList.add("completed");
    }
  });

  // Toggle footer buttons
  const prevBtn = document.getElementById("import-btn-prev");
  const nextBtn = document.getElementById("import-btn-next");
  
  prevBtn.style.visibility = (state.activeImportStep === 1 || state.activeImportStep === 4) ? "hidden" : "visible";
  
  if (state.activeImportStep === 1) {
    nextBtn.style.display = "none"; // Wait for upload click
  } else {
    nextBtn.style.display = "inline-flex";
  }

  if (state.activeImportStep === 3) {
    nextBtn.innerText = "Commit Import";
  } else if (state.activeImportStep === 4) {
    nextBtn.innerText = "Import Another File";
  } else {
    nextBtn.innerText = "Next Step";
  }
}

function nextImportStep() {
  if (state.activeImportStep === 3) {
    // Commit simulation
    state.activeImportStep = 4;
    renderImportWizard();
    animateImportProgress();
  } else if (state.activeImportStep === 4) {
    resetImportWizard();
  } else {
    state.activeImportStep++;
    renderImportWizard();
  }
}

function prevImportStep() {
  if (state.activeImportStep > 1) {
    state.activeImportStep--;
    renderImportWizard();
  }
}

function resetImportWizard() {
  state.activeImportStep = 1;
  state.activeImportFile = null;
  renderImportWizard();
}

function animateImportProgress() {
  const progressBar = document.getElementById("import-progress-bar-fill");
  const percentText = document.getElementById("import-progress-percent");
  
  progressBar.style.width = "0%";
  percentText.innerText = "0%";
  
  let currentPct = 0;
  const interval = setInterval(() => {
    currentPct += 10;
    progressBar.style.width = `${currentPct}%`;
    percentText.innerText = `${currentPct}%`;
    
    if (currentPct >= 100) {
      clearInterval(interval);
      showToast("Data Synced", "Successfully parsed and committed 320 records to database.", "success");
      // Add a dummy entry to logs as simulation
      mockData.auditLogs.unshift({
        timestamp: "2026-07-19 01:24:00",
        user: "System Admin",
        action: `Imported Excel database (${state.activeImportFile})`,
        ip: "192.168.1.1"
      });
      renderAdminLogs();
    }
  }, 150);
}

// --- SETUP: DRAWER AND MODAL EVENTS ---
function setupModals() {
  const drawerOverlay = document.getElementById("drawer-overlay");
  const detailDrawer = document.getElementById("detail-drawer");
  const closeDrawerBtn = document.getElementById("close-drawer-btn");

  const close = () => {
    drawerOverlay.classList.remove("active");
    detailDrawer.classList.remove("active");
  };

  drawerOverlay.addEventListener("click", close);
  closeDrawerBtn.addEventListener("click", close);

  // Quick Action Modal setup
  const quickActionBtn = document.getElementById("header-quick-action");
  const modalOverlay = document.getElementById("quick-modal-overlay");
  const modalClose = document.getElementById("quick-modal-close");

  quickActionBtn.addEventListener("click", () => {
    modalOverlay.classList.add("active");
  });

  modalClose.addEventListener("click", () => {
    modalOverlay.classList.remove("active");
  });

  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) modalOverlay.classList.remove("active");
  });
}

// Global modal quick project submit
function submitQuickProject(event) {
  event.preventDefault();
  const title = document.getElementById("new-project-title").value;
  const sector = document.getElementById("new-project-sector").value;
  const investor = document.getElementById("new-project-investor").value;

  if (!title.trim() || !investor.trim()) return;

  const newPrj = {
    id: `PRJ-${Math.floor(100 + Math.random() * 900)}`,
    title: title,
    investor: investor,
    sector: sector,
    stage: "Pipeline",
    budget: 15000000,
    realized: 0,
    risk: "Low",
    completion: 0
  };

  mockData.projects.push(newPrj);
  document.getElementById("quick-modal-overlay").classList.remove("active");
  document.getElementById("new-project-title").value = "";
  document.getElementById("new-project-investor").value = "";

  showToast("Project Registered", `Successfully registered "${title}" under monitoring pipeline.`, "success");
  
  // Refresh views
  if (state.currentTab === "monitoring") renderProjectMonitoring();
  if (state.currentTab === "executive") renderExecutiveDashboard();
}

// --- SCREEN 1A: EXECUTIVE ALERTS ---
function renderAlerts() {
  const container = document.getElementById("alerts-watchlist-container");
  if (!container) return;
  
  const html = mockData.projects.filter(p => p.risk === "High" || p.risk === "Medium").map(p => `
    <div style="display:flex; justify-content:space-between; align-items:center; padding:12px; margin-bottom:12px; background:var(--bg-card); border:1px solid var(--border-color); border-radius:var(--radius-md); border-left:4px solid ${p.risk === 'High' ? 'var(--danger)' : 'var(--warning)'};">
      <div>
        <div style="font-weight:600; font-size:14px; color:var(--slate-800);">${p.title}</div>
        <div style="font-size:12px; color:var(--slate-500);">${p.investor} | ${p.stage}</div>
      </div>
      <div style="text-align:right;">
        <span class="badge ${p.risk === 'High' ? 'danger' : 'warning'}">${p.risk} Risk</span>
        <div style="font-size:11px; margin-top:4px; color:var(--slate-400);">Requires immediate review</div>
      </div>
    </div>
  `).join('');
  
  container.innerHTML = html;
}

// --- SCREEN 11: INVESTOR PORTAL ---
function renderInvestorPortal() {
  const container = document.getElementById("investor-projects-container");
  if (!container) return;
  
  const html = `
    <div style="display:flex; justify-content:space-between; align-items:center; padding:12px; margin-bottom:12px; background:var(--bg-primary); border:1px solid var(--border-color); border-radius:var(--radius-md);">
      <div>
        <div style="font-weight:600; font-size:14px; color:var(--slate-800);">Sino-Tanzania Tech Hub</div>
        <div style="font-size:12px; color:var(--slate-500);">Dar es Salaam | Civil Work In Progress</div>
      </div>
      <div>
        <span class="badge success">On Track</span>
      </div>
    </div>
  `;
  container.innerHTML = html;
  
  const timeline = document.getElementById("investor-lifecycle-timeline");
  if (timeline) {
    timeline.innerHTML = `
      <div class="timeline-step completed">
        <div class="timeline-node">✓</div>
        <div class="timeline-label">Registered</div>
      </div>
      <div class="timeline-step completed">
        <div class="timeline-node">✓</div>
        <div class="timeline-label">Approved</div>
      </div>
      <div class="timeline-step active">
        <div class="timeline-node">3</div>
        <div class="timeline-label">Construction</div>
      </div>
      <div class="timeline-step">
        <div class="timeline-node">4</div>
        <div class="timeline-label">Operational</div>
      </div>
      <div class="timeline-step">
        <div class="timeline-node">5</div>
        <div class="timeline-label">Completion</div>
      </div>
    `;
  }
}

// Add pipeline simulated chart rendering to existing function
const oldRenderExecCharts = window.renderExecutiveCharts;
if(oldRenderExecCharts) {
  // Overriding or injecting might be complex, let's just create a new setup function to be called if the element exists
}

// Ensure the pipeline chart is rendered
setInterval(() => {
  const pipeChart = document.getElementById("exec-pipeline-chart");
  if (pipeChart && pipeChart.innerHTML.trim() === "<!-- Pipeline simulation -->") {
    pipeChart.innerHTML = `
      <div style="display:flex; flex-direction:column; gap:8px;">
        <div style="display:flex; justify-content:space-between; font-size:12px;"><span style="font-weight:600;">Pipeline (New)</span><span>$120M</span></div>
        <div style="height:8px; width:100%; background:var(--slate-100); border-radius:4px;"><div style="width:100%; height:100%; background:var(--slate-400); border-radius:4px;"></div></div>
        
        <div style="display:flex; justify-content:space-between; font-size:12px; margin-top:8px;"><span style="font-weight:600;">Approved</span><span>$450M</span></div>
        <div style="height:8px; width:100%; background:var(--slate-100); border-radius:4px;"><div style="width:80%; height:100%; background:var(--tz-blue); border-radius:4px;"></div></div>
        
        <div style="display:flex; justify-content:space-between; font-size:12px; margin-top:8px;"><span style="font-weight:600;">Realized / Active</span><span>$500M</span></div>
        <div style="height:8px; width:100%; background:var(--slate-100); border-radius:4px;"><div style="width:90%; height:100%; background:var(--tz-green); border-radius:4px;"></div></div>
      </div>
    `;
  }
}, 500);


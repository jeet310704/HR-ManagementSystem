const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const BASE = 'http://localhost:5173';
const OUT  = path.join(__dirname);

const HR_EMAIL    = 'admin@example.com';
const HR_PASS     = 'Admin@123';
const EMP_EMAIL   = 'employee@example.com';
const EMP_PASS    = 'EmpUser@123';

async function shot(page, name) {
  await page.waitForTimeout(1800);
  await page.screenshot({ path: path.join(OUT, `${name}.png`), fullPage: true });
  console.log(`  ✓ ${name}.png`);
}

async function login(page, email, password) {
  await page.goto(`${BASE}/login`, { waitUntil: 'networkidle' });
  await page.fill('input[type="email"]', email);
  await page.fill('input[type="password"]', password);
  await page.click('button[type="submit"]');
  await page.waitForURL(/dashboard/, { timeout: 10000 });
  await page.waitForTimeout(1500);
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();

  // ── Public pages ─────────────────────────────────────────────
  console.log('\nPublic pages…');

  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  await shot(page, 'landing');

  await page.goto(`${BASE}/login`, { waitUntil: 'networkidle' });
  await shot(page, 'login');

  await page.goto(`${BASE}/register`, { waitUntil: 'networkidle' });
  await shot(page, 'register');

  await page.goto(`${BASE}/jobs`, { waitUntil: 'networkidle' });
  await shot(page, 'jobs');

  // ── HR / Admin pages ─────────────────────────────────────────
  console.log('\nHR pages…');
  await login(page, HR_EMAIL, HR_PASS);

  const hrPages = [
    { url: '/hr/dashboard',                      name: 'hr_home' },
    { url: '/hr/dashboard/manage-employees',     name: 'hr_employees' },
    { url: '/hr/dashboard/announcements',        name: 'hr_announcements' },
    { url: '/hr/dashboard/attendance',           name: 'hr_attendance' },
    { url: '/hr/dashboard/leave',               name: 'hr_leave' },
    { url: '/hr/dashboard/payroll',             name: 'hr_payroll' },
    { url: '/hr/dashboard/performance',         name: 'hr_performance' },
    { url: '/hr/dashboard/recruitment',         name: 'hr_recruitment' },
    { url: '/hr/dashboard/analytics',           name: 'hr_analytics' },
    { url: '/hr/ai-insights',                   name: 'hr_ai_insights' },
  ];

  for (const p of hrPages) {
    await page.goto(`${BASE}${p.url}`, { waitUntil: 'networkidle' });
    await shot(page, p.name);
  }

  // ── Employee pages ───────────────────────────────────────────
  console.log('\nEmployee pages…');
  // Use a fresh context so the HR session cookie doesn't interfere
  const empCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const empPage = await empCtx.newPage();
  await login(empPage, EMP_EMAIL, EMP_PASS);

  const empPages = [
    { url: '/employee/dashboard',               name: 'emp_home' },
    { url: '/employee/dashboard/attendance',    name: 'emp_attendance' },
    { url: '/employee/dashboard/leave',         name: 'emp_leave' },
    { url: '/employee/dashboard/payroll',       name: 'emp_payroll' },
    { url: '/employee/dashboard/performance',   name: 'emp_performance' },
    { url: '/employee/dashboard/profile',       name: 'emp_profile' },
    { url: '/employee/dashboard/announcements', name: 'emp_announcements' },
  ];

  for (const p of empPages) {
    await empPage.goto(`${BASE}${p.url}`, { waitUntil: 'networkidle' });
    await shot(empPage, p.name);
  }

  await empCtx.close();
  await browser.close();
  console.log('\nDone! All screenshots saved to screenshots/');
})();

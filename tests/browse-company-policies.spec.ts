import { test, expect } from '@support/fixtures';
import env from '@support/env';

test('SMOKE: Open Company Policies list, verify rows and pagination controls are visible', { tag: ["@smoke","@functional","@regression","@P0","@case-b157fea7-0292-4024-be21-650f4398b3f0"] }, async ({ page, companyPoliciesPage }) => {
  await test.step('Open — Navigate to Company Policies page', async () => {
    await page.goto('https://ess.breezingminds.com/company/policy');
  });
  await test.step('Assert visible — Company Policies main section visible', async () => {
    await companyPoliciesPage.expectCompanyPoliciesVisible();
  });
  await test.step('Assert count greater than — At least one policy row is shown', async () => {
    const count = await companyPoliciesPage.getTable1TableRowCount();
    await expect(count).toBeGreaterThan(0);
  });
  await test.step('Assert visible — Next pagination control visible', async () => {
    await companyPoliciesPage.expectNextVisible();
  });
  await test.step('Assert visible — Previous pagination control visible', async () => {
    await companyPoliciesPage.expectPreviousVisible();
  });
});

test('Verify table column headers for policy list', { tag: ["@functional","@regression","@P1","@case-135b6fd6-e381-4fe9-9e47-5be1fb65b89d"] }, async ({ page, companyPoliciesPage }) => {
  await test.step('Open — Navigate to Company Policies page', async () => {
    await page.goto('https://ess.breezingminds.com/company/policy');
  });

  await test.step("Assert contains — Header contains 'Policy Type'", async () => {
    const header = await page.getByRole('columnheader', { name: 'Policy Type', exact: true }).innerText();
    expect(String(header)).toContain('Policy Type');
  });

  await test.step("Assert contains — Header contains 'Title'", async () => {
    const titleHeader = page.getByRole('columnheader', { name: 'Title', exact: true });
    await titleHeader.scrollIntoViewIfNeeded();
    const header = await titleHeader.innerText();
    expect(String(header)).toContain('Title');
  });

  await test.step("Assert contains — Header contains 'Description'", async () => {
    const header = await page.getByRole('columnheader', { name: 'Description', exact: true }).innerText();
    expect(String(header)).toContain('Description');
  });

  await test.step("Assert contains — Header contains 'Date Created'", async () => {
    const header = await page.getByRole('columnheader', { name: 'Date Created', exact: true }).innerText();
    expect(String(header)).toContain('Date Created');
  });

  await test.step("Assert contains — Header contains 'Last Updated'", async () => {
    const header = await page.getByRole('columnheader', { name: 'Last Updated', exact: true }).innerText();
    expect(String(header)).toContain('Last Updated');
  });

  await test.step("Assert contains — Header contains 'Actions'", async () => {
    const header = await page.getByRole('columnheader', { name: 'Actions', exact: true }).innerText();
    expect(String(header)).toContain('Actions');
  });
});

test('Verify first row displays all 6 informational fields (type, title, description, date created, last updated, actions)', { tag: ["@functional","@regression","@P1","@case-2685a1f3-336b-4572-b80d-935c5fbee5fa"] }, async ({ page, companyPoliciesPage }) => {
  await test.step('Open — Navigate to Company Policies page', async () => {
    await page.goto('https://ess.breezingminds.com/company/policy');
  });

  await test.step('Assert count greater than — Ensure at least one row exists', async () => {
    const rowCount = await companyPoliciesPage.getTable1TableRowCount();
    expect(rowCount).toBeGreaterThan(0);
  });

  await test.step('Assert count — First row has exactly 6 cells (the required fields including Actions)', async () => {
    const cellCount = await page.locator('table tbody tr').first().locator('td:not(:first-child)').count();
    expect(cellCount).toBe(6);
  });
});

test('Use pagination: Next then Previous keeps list accessible', { tag: ["@functional","@regression","@P1","@case-c84ec171-bb54-4198-aaaa-ce26c8a09324"] }, async ({ page, companyPoliciesPage }) => {
  await test.step('Open — Navigate to Company Policies page', async () => {
    await page.goto('https://ess.breezingminds.com/company/policy');
  });

  await test.step('Click — Click Next pagination', async () => {
    await companyPoliciesPage.clickNext();
  });

  await test.step('Assert count greater than — Rows still visible after Next', async () => {
    const count = await companyPoliciesPage.getTable1TableRowCount();
    await expect(count).toBeGreaterThan(0);
  });

  await test.step('Click — Click Previous pagination', async () => {
    await companyPoliciesPage.clickPrevious();
  });

  await test.step('Assert count greater than — Rows visible after navigating back', async () => {
    const count = await companyPoliciesPage.getTable1TableRowCount();
    await expect(count).toBeGreaterThan(0);
  });
});

test('NEGATIVE: Data cells contain no action links or buttons (Actions column excluded)', { tag: ["@negative","@regression","@P1","@case-9a0466d9-6712-44be-ab7f-387da0872b8d"] }, async ({ page, companyPoliciesPage }) => {
  await test.step('Open — Navigate to Company Policies page', async () => {
    await page.goto('https://ess.breezingminds.com/company/policy');
  });

  await test.step('Assert count — No anchor links in data cells (excluding Actions column)', async () => {
    const linkCount = await page.locator('table tbody tr td:not(:first-child):not(:last-child) a').count();
    expect(linkCount).toBe(0);
  });

  await test.step('Assert count — No buttons in data cells (excluding Actions column)', async () => {
    const buttonCount = await page.locator('table tbody tr td:not(:first-child):not(:last-child) button').count();
    expect(buttonCount).toBe(0);
  });
});

test('Dismiss alert/success message using × to hide it', { tag: ["@functional","@regression","@P2","@case-7d8f371d-9d45-4860-945a-7db824ae716e"] }, async ({ page, companyPoliciesPage }) => {
  await test.step('Open — Navigate to Company Policies page', async () => {
    await page.goto('https://ess.breezingminds.com/company/policy');
  });
  await test.step('Assert visible — Dismissible message close (×) is visible', async () => {
    await companyPoliciesPage.expectCloseVisible();
  });
  await test.step('Click — Click × to dismiss message', async () => {
    await companyPoliciesPage.clickClose();
  });
  await test.step('Assert hidden — Dismissible message is hidden after click', async () => {
    await expect(page.locator('.toast').first()).not.toBeVisible();
  });
});

test('E2E: Dashboard → WorkPlace → Company Policies → paginate and review list', { tag: ["@e2e","@functional","@regression","@P1","@case-76d8cc40-8992-4d01-ad09-c43bec3c3e84"] }, async ({ page, dashboardDashboardPage, companyPoliciesPage }) => {
  await test.step('Open — Open Dashboard (entry point)', async () => {
    await page.goto('https://ess.breezingminds.com/dashboard');
  });

  await test.step('Click — Open WorkPlace from Dashboard', async () => {
    await dashboardDashboardPage.clickWorkPlace();
  });

  await test.step('Click — Navigate to Company Policies from WorkPlace', async () => {
    const link = page.getByRole('link', { name: 'Company Policies', exact: true }).first();
    await link.scrollIntoViewIfNeeded();
    await link.click();
  });

  await test.step('Assert visible — Company Policies list visible', async () => {
    await companyPoliciesPage.expectCompanyPoliciesVisible();
  });

  await test.step('Click — Go to next page', async () => {
    await companyPoliciesPage.clickNext();
  });

  await test.step('Click — Go to next page again', async () => {
    await companyPoliciesPage.clickNext();
  });

  await test.step('Click — Return to previous page', async () => {
    await companyPoliciesPage.clickPrevious();
  });

  await test.step('Assert count greater than — Ensure policies list is populated', async () => {
    const rowCount = await companyPoliciesPage.getTable1TableRowCount();
    expect(rowCount).toBeGreaterThan(0);
  });

  await test.step('Assert count — No action buttons/links inside first 5 cells (data columns)', async () => {
    const rows = await companyPoliciesPage.getTable1TableRowCount();
    let actionCount = 0;
    for (let r = 1; r <= rows; r++) {
      for (let c = 1; c <= 5; c++) {
        try {
          const href = await companyPoliciesPage.getTable1TableLinkHref(r, c);
          if (href) actionCount++;
        } catch {}
      }
    }
    expect(actionCount).toBe(0);
  });
});

test('EDGE: Out-of-range page index shows empty state (and Next disabled)', { tag: ["@edgecase","@negative","@regression","@P2","@case-9ccd3678-85ac-44b8-9c03-120e341edd22"] }, async ({ page, companyPoliciesPage }) => {
  await test.step('Open — Navigate to high page index', async () => {
    await page.goto('https://ess.breezingminds.com/company/policy?page=9999');
  });

  await test.step('Assert contains — Empty state message is displayed in table body', async () => {
    const matchRow = await companyPoliciesPage.findTable1TableRowByText('No data');
    expect(matchRow).toBeTruthy();
  });

  await test.step('Assert disabled — Next control disabled on empty/last page', async () => {
    const nextItem = page.locator('ul.pagination li', { hasText: 'Next' }).first();
    await expect(nextItem).toHaveClass(/disabled/);
  });
});

test('EDGE: First page Previous control no-op — rows stay visible after click', { tag: ["@edgecase","@regression","@P2","@case-a92d0b3b-736c-49eb-8990-2a045db5e83a"] }, async ({ page, companyPoliciesPage }) => {
  await test.step('Open — Open first page explicitly', async () => {
    await page.goto('https://ess.breezingminds.com/company/policy?page=1');
  });

  await test.step('Click — Click Previous on first page', async () => {
    await companyPoliciesPage.clickPrevious();
  });

  await test.step('Assert count greater than — Rows remain visible after clicking Previous at first page', async () => {
    const rowCount = await companyPoliciesPage.getTable1TableRowCount();
    await expect(rowCount).toBeGreaterThan(0);
  });
});

test('NEGATIVE: Direct access without login redirects to auth page', { tag: ["@negative","@regression","@P1","@case-660fcf26-9621-4a63-81d0-43daf3985083"] }, async ({ page }) => {
  await test.step('Before — Not logged in', async () => {
    await page.context().clearCookies();
    await page.goto('https://ess.breezingminds.com');
    await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); });
  });

  await test.step('Open — Attempt to access Company Policies without login', async () => {
    await page.goto('https://ess.breezingminds.com/company/policy');
  });

  await test.step('Assert contains — Login page content is shown', async () => {
    await expect(page).toHaveTitle(/login/i);
  });
});

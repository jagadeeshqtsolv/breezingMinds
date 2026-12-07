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

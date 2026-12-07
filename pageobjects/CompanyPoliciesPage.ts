import type { Locator, Page } from "@playwright/test";
import {
  checkWhenVisible,
  clearWhenVisible,
  clickOpensNewPage,
  clickWhenVisible,
  closePage,
  doubleClickWhenVisible,
  expectChecked,
  expectContainsText,
  expectCount,
  expectCountGreaterThan,
  expectDisabled,
  expectEnabled,
  expectFocused,
  expectHidden,
  expectPageTitle,
  expectSelected,
  expectText,
  expectUnchecked,
  expectValue,
  expectVisible,
  fill,
  fillWhenVisible,
  getTextWhenVisible,
  goBack,
  hoverWhenVisible,
  longPressWhenVisible,
  navigateTo,
  scrollIntoView,
  scrollIntoViewWhenVisible,
  selectOptionWhenVisible,
  takeScreenshot,
  typeTextWhenVisible,
  uncheckWhenVisible,
  waitForHidden,
  waitForNewPage,
  waitForVisible,
  waitMs,
  webLocator,
} from "../support/web-actions";
import { webTable, type WebTable } from "../support/web-table";

export class CompanyPoliciesPage {
  private static readonly L = {
    employeeSelfService: { strategy: 'role' as const, value: 'Employee Self Service', role: 'link', actionKind: 'link' as const },
    jagadeeshMLink: { strategy: 'text' as const, value: 'Jagadeesh M', role: 'generic', actionKind: 'link' as const },
    cover: { strategy: 'altText' as const, value: 'cover', role: 'img', actionKind: 'generic' as const },
    dashboard: { strategy: 'role' as const, value: 'Dashboard', role: 'link', actionKind: 'link' as const },
    myWorkspace: { strategy: 'title' as const, value: 'My Workspace', role: 'generic', actionKind: 'link' as const },
    teamWorkspace: { strategy: 'title' as const, value: 'Team Workspace', role: 'generic', actionKind: 'link' as const },
    workPlace: { strategy: 'title' as const, value: 'Work Place', role: 'generic', scope: 'ul.nav-menu > li', scopeText: 'Work Place', actionKind: 'link' as const },
    companyPoliciesWorkPlace: { strategy: 'role' as const, value: 'Company Policies', role: 'link', scope: 'ul.nav-menu > li', scopeText: 'Work Place', actionKind: 'link' as const },
    employeeDirectory: { strategy: 'role' as const, value: 'Employee Directory', role: 'link', actionKind: 'link' as const },
    employeeReferrals: { strategy: 'role' as const, value: 'Employee Referrals', role: 'link', actionKind: 'link' as const },
    escalationMatrix: { strategy: 'role' as const, value: 'Escalation Matrix', role: 'link', actionKind: 'link' as const },
    helpDirectory: { strategy: 'role' as const, value: 'Help Directory', role: 'link', actionKind: 'link' as const },
    holidayCalendar: { strategy: 'role' as const, value: 'Holiday Calendar', role: 'link', actionKind: 'link' as const },
    organizationStructure: { strategy: 'role' as const, value: 'Organization Structure', role: 'link', actionKind: 'link' as const },
    openPositions: { strategy: 'role' as const, value: 'Open Positions', role: 'link', actionKind: 'link' as const },
    logout: { strategy: 'css' as const, value: '#idLogout[title="Logout"]', role: 'generic', actionKind: 'link' as const },
    hideNavigation: { strategy: 'title' as const, value: 'Hide Navigation', role: 'link', actionKind: 'link' as const },
    minifyNavigation: { strategy: 'title' as const, value: 'Minify Navigation', role: 'link', actionKind: 'link' as const },
    lockNavigation: { strategy: 'title' as const, value: 'Lock Navigation', role: 'link', actionKind: 'link' as const },
    youGot0Unread: { strategy: 'css' as const, value: '#notificationTrigger[title="You got 0 unread notifications"]', role: 'link', actionKind: 'link' as const },
    myApps: { strategy: 'title' as const, value: 'My Apps', role: 'link', actionKind: 'link' as const },
    myProfile: { strategy: 'title' as const, value: 'My Profile', role: 'link', actionKind: 'link' as const },
    home: { strategy: 'role' as const, value: 'Home', role: 'link', actionKind: 'link' as const },
    workPlaceOption: { strategy: 'role' as const, value: 'Work Place', role: 'option', actionKind: 'generic' as const },
    companyPolicies: { strategy: 'role' as const, value: 'Company Policies', role: 'option', actionKind: 'generic' as const },
    close: { strategy: 'role' as const, value: '×', role: 'button', actionKind: 'button' as const },
    closeButton: { strategy: 'role' as const, value: '×', role: 'button', actionKind: 'button' as const },
    previous: { strategy: 'role' as const, value: '« Previous', role: 'option', actionKind: 'generic' as const },
    next: { strategy: 'role' as const, value: 'Next »', role: 'button', actionKind: 'button' as const },
    breezingMinds: { strategy: 'role' as const, value: 'ESS', role: 'link', actionKind: 'link' as const },
  } as const;

  readonly table1: WebTable; // columns: ["Policy Type", "Title", "Description", "Created On", "Updated On", "Actions"]

  constructor(private readonly page: Page) {
    this.table1 = webTable(this.page, '#content table');
  }

  async clickEmployeeSelfService(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.employeeSelfService));
  }

  async expectEmployeeSelfServiceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CompanyPoliciesPage.L.employeeSelfService), timeoutMs, soft);
  }

  async clickJagadeeshMLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.jagadeeshMLink));
  }

  async expectJagadeeshMLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CompanyPoliciesPage.L.jagadeeshMLink), timeoutMs, soft);
  }

  async clickCover(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.cover));
  }

  async expectCoverVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CompanyPoliciesPage.L.cover), timeoutMs, soft);
  }

  async clickDashboard(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.dashboard));
  }

  async expectDashboardVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CompanyPoliciesPage.L.dashboard), timeoutMs, soft);
  }

  async clickMyWorkspace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.myWorkspace));
  }

  async expectMyWorkspaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CompanyPoliciesPage.L.myWorkspace), timeoutMs, soft);
  }

  async clickTeamWorkspace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.teamWorkspace));
  }

  async expectTeamWorkspaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CompanyPoliciesPage.L.teamWorkspace), timeoutMs, soft);
  }

  async clickWorkPlace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.workPlace));
  }

  async expectWorkPlaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CompanyPoliciesPage.L.workPlace), timeoutMs, soft);
  }

  async clickCompanyPoliciesWorkPlace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.companyPoliciesWorkPlace));
  }

  async expectCompanyPoliciesWorkPlaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CompanyPoliciesPage.L.companyPoliciesWorkPlace), timeoutMs, soft);
  }

  async clickEmployeeDirectory(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.employeeDirectory));
  }

  async expectEmployeeDirectoryVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CompanyPoliciesPage.L.employeeDirectory), timeoutMs, soft);
  }

  async clickEmployeeReferrals(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.employeeReferrals));
  }

  async expectEmployeeReferralsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CompanyPoliciesPage.L.employeeReferrals), timeoutMs, soft);
  }

  async clickEscalationMatrix(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.escalationMatrix));
  }

  async expectEscalationMatrixVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CompanyPoliciesPage.L.escalationMatrix), timeoutMs, soft);
  }

  async clickHelpDirectory(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.helpDirectory));
  }

  async expectHelpDirectoryVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CompanyPoliciesPage.L.helpDirectory), timeoutMs, soft);
  }

  async clickHolidayCalendar(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.holidayCalendar));
  }

  async expectHolidayCalendarVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CompanyPoliciesPage.L.holidayCalendar), timeoutMs, soft);
  }

  async clickOrganizationStructure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.organizationStructure));
  }

  async expectOrganizationStructureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CompanyPoliciesPage.L.organizationStructure), timeoutMs, soft);
  }

  async clickOpenPositions(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.openPositions));
  }

  async expectOpenPositionsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CompanyPoliciesPage.L.openPositions), timeoutMs, soft);
  }

  async clickLogout(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.logout));
  }

  async expectLogoutVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CompanyPoliciesPage.L.logout), timeoutMs, soft);
  }

  async clickHideNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.hideNavigation));
  }

  async expectHideNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CompanyPoliciesPage.L.hideNavigation), timeoutMs, soft);
  }

  async clickMinifyNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.minifyNavigation));
  }

  async expectMinifyNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CompanyPoliciesPage.L.minifyNavigation), timeoutMs, soft);
  }

  async clickLockNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.lockNavigation));
  }

  async expectLockNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CompanyPoliciesPage.L.lockNavigation), timeoutMs, soft);
  }

  async clickYouGot0Unread(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.youGot0Unread));
  }

  async expectYouGot0UnreadVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CompanyPoliciesPage.L.youGot0Unread), timeoutMs, soft);
  }

  async clickMyApps(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.myApps));
  }

  async expectMyAppsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CompanyPoliciesPage.L.myApps), timeoutMs, soft);
  }

  async clickMyProfile(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.myProfile));
  }

  async expectMyProfileVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CompanyPoliciesPage.L.myProfile), timeoutMs, soft);
  }

  async clickHome(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.home));
  }

  async expectHomeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CompanyPoliciesPage.L.home), timeoutMs, soft);
  }

  async clickWorkPlaceOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.workPlaceOption));
  }

  async expectWorkPlaceOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CompanyPoliciesPage.L.workPlaceOption), timeoutMs, soft);
  }

  async clickCompanyPolicies(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.companyPolicies));
  }

  async expectCompanyPoliciesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CompanyPoliciesPage.L.companyPolicies), timeoutMs, soft);
  }

  async clickClose(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.close));
  }

  async doubleClickClose(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.close));
  }

  async expectCloseVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CompanyPoliciesPage.L.close), timeoutMs, soft);
  }

  async clickCloseButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.closeButton));
  }

  async doubleClickCloseButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.closeButton));
  }

  async expectCloseButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CompanyPoliciesPage.L.closeButton), timeoutMs, soft);
  }

  async clickPrevious(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.previous));
  }

  async expectPreviousVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CompanyPoliciesPage.L.previous), timeoutMs, soft);
  }

  async clickNext(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.next));
  }

  async doubleClickNext(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.next));
  }

  async expectNextVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CompanyPoliciesPage.L.next), timeoutMs, soft);
  }

  async clickBreezingMinds(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.breezingMinds));
  }

  async expectBreezingMindsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CompanyPoliciesPage.L.breezingMinds), timeoutMs, soft);
  }

  async getPageTitle(): Promise<string> {
    return this.page.title();
  }

  /** Assert page title matches an expected string or regex. */
  async expectPageTitle(expected: string | RegExp, timeoutMs = 30_000): Promise<void> {
    await expectPageTitle(this.page, expected, timeoutMs);
  }

  /** Verify we are on the correct page using the title captured at record time. */
  async verifyOnPage(timeoutMs = 30_000): Promise<void> {
    await expectPageTitle(this.page, 'Company Policy - BreezingMinds ESS', timeoutMs);
  }

  async performLogout(): Promise<void> {
    await this.clickLogout();
  }

  // ── #content table ──────────────────────────────────────────────

  /** Text of any cell. row is 0-based; col is column name or 0-based index. */
  async getTable1TableText(row: number, col: number | string): Promise<string> {
    return this.table1.getText(row, col);
  }

  /** All text values for a column across every row. */
  async getTable1TableColumn(col: number | string): Promise<string[]> {
    return this.table1.getColumn(col);
  }

  /** All cell values for a row as { "Column Name": "value" }. */
  async getTable1TableRowData(row: number): Promise<Record<string, string>> {
    return this.table1.getRowData(row);
  }

  /** First row where col equals value (exact). Pass exact=false for contains match. */
  async findTable1TableRow(col: number | string, value: string, exact = true): Promise<number> {
    return this.table1.findRow(col, value, exact);
  }

  /** First row where any cell contains text (case-insensitive). */
  async findTable1TableRowByText(text: string): Promise<number> {
    return this.table1.findRowByText(text);
  }

  /** Total number of body rows. */
  async getTable1TableRowCount(): Promise<number> {
    return this.table1.rowCount();
  }

  /** Click the <a> link inside a cell. */
  async clickTable1TableLink(row: number, col: number | string): Promise<void> {
    return this.table1.clickLink(row, col);
  }

  /** href of the link inside a cell, or null if there is no link. */
  async getTable1TableLinkHref(row: number, col: number | string): Promise<string | null> {
    const cell = await this.table1.cell(row, col);
    const link = cell.locator('a');
    return (await link.count()) > 0 ? link.getAttribute('href') : null;
  }

  /** Check the row selection checkbox (idempotent). */
  async checkTable1TableRow(row: number): Promise<void> {
    const cb = this.table1.row(row).locator('input[type="checkbox"]').first();
    if (await cb.isChecked()) return;
    await cb.check({ force: true });
  }

  /** Uncheck the row selection checkbox (idempotent). */
  async uncheckTable1TableRow(row: number): Promise<void> {
    const cb = this.table1.row(row).locator('input[type="checkbox"]').first();
    if (!(await cb.isChecked())) return;
    await cb.uncheck({ force: true });
  }

  /** Whether the row selection checkbox is currently checked. */
  async isTable1TableRowChecked(row: number): Promise<boolean> {
    return this.table1.row(row).locator('input[type="checkbox"]').first().isChecked();
  }

  /** Current state of the toggle switch (role="switch") in the row — true = on/active. */
  async getTable1TableSwitchState(row: number): Promise<boolean> {
    return this.table1.getSwitchState(row);
  }

  /** Toggle the switch in a row. Pass targetState=true/false to set explicitly. */
  async toggleTable1TableSwitch(row: number, targetState?: boolean): Promise<void> {
    return this.table1.toggleSwitch(row, targetState);
  }

  /** Click a button in a row by optional label; omit label to click the last button (action menu). */
  async clickTable1TableButton(row: number, label?: string): Promise<void> {
    return this.table1.clickButton(row, label);
  }

  /** Click a named option inside an already-open row action dropdown. */
  async clickTable1TableMenuOption(label: string): Promise<void> {
    return this.table1.clickMenuOption(label);
  }

  /** Click a column header to sort. Call twice to reverse direction. */
  async sortTable1TableBy(col: string): Promise<void> {
    return this.table1.sortBy(col);
  }

  /** Locator for any element inside a row — toggles, buttons, custom controls. */
  getTable1TableInRow(row: number, selector: string): Locator {
    return this.table1.getInRow(row, selector);
  }


  async doubleClickEmployeeSelfService(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.employeeSelfService));
  }

  async longPressEmployeeSelfService(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.employeeSelfService));
  }

  async expectEmployeeSelfServiceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CompanyPoliciesPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CompanyPoliciesPage.L.employeeSelfService), expected, timeoutMs);
  }

  async expectEmployeeSelfServiceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CompanyPoliciesPage.L.employeeSelfService), substring, timeoutMs);
  }

  async expectEmployeeSelfServiceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CompanyPoliciesPage.L.employeeSelfService), value, timeoutMs);
  }

  async expectEmployeeSelfServiceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CompanyPoliciesPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CompanyPoliciesPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CompanyPoliciesPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CompanyPoliciesPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CompanyPoliciesPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CompanyPoliciesPage.L.employeeSelfService), count, timeoutMs);
  }

  async scrollEmployeeSelfServiceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.employeeSelfService));
  }

  async doubleClickJagadeeshMLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.jagadeeshMLink));
  }

  async longPressJagadeeshMLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.jagadeeshMLink));
  }

  async expectJagadeeshMLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CompanyPoliciesPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CompanyPoliciesPage.L.jagadeeshMLink), expected, timeoutMs);
  }

  async expectJagadeeshMLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CompanyPoliciesPage.L.jagadeeshMLink), substring, timeoutMs);
  }

  async expectJagadeeshMLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CompanyPoliciesPage.L.jagadeeshMLink), value, timeoutMs);
  }

  async expectJagadeeshMLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CompanyPoliciesPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CompanyPoliciesPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CompanyPoliciesPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CompanyPoliciesPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CompanyPoliciesPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CompanyPoliciesPage.L.jagadeeshMLink), count, timeoutMs);
  }

  async scrollJagadeeshMLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.jagadeeshMLink));
  }

  async doubleClickCover(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.cover));
  }

  async longPressCover(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.cover));
  }

  async expectCoverHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CompanyPoliciesPage.L.cover), timeoutMs);
  }

  async expectCoverText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CompanyPoliciesPage.L.cover), expected, timeoutMs);
  }

  async expectCoverContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CompanyPoliciesPage.L.cover), substring, timeoutMs);
  }

  async expectCoverValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CompanyPoliciesPage.L.cover), value, timeoutMs);
  }

  async expectCoverEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CompanyPoliciesPage.L.cover), timeoutMs);
  }

  async expectCoverDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CompanyPoliciesPage.L.cover), timeoutMs);
  }

  async expectCoverChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CompanyPoliciesPage.L.cover), timeoutMs);
  }

  async expectCoverUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CompanyPoliciesPage.L.cover), timeoutMs);
  }

  async expectCoverFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CompanyPoliciesPage.L.cover), timeoutMs);
  }

  async expectCoverCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CompanyPoliciesPage.L.cover), count, timeoutMs);
  }

  async scrollCoverIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.cover));
  }

  async doubleClickDashboard(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.dashboard));
  }

  async longPressDashboard(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.dashboard));
  }

  async expectDashboardHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CompanyPoliciesPage.L.dashboard), timeoutMs);
  }

  async expectDashboardText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CompanyPoliciesPage.L.dashboard), expected, timeoutMs);
  }

  async expectDashboardContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CompanyPoliciesPage.L.dashboard), substring, timeoutMs);
  }

  async expectDashboardValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CompanyPoliciesPage.L.dashboard), value, timeoutMs);
  }

  async expectDashboardEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CompanyPoliciesPage.L.dashboard), timeoutMs);
  }

  async expectDashboardDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CompanyPoliciesPage.L.dashboard), timeoutMs);
  }

  async expectDashboardChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CompanyPoliciesPage.L.dashboard), timeoutMs);
  }

  async expectDashboardUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CompanyPoliciesPage.L.dashboard), timeoutMs);
  }

  async expectDashboardFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CompanyPoliciesPage.L.dashboard), timeoutMs);
  }

  async expectDashboardCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CompanyPoliciesPage.L.dashboard), count, timeoutMs);
  }

  async scrollDashboardIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.dashboard));
  }

  async doubleClickMyWorkspace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.myWorkspace));
  }

  async longPressMyWorkspace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.myWorkspace));
  }

  async expectMyWorkspaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CompanyPoliciesPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CompanyPoliciesPage.L.myWorkspace), expected, timeoutMs);
  }

  async expectMyWorkspaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CompanyPoliciesPage.L.myWorkspace), substring, timeoutMs);
  }

  async expectMyWorkspaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CompanyPoliciesPage.L.myWorkspace), value, timeoutMs);
  }

  async expectMyWorkspaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CompanyPoliciesPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CompanyPoliciesPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CompanyPoliciesPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CompanyPoliciesPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CompanyPoliciesPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CompanyPoliciesPage.L.myWorkspace), count, timeoutMs);
  }

  async scrollMyWorkspaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.myWorkspace));
  }

  async doubleClickTeamWorkspace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.teamWorkspace));
  }

  async longPressTeamWorkspace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.teamWorkspace));
  }

  async expectTeamWorkspaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CompanyPoliciesPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CompanyPoliciesPage.L.teamWorkspace), expected, timeoutMs);
  }

  async expectTeamWorkspaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CompanyPoliciesPage.L.teamWorkspace), substring, timeoutMs);
  }

  async expectTeamWorkspaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CompanyPoliciesPage.L.teamWorkspace), value, timeoutMs);
  }

  async expectTeamWorkspaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CompanyPoliciesPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CompanyPoliciesPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CompanyPoliciesPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CompanyPoliciesPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CompanyPoliciesPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CompanyPoliciesPage.L.teamWorkspace), count, timeoutMs);
  }

  async scrollTeamWorkspaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.teamWorkspace));
  }

  async doubleClickWorkPlace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.workPlace));
  }

  async longPressWorkPlace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.workPlace));
  }

  async expectWorkPlaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CompanyPoliciesPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CompanyPoliciesPage.L.workPlace), expected, timeoutMs);
  }

  async expectWorkPlaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CompanyPoliciesPage.L.workPlace), substring, timeoutMs);
  }

  async expectWorkPlaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CompanyPoliciesPage.L.workPlace), value, timeoutMs);
  }

  async expectWorkPlaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CompanyPoliciesPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CompanyPoliciesPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CompanyPoliciesPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CompanyPoliciesPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CompanyPoliciesPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CompanyPoliciesPage.L.workPlace), count, timeoutMs);
  }

  async scrollWorkPlaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.workPlace));
  }

  async doubleClickCompanyPoliciesWorkPlace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.companyPoliciesWorkPlace));
  }

  async longPressCompanyPoliciesWorkPlace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.companyPoliciesWorkPlace));
  }

  async expectCompanyPoliciesWorkPlaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CompanyPoliciesPage.L.companyPoliciesWorkPlace), timeoutMs);
  }

  async expectCompanyPoliciesWorkPlaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CompanyPoliciesPage.L.companyPoliciesWorkPlace), expected, timeoutMs);
  }

  async expectCompanyPoliciesWorkPlaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CompanyPoliciesPage.L.companyPoliciesWorkPlace), substring, timeoutMs);
  }

  async expectCompanyPoliciesWorkPlaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CompanyPoliciesPage.L.companyPoliciesWorkPlace), value, timeoutMs);
  }

  async expectCompanyPoliciesWorkPlaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CompanyPoliciesPage.L.companyPoliciesWorkPlace), timeoutMs);
  }

  async expectCompanyPoliciesWorkPlaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CompanyPoliciesPage.L.companyPoliciesWorkPlace), timeoutMs);
  }

  async expectCompanyPoliciesWorkPlaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CompanyPoliciesPage.L.companyPoliciesWorkPlace), timeoutMs);
  }

  async expectCompanyPoliciesWorkPlaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CompanyPoliciesPage.L.companyPoliciesWorkPlace), timeoutMs);
  }

  async expectCompanyPoliciesWorkPlaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CompanyPoliciesPage.L.companyPoliciesWorkPlace), timeoutMs);
  }

  async expectCompanyPoliciesWorkPlaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CompanyPoliciesPage.L.companyPoliciesWorkPlace), count, timeoutMs);
  }

  async scrollCompanyPoliciesWorkPlaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.companyPoliciesWorkPlace));
  }

  async doubleClickEmployeeDirectory(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.employeeDirectory));
  }

  async longPressEmployeeDirectory(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.employeeDirectory));
  }

  async expectEmployeeDirectoryHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CompanyPoliciesPage.L.employeeDirectory), timeoutMs);
  }

  async expectEmployeeDirectoryText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CompanyPoliciesPage.L.employeeDirectory), expected, timeoutMs);
  }

  async expectEmployeeDirectoryContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CompanyPoliciesPage.L.employeeDirectory), substring, timeoutMs);
  }

  async expectEmployeeDirectoryValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CompanyPoliciesPage.L.employeeDirectory), value, timeoutMs);
  }

  async expectEmployeeDirectoryEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CompanyPoliciesPage.L.employeeDirectory), timeoutMs);
  }

  async expectEmployeeDirectoryDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CompanyPoliciesPage.L.employeeDirectory), timeoutMs);
  }

  async expectEmployeeDirectoryChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CompanyPoliciesPage.L.employeeDirectory), timeoutMs);
  }

  async expectEmployeeDirectoryUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CompanyPoliciesPage.L.employeeDirectory), timeoutMs);
  }

  async expectEmployeeDirectoryFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CompanyPoliciesPage.L.employeeDirectory), timeoutMs);
  }

  async expectEmployeeDirectoryCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CompanyPoliciesPage.L.employeeDirectory), count, timeoutMs);
  }

  async scrollEmployeeDirectoryIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.employeeDirectory));
  }

  async doubleClickEmployeeReferrals(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.employeeReferrals));
  }

  async longPressEmployeeReferrals(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.employeeReferrals));
  }

  async expectEmployeeReferralsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CompanyPoliciesPage.L.employeeReferrals), timeoutMs);
  }

  async expectEmployeeReferralsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CompanyPoliciesPage.L.employeeReferrals), expected, timeoutMs);
  }

  async expectEmployeeReferralsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CompanyPoliciesPage.L.employeeReferrals), substring, timeoutMs);
  }

  async expectEmployeeReferralsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CompanyPoliciesPage.L.employeeReferrals), value, timeoutMs);
  }

  async expectEmployeeReferralsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CompanyPoliciesPage.L.employeeReferrals), timeoutMs);
  }

  async expectEmployeeReferralsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CompanyPoliciesPage.L.employeeReferrals), timeoutMs);
  }

  async expectEmployeeReferralsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CompanyPoliciesPage.L.employeeReferrals), timeoutMs);
  }

  async expectEmployeeReferralsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CompanyPoliciesPage.L.employeeReferrals), timeoutMs);
  }

  async expectEmployeeReferralsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CompanyPoliciesPage.L.employeeReferrals), timeoutMs);
  }

  async expectEmployeeReferralsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CompanyPoliciesPage.L.employeeReferrals), count, timeoutMs);
  }

  async scrollEmployeeReferralsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.employeeReferrals));
  }

  async doubleClickEscalationMatrix(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.escalationMatrix));
  }

  async longPressEscalationMatrix(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.escalationMatrix));
  }

  async expectEscalationMatrixHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CompanyPoliciesPage.L.escalationMatrix), timeoutMs);
  }

  async expectEscalationMatrixText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CompanyPoliciesPage.L.escalationMatrix), expected, timeoutMs);
  }

  async expectEscalationMatrixContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CompanyPoliciesPage.L.escalationMatrix), substring, timeoutMs);
  }

  async expectEscalationMatrixValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CompanyPoliciesPage.L.escalationMatrix), value, timeoutMs);
  }

  async expectEscalationMatrixEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CompanyPoliciesPage.L.escalationMatrix), timeoutMs);
  }

  async expectEscalationMatrixDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CompanyPoliciesPage.L.escalationMatrix), timeoutMs);
  }

  async expectEscalationMatrixChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CompanyPoliciesPage.L.escalationMatrix), timeoutMs);
  }

  async expectEscalationMatrixUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CompanyPoliciesPage.L.escalationMatrix), timeoutMs);
  }

  async expectEscalationMatrixFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CompanyPoliciesPage.L.escalationMatrix), timeoutMs);
  }

  async expectEscalationMatrixCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CompanyPoliciesPage.L.escalationMatrix), count, timeoutMs);
  }

  async scrollEscalationMatrixIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.escalationMatrix));
  }

  async doubleClickHelpDirectory(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.helpDirectory));
  }

  async longPressHelpDirectory(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.helpDirectory));
  }

  async expectHelpDirectoryHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CompanyPoliciesPage.L.helpDirectory), timeoutMs);
  }

  async expectHelpDirectoryText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CompanyPoliciesPage.L.helpDirectory), expected, timeoutMs);
  }

  async expectHelpDirectoryContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CompanyPoliciesPage.L.helpDirectory), substring, timeoutMs);
  }

  async expectHelpDirectoryValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CompanyPoliciesPage.L.helpDirectory), value, timeoutMs);
  }

  async expectHelpDirectoryEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CompanyPoliciesPage.L.helpDirectory), timeoutMs);
  }

  async expectHelpDirectoryDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CompanyPoliciesPage.L.helpDirectory), timeoutMs);
  }

  async expectHelpDirectoryChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CompanyPoliciesPage.L.helpDirectory), timeoutMs);
  }

  async expectHelpDirectoryUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CompanyPoliciesPage.L.helpDirectory), timeoutMs);
  }

  async expectHelpDirectoryFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CompanyPoliciesPage.L.helpDirectory), timeoutMs);
  }

  async expectHelpDirectoryCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CompanyPoliciesPage.L.helpDirectory), count, timeoutMs);
  }

  async scrollHelpDirectoryIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.helpDirectory));
  }

  async doubleClickHolidayCalendar(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.holidayCalendar));
  }

  async longPressHolidayCalendar(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.holidayCalendar));
  }

  async expectHolidayCalendarHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CompanyPoliciesPage.L.holidayCalendar), timeoutMs);
  }

  async expectHolidayCalendarText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CompanyPoliciesPage.L.holidayCalendar), expected, timeoutMs);
  }

  async expectHolidayCalendarContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CompanyPoliciesPage.L.holidayCalendar), substring, timeoutMs);
  }

  async expectHolidayCalendarValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CompanyPoliciesPage.L.holidayCalendar), value, timeoutMs);
  }

  async expectHolidayCalendarEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CompanyPoliciesPage.L.holidayCalendar), timeoutMs);
  }

  async expectHolidayCalendarDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CompanyPoliciesPage.L.holidayCalendar), timeoutMs);
  }

  async expectHolidayCalendarChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CompanyPoliciesPage.L.holidayCalendar), timeoutMs);
  }

  async expectHolidayCalendarUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CompanyPoliciesPage.L.holidayCalendar), timeoutMs);
  }

  async expectHolidayCalendarFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CompanyPoliciesPage.L.holidayCalendar), timeoutMs);
  }

  async expectHolidayCalendarCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CompanyPoliciesPage.L.holidayCalendar), count, timeoutMs);
  }

  async scrollHolidayCalendarIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.holidayCalendar));
  }

  async doubleClickOrganizationStructure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.organizationStructure));
  }

  async longPressOrganizationStructure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.organizationStructure));
  }

  async expectOrganizationStructureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CompanyPoliciesPage.L.organizationStructure), timeoutMs);
  }

  async expectOrganizationStructureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CompanyPoliciesPage.L.organizationStructure), expected, timeoutMs);
  }

  async expectOrganizationStructureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CompanyPoliciesPage.L.organizationStructure), substring, timeoutMs);
  }

  async expectOrganizationStructureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CompanyPoliciesPage.L.organizationStructure), value, timeoutMs);
  }

  async expectOrganizationStructureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CompanyPoliciesPage.L.organizationStructure), timeoutMs);
  }

  async expectOrganizationStructureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CompanyPoliciesPage.L.organizationStructure), timeoutMs);
  }

  async expectOrganizationStructureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CompanyPoliciesPage.L.organizationStructure), timeoutMs);
  }

  async expectOrganizationStructureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CompanyPoliciesPage.L.organizationStructure), timeoutMs);
  }

  async expectOrganizationStructureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CompanyPoliciesPage.L.organizationStructure), timeoutMs);
  }

  async expectOrganizationStructureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CompanyPoliciesPage.L.organizationStructure), count, timeoutMs);
  }

  async scrollOrganizationStructureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.organizationStructure));
  }

  async doubleClickOpenPositions(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.openPositions));
  }

  async longPressOpenPositions(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.openPositions));
  }

  async expectOpenPositionsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CompanyPoliciesPage.L.openPositions), timeoutMs);
  }

  async expectOpenPositionsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CompanyPoliciesPage.L.openPositions), expected, timeoutMs);
  }

  async expectOpenPositionsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CompanyPoliciesPage.L.openPositions), substring, timeoutMs);
  }

  async expectOpenPositionsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CompanyPoliciesPage.L.openPositions), value, timeoutMs);
  }

  async expectOpenPositionsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CompanyPoliciesPage.L.openPositions), timeoutMs);
  }

  async expectOpenPositionsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CompanyPoliciesPage.L.openPositions), timeoutMs);
  }

  async expectOpenPositionsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CompanyPoliciesPage.L.openPositions), timeoutMs);
  }

  async expectOpenPositionsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CompanyPoliciesPage.L.openPositions), timeoutMs);
  }

  async expectOpenPositionsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CompanyPoliciesPage.L.openPositions), timeoutMs);
  }

  async expectOpenPositionsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CompanyPoliciesPage.L.openPositions), count, timeoutMs);
  }

  async scrollOpenPositionsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.openPositions));
  }

  async doubleClickLogout(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.logout));
  }

  async longPressLogout(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.logout));
  }

  async expectLogoutHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CompanyPoliciesPage.L.logout), timeoutMs);
  }

  async expectLogoutText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CompanyPoliciesPage.L.logout), expected, timeoutMs);
  }

  async expectLogoutContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CompanyPoliciesPage.L.logout), substring, timeoutMs);
  }

  async expectLogoutValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CompanyPoliciesPage.L.logout), value, timeoutMs);
  }

  async expectLogoutEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CompanyPoliciesPage.L.logout), timeoutMs);
  }

  async expectLogoutDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CompanyPoliciesPage.L.logout), timeoutMs);
  }

  async expectLogoutChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CompanyPoliciesPage.L.logout), timeoutMs);
  }

  async expectLogoutUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CompanyPoliciesPage.L.logout), timeoutMs);
  }

  async expectLogoutFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CompanyPoliciesPage.L.logout), timeoutMs);
  }

  async expectLogoutCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CompanyPoliciesPage.L.logout), count, timeoutMs);
  }

  async scrollLogoutIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.logout));
  }

  async doubleClickHideNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.hideNavigation));
  }

  async longPressHideNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.hideNavigation));
  }

  async expectHideNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CompanyPoliciesPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CompanyPoliciesPage.L.hideNavigation), expected, timeoutMs);
  }

  async expectHideNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CompanyPoliciesPage.L.hideNavigation), substring, timeoutMs);
  }

  async expectHideNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CompanyPoliciesPage.L.hideNavigation), value, timeoutMs);
  }

  async expectHideNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CompanyPoliciesPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CompanyPoliciesPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CompanyPoliciesPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CompanyPoliciesPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CompanyPoliciesPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CompanyPoliciesPage.L.hideNavigation), count, timeoutMs);
  }

  async scrollHideNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.hideNavigation));
  }

  async doubleClickMinifyNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.minifyNavigation));
  }

  async longPressMinifyNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.minifyNavigation));
  }

  async expectMinifyNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CompanyPoliciesPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CompanyPoliciesPage.L.minifyNavigation), expected, timeoutMs);
  }

  async expectMinifyNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CompanyPoliciesPage.L.minifyNavigation), substring, timeoutMs);
  }

  async expectMinifyNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CompanyPoliciesPage.L.minifyNavigation), value, timeoutMs);
  }

  async expectMinifyNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CompanyPoliciesPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CompanyPoliciesPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CompanyPoliciesPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CompanyPoliciesPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CompanyPoliciesPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CompanyPoliciesPage.L.minifyNavigation), count, timeoutMs);
  }

  async scrollMinifyNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.minifyNavigation));
  }

  async doubleClickLockNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.lockNavigation));
  }

  async longPressLockNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.lockNavigation));
  }

  async expectLockNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CompanyPoliciesPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CompanyPoliciesPage.L.lockNavigation), expected, timeoutMs);
  }

  async expectLockNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CompanyPoliciesPage.L.lockNavigation), substring, timeoutMs);
  }

  async expectLockNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CompanyPoliciesPage.L.lockNavigation), value, timeoutMs);
  }

  async expectLockNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CompanyPoliciesPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CompanyPoliciesPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CompanyPoliciesPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CompanyPoliciesPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CompanyPoliciesPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CompanyPoliciesPage.L.lockNavigation), count, timeoutMs);
  }

  async scrollLockNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.lockNavigation));
  }

  async doubleClickYouGot0Unread(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.youGot0Unread));
  }

  async longPressYouGot0Unread(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.youGot0Unread));
  }

  async expectYouGot0UnreadHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CompanyPoliciesPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CompanyPoliciesPage.L.youGot0Unread), expected, timeoutMs);
  }

  async expectYouGot0UnreadContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CompanyPoliciesPage.L.youGot0Unread), substring, timeoutMs);
  }

  async expectYouGot0UnreadValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CompanyPoliciesPage.L.youGot0Unread), value, timeoutMs);
  }

  async expectYouGot0UnreadEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CompanyPoliciesPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CompanyPoliciesPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CompanyPoliciesPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CompanyPoliciesPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CompanyPoliciesPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CompanyPoliciesPage.L.youGot0Unread), count, timeoutMs);
  }

  async scrollYouGot0UnreadIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.youGot0Unread));
  }

  async doubleClickMyApps(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.myApps));
  }

  async longPressMyApps(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.myApps));
  }

  async expectMyAppsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CompanyPoliciesPage.L.myApps), timeoutMs);
  }

  async expectMyAppsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CompanyPoliciesPage.L.myApps), expected, timeoutMs);
  }

  async expectMyAppsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CompanyPoliciesPage.L.myApps), substring, timeoutMs);
  }

  async expectMyAppsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CompanyPoliciesPage.L.myApps), value, timeoutMs);
  }

  async expectMyAppsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CompanyPoliciesPage.L.myApps), timeoutMs);
  }

  async expectMyAppsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CompanyPoliciesPage.L.myApps), timeoutMs);
  }

  async expectMyAppsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CompanyPoliciesPage.L.myApps), timeoutMs);
  }

  async expectMyAppsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CompanyPoliciesPage.L.myApps), timeoutMs);
  }

  async expectMyAppsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CompanyPoliciesPage.L.myApps), timeoutMs);
  }

  async expectMyAppsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CompanyPoliciesPage.L.myApps), count, timeoutMs);
  }

  async scrollMyAppsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.myApps));
  }

  async doubleClickMyProfile(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.myProfile));
  }

  async longPressMyProfile(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.myProfile));
  }

  async expectMyProfileHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CompanyPoliciesPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CompanyPoliciesPage.L.myProfile), expected, timeoutMs);
  }

  async expectMyProfileContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CompanyPoliciesPage.L.myProfile), substring, timeoutMs);
  }

  async expectMyProfileValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CompanyPoliciesPage.L.myProfile), value, timeoutMs);
  }

  async expectMyProfileEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CompanyPoliciesPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CompanyPoliciesPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CompanyPoliciesPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CompanyPoliciesPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CompanyPoliciesPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CompanyPoliciesPage.L.myProfile), count, timeoutMs);
  }

  async scrollMyProfileIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.myProfile));
  }

  async doubleClickHome(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.home));
  }

  async longPressHome(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.home));
  }

  async expectHomeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CompanyPoliciesPage.L.home), timeoutMs);
  }

  async expectHomeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CompanyPoliciesPage.L.home), expected, timeoutMs);
  }

  async expectHomeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CompanyPoliciesPage.L.home), substring, timeoutMs);
  }

  async expectHomeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CompanyPoliciesPage.L.home), value, timeoutMs);
  }

  async expectHomeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CompanyPoliciesPage.L.home), timeoutMs);
  }

  async expectHomeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CompanyPoliciesPage.L.home), timeoutMs);
  }

  async expectHomeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CompanyPoliciesPage.L.home), timeoutMs);
  }

  async expectHomeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CompanyPoliciesPage.L.home), timeoutMs);
  }

  async expectHomeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CompanyPoliciesPage.L.home), timeoutMs);
  }

  async expectHomeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CompanyPoliciesPage.L.home), count, timeoutMs);
  }

  async scrollHomeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.home));
  }

  async doubleClickWorkPlaceOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.workPlaceOption));
  }

  async longPressWorkPlaceOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.workPlaceOption));
  }

  async expectWorkPlaceOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CompanyPoliciesPage.L.workPlaceOption), timeoutMs);
  }

  async expectWorkPlaceOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CompanyPoliciesPage.L.workPlaceOption), expected, timeoutMs);
  }

  async expectWorkPlaceOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CompanyPoliciesPage.L.workPlaceOption), substring, timeoutMs);
  }

  async expectWorkPlaceOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CompanyPoliciesPage.L.workPlaceOption), value, timeoutMs);
  }

  async expectWorkPlaceOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CompanyPoliciesPage.L.workPlaceOption), timeoutMs);
  }

  async expectWorkPlaceOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CompanyPoliciesPage.L.workPlaceOption), timeoutMs);
  }

  async expectWorkPlaceOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CompanyPoliciesPage.L.workPlaceOption), timeoutMs);
  }

  async expectWorkPlaceOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CompanyPoliciesPage.L.workPlaceOption), timeoutMs);
  }

  async expectWorkPlaceOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CompanyPoliciesPage.L.workPlaceOption), timeoutMs);
  }

  async expectWorkPlaceOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CompanyPoliciesPage.L.workPlaceOption), count, timeoutMs);
  }

  async scrollWorkPlaceOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.workPlaceOption));
  }

  async doubleClickCompanyPolicies(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.companyPolicies));
  }

  async longPressCompanyPolicies(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.companyPolicies));
  }

  async expectCompanyPoliciesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CompanyPoliciesPage.L.companyPolicies), timeoutMs);
  }

  async expectCompanyPoliciesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CompanyPoliciesPage.L.companyPolicies), expected, timeoutMs);
  }

  async expectCompanyPoliciesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CompanyPoliciesPage.L.companyPolicies), substring, timeoutMs);
  }

  async expectCompanyPoliciesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CompanyPoliciesPage.L.companyPolicies), value, timeoutMs);
  }

  async expectCompanyPoliciesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CompanyPoliciesPage.L.companyPolicies), timeoutMs);
  }

  async expectCompanyPoliciesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CompanyPoliciesPage.L.companyPolicies), timeoutMs);
  }

  async expectCompanyPoliciesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CompanyPoliciesPage.L.companyPolicies), timeoutMs);
  }

  async expectCompanyPoliciesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CompanyPoliciesPage.L.companyPolicies), timeoutMs);
  }

  async expectCompanyPoliciesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CompanyPoliciesPage.L.companyPolicies), timeoutMs);
  }

  async expectCompanyPoliciesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CompanyPoliciesPage.L.companyPolicies), count, timeoutMs);
  }

  async scrollCompanyPoliciesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.companyPolicies));
  }

  async longPressClose(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.close));
  }

  async expectCloseHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CompanyPoliciesPage.L.close), timeoutMs);
  }

  async expectCloseText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CompanyPoliciesPage.L.close), expected, timeoutMs);
  }

  async expectCloseContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CompanyPoliciesPage.L.close), substring, timeoutMs);
  }

  async expectCloseValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CompanyPoliciesPage.L.close), value, timeoutMs);
  }

  async expectCloseEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CompanyPoliciesPage.L.close), timeoutMs);
  }

  async expectCloseDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CompanyPoliciesPage.L.close), timeoutMs);
  }

  async expectCloseChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CompanyPoliciesPage.L.close), timeoutMs);
  }

  async expectCloseUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CompanyPoliciesPage.L.close), timeoutMs);
  }

  async expectCloseFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CompanyPoliciesPage.L.close), timeoutMs);
  }

  async expectCloseCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CompanyPoliciesPage.L.close), count, timeoutMs);
  }

  async scrollCloseIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.close));
  }

  async longPressCloseButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.closeButton));
  }

  async expectCloseButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CompanyPoliciesPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CompanyPoliciesPage.L.closeButton), expected, timeoutMs);
  }

  async expectCloseButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CompanyPoliciesPage.L.closeButton), substring, timeoutMs);
  }

  async expectCloseButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CompanyPoliciesPage.L.closeButton), value, timeoutMs);
  }

  async expectCloseButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CompanyPoliciesPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CompanyPoliciesPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CompanyPoliciesPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CompanyPoliciesPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CompanyPoliciesPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CompanyPoliciesPage.L.closeButton), count, timeoutMs);
  }

  async scrollCloseButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.closeButton));
  }

  async doubleClickPrevious(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.previous));
  }

  async longPressPrevious(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.previous));
  }

  async expectPreviousHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CompanyPoliciesPage.L.previous), timeoutMs);
  }

  async expectPreviousText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CompanyPoliciesPage.L.previous), expected, timeoutMs);
  }

  async expectPreviousContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CompanyPoliciesPage.L.previous), substring, timeoutMs);
  }

  async expectPreviousValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CompanyPoliciesPage.L.previous), value, timeoutMs);
  }

  async expectPreviousEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CompanyPoliciesPage.L.previous), timeoutMs);
  }

  async expectPreviousDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CompanyPoliciesPage.L.previous), timeoutMs);
  }

  async expectPreviousChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CompanyPoliciesPage.L.previous), timeoutMs);
  }

  async expectPreviousUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CompanyPoliciesPage.L.previous), timeoutMs);
  }

  async expectPreviousFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CompanyPoliciesPage.L.previous), timeoutMs);
  }

  async expectPreviousCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CompanyPoliciesPage.L.previous), count, timeoutMs);
  }

  async scrollPreviousIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.previous));
  }

  async longPressNext(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.next));
  }

  async expectNextHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CompanyPoliciesPage.L.next), timeoutMs);
  }

  async expectNextText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CompanyPoliciesPage.L.next), expected, timeoutMs);
  }

  async expectNextContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CompanyPoliciesPage.L.next), substring, timeoutMs);
  }

  async expectNextValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CompanyPoliciesPage.L.next), value, timeoutMs);
  }

  async expectNextEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CompanyPoliciesPage.L.next), timeoutMs);
  }

  async expectNextDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CompanyPoliciesPage.L.next), timeoutMs);
  }

  async expectNextChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CompanyPoliciesPage.L.next), timeoutMs);
  }

  async expectNextUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CompanyPoliciesPage.L.next), timeoutMs);
  }

  async expectNextFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CompanyPoliciesPage.L.next), timeoutMs);
  }

  async expectNextCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CompanyPoliciesPage.L.next), count, timeoutMs);
  }

  async scrollNextIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.next));
  }

  async doubleClickBreezingMinds(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.breezingMinds));
  }

  async longPressBreezingMinds(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.breezingMinds));
  }

  async expectBreezingMindsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CompanyPoliciesPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CompanyPoliciesPage.L.breezingMinds), expected, timeoutMs);
  }

  async expectBreezingMindsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CompanyPoliciesPage.L.breezingMinds), substring, timeoutMs);
  }

  async expectBreezingMindsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CompanyPoliciesPage.L.breezingMinds), value, timeoutMs);
  }

  async expectBreezingMindsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CompanyPoliciesPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CompanyPoliciesPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CompanyPoliciesPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CompanyPoliciesPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CompanyPoliciesPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CompanyPoliciesPage.L.breezingMinds), count, timeoutMs);
  }

  async scrollBreezingMindsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CompanyPoliciesPage.L.breezingMinds));
  }

}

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

export class SetGoalsKrakpiPage {
  private static readonly L = {
    employeeSelfService: { strategy: 'role' as const, value: 'Employee Self Service', role: 'link', actionKind: 'link' as const },
    jagadeeshMLink: { strategy: 'text' as const, value: 'Jagadeesh M', role: 'generic', actionKind: 'link' as const },
    cover: { strategy: 'altText' as const, value: 'cover', role: 'img', actionKind: 'generic' as const },
    dashboard: { strategy: 'role' as const, value: 'Dashboard', role: 'link', actionKind: 'link' as const },
    myWorkspace: { strategy: 'title' as const, value: 'My Workspace', role: 'generic', actionKind: 'link' as const },
    teamWorkspace: { strategy: 'title' as const, value: 'Team Workspace', role: 'generic', actionKind: 'link' as const },
    attendanceTime: { strategy: 'title' as const, value: 'Attendance & Time', role: 'generic', actionKind: 'link' as const },
    finance: { strategy: 'title' as const, value: 'Finance', role: 'generic', actionKind: 'link' as const },
    performance: { strategy: 'title' as const, value: 'Performance', role: 'generic', actionKind: 'link' as const },
    probationReviews: { strategy: 'role' as const, value: 'Probation Reviews', role: 'link', actionKind: 'link' as const },
    setGoalsKraKpi: { strategy: 'role' as const, value: 'Set Goals (KRA/KPI)', role: 'link', actionKind: 'link' as const },
    teamReviews: { strategy: 'role' as const, value: 'Team Reviews', role: 'link', actionKind: 'link' as const },
    teamResignation: { strategy: 'role' as const, value: 'Team Resignation', role: 'link', actionKind: 'link' as const },
    workPlace: { strategy: 'title' as const, value: 'Work Place', role: 'generic', actionKind: 'link' as const },
    logout: { strategy: 'css' as const, value: '#idLogout[title="Logout"]', role: 'generic', actionKind: 'link' as const },
    hideNavigation: { strategy: 'title' as const, value: 'Hide Navigation', role: 'link', actionKind: 'link' as const },
    minifyNavigation: { strategy: 'title' as const, value: 'Minify Navigation', role: 'link', actionKind: 'link' as const },
    lockNavigation: { strategy: 'title' as const, value: 'Lock Navigation', role: 'link', actionKind: 'link' as const },
    youGot0Unread: { strategy: 'css' as const, value: '#notificationTrigger[title="You got 0 unread notifications"]', role: 'link', actionKind: 'link' as const },
    myApps: { strategy: 'title' as const, value: 'My Apps', role: 'link', actionKind: 'link' as const },
    myProfile: { strategy: 'title' as const, value: 'My Profile', role: 'link', actionKind: 'link' as const },
    home: { strategy: 'role' as const, value: 'Home', role: 'link', actionKind: 'link' as const },
    teamWorkspaceOption: { strategy: 'role' as const, value: 'Team Workspace', role: 'option', actionKind: 'generic' as const },
    performanceOption: { strategy: 'role' as const, value: 'Performance', role: 'option', actionKind: 'generic' as const },
    setGoalsKraKpiOption: { strategy: 'role' as const, value: 'Set Goals (KRA/KPI)', role: 'option', actionKind: 'generic' as const },
    searchFilter: { strategy: 'role' as const, value: 'Search & Filter', role: 'heading', level: 2, actionKind: 'text' as const },
    employee: { strategy: 'css' as const, value: '#employee[name="employee"]', role: 'combobox', actionKind: 'combobox' as const },
    selectEmployee: { strategy: 'role' as const, value: 'Select Employee', role: 'combobox', actionKind: 'generic' as const },
    selectEmployeeSelectEmployee: { strategy: 'css' as const, value: '#select2-employee-container', role: 'textbox', actionKind: 'generic' as const },
    fiscalYear: { strategy: 'css' as const, value: '#fiscal_year[name="fiscal_year"]', role: 'combobox', actionKind: 'combobox' as const },
    fy20262027: { strategy: 'role' as const, value: '× FY 2026-2027', role: 'combobox', actionKind: 'generic' as const },
    fy20262027Fy20262027: { strategy: 'css' as const, value: '#select2-fiscal_year-container[title=" FY 2026-2027"]', role: 'textbox', actionKind: 'generic' as const },
    search: { strategy: 'css' as const, value: '#search-button', role: 'button', actionKind: 'button' as const },
    reset: { strategy: 'css' as const, value: '#reset-button', role: 'button', actionKind: 'button' as const },
    previous: { strategy: 'role' as const, value: '« Previous', role: 'option', actionKind: 'generic' as const },
    next: { strategy: 'role' as const, value: 'Next »', role: 'button', actionKind: 'button' as const },
    close: { strategy: 'role' as const, value: '×', role: 'button', actionKind: 'button' as const },
    closeButton: { strategy: 'role' as const, value: '×', role: 'button', actionKind: 'button' as const },
    breezingMinds: { strategy: 'role' as const, value: 'ESS', role: 'link', actionKind: 'link' as const },
  } as const;

  readonly table1: WebTable; // columns: ["Employee Name", "Designation", "Assigned Periods", "Created on", "Updated on", "Action"]

  constructor(private readonly page: Page) {
    this.table1 = webTable(this.page, '#js-page-content table');
  }

  async clickEmployeeSelfService(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.employeeSelfService));
  }

  async expectEmployeeSelfServiceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.employeeSelfService), timeoutMs, soft);
  }

  async clickJagadeeshMLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.jagadeeshMLink));
  }

  async expectJagadeeshMLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.jagadeeshMLink), timeoutMs, soft);
  }

  async clickCover(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.cover));
  }

  async expectCoverVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.cover), timeoutMs, soft);
  }

  async clickDashboard(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.dashboard));
  }

  async expectDashboardVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.dashboard), timeoutMs, soft);
  }

  async clickMyWorkspace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.myWorkspace));
  }

  async expectMyWorkspaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.myWorkspace), timeoutMs, soft);
  }

  async clickTeamWorkspace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.teamWorkspace));
  }

  async expectTeamWorkspaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.teamWorkspace), timeoutMs, soft);
  }

  async clickAttendanceTime(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.attendanceTime));
  }

  async expectAttendanceTimeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.attendanceTime), timeoutMs, soft);
  }

  async clickFinance(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.finance));
  }

  async expectFinanceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.finance), timeoutMs, soft);
  }

  async clickPerformance(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.performance));
  }

  async expectPerformanceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.performance), timeoutMs, soft);
  }

  async clickProbationReviews(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.probationReviews));
  }

  async expectProbationReviewsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.probationReviews), timeoutMs, soft);
  }

  async clickSetGoalsKraKpi(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.setGoalsKraKpi));
  }

  async expectSetGoalsKraKpiVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.setGoalsKraKpi), timeoutMs, soft);
  }

  async clickTeamReviews(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.teamReviews));
  }

  async expectTeamReviewsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.teamReviews), timeoutMs, soft);
  }

  async clickTeamResignation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.teamResignation));
  }

  async expectTeamResignationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.teamResignation), timeoutMs, soft);
  }

  async clickWorkPlace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.workPlace));
  }

  async expectWorkPlaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.workPlace), timeoutMs, soft);
  }

  async clickLogout(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.logout));
  }

  async expectLogoutVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.logout), timeoutMs, soft);
  }

  async clickHideNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.hideNavigation));
  }

  async expectHideNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.hideNavigation), timeoutMs, soft);
  }

  async clickMinifyNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.minifyNavigation));
  }

  async expectMinifyNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.minifyNavigation), timeoutMs, soft);
  }

  async clickLockNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.lockNavigation));
  }

  async expectLockNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.lockNavigation), timeoutMs, soft);
  }

  async clickYouGot0Unread(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.youGot0Unread));
  }

  async expectYouGot0UnreadVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.youGot0Unread), timeoutMs, soft);
  }

  async clickMyApps(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.myApps));
  }

  async expectMyAppsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.myApps), timeoutMs, soft);
  }

  async clickMyProfile(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.myProfile));
  }

  async expectMyProfileVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.myProfile), timeoutMs, soft);
  }

  async clickHome(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.home));
  }

  async expectHomeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.home), timeoutMs, soft);
  }

  async clickTeamWorkspaceOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.teamWorkspaceOption));
  }

  async expectTeamWorkspaceOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.teamWorkspaceOption), timeoutMs, soft);
  }

  async clickPerformanceOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.performanceOption));
  }

  async expectPerformanceOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.performanceOption), timeoutMs, soft);
  }

  async clickSetGoalsKraKpiOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.setGoalsKraKpiOption));
  }

  async expectSetGoalsKraKpiOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.setGoalsKraKpiOption), timeoutMs, soft);
  }

  async getInnerTextSearchFilter(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.searchFilter));
  }

  async expectSearchFilterVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.searchFilter), timeoutMs, soft);
  }

  async selectEmployee(value: string): Promise<void> {
    await selectOptionWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.employee), value);
  }

  async expectEmployeeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.employee), timeoutMs, soft);
  }

  async clickSelectEmployee(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.selectEmployee));
  }

  async expectSelectEmployeeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.selectEmployee), timeoutMs, soft);
  }

  async clickSelectEmployeeSelectEmployee(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.selectEmployeeSelectEmployee));
  }

  async expectSelectEmployeeSelectEmployeeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.selectEmployeeSelectEmployee), timeoutMs, soft);
  }

  async selectFiscalYear(value: string): Promise<void> {
    await selectOptionWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.fiscalYear), value);
  }

  async expectFiscalYearVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.fiscalYear), timeoutMs, soft);
  }

  async clickFy20262027(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.fy20262027));
  }

  async expectFy20262027Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.fy20262027), timeoutMs, soft);
  }

  async clickFy20262027Fy20262027(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.fy20262027Fy20262027));
  }

  async expectFy20262027Fy20262027Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.fy20262027Fy20262027), timeoutMs, soft);
  }

  async clickSearch(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.search));
  }

  async doubleClickSearch(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.search));
  }

  async expectSearchVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.search), timeoutMs, soft);
  }

  async clickReset(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.reset));
  }

  async doubleClickReset(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.reset));
  }

  async expectResetVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.reset), timeoutMs, soft);
  }

  async clickPrevious(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.previous));
  }

  async expectPreviousVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.previous), timeoutMs, soft);
  }

  async clickNext(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.next));
  }

  async doubleClickNext(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.next));
  }

  async expectNextVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.next), timeoutMs, soft);
  }

  async clickClose(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.close));
  }

  async doubleClickClose(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.close));
  }

  async expectCloseVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.close), timeoutMs, soft);
  }

  async clickCloseButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.closeButton));
  }

  async doubleClickCloseButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.closeButton));
  }

  async expectCloseButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.closeButton), timeoutMs, soft);
  }

  async clickBreezingMinds(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.breezingMinds));
  }

  async expectBreezingMindsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, SetGoalsKrakpiPage.L.breezingMinds), timeoutMs, soft);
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
    await expectPageTitle(this.page, 'Assign KRA/KPI - BreezingMinds ESS', timeoutMs);
  }

  async performLogout(): Promise<void> {
    await this.clickLogout();
  }

  // ── #js-page-content table ──────────────────────────────────────────────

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
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.employeeSelfService));
  }

  async longPressEmployeeSelfService(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.employeeSelfService));
  }

  async expectEmployeeSelfServiceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.employeeSelfService), expected, timeoutMs);
  }

  async expectEmployeeSelfServiceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.employeeSelfService), substring, timeoutMs);
  }

  async expectEmployeeSelfServiceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.employeeSelfService), value, timeoutMs);
  }

  async expectEmployeeSelfServiceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.employeeSelfService), count, timeoutMs);
  }

  async scrollEmployeeSelfServiceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.employeeSelfService));
  }

  async doubleClickJagadeeshMLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.jagadeeshMLink));
  }

  async longPressJagadeeshMLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.jagadeeshMLink));
  }

  async expectJagadeeshMLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.jagadeeshMLink), expected, timeoutMs);
  }

  async expectJagadeeshMLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.jagadeeshMLink), substring, timeoutMs);
  }

  async expectJagadeeshMLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.jagadeeshMLink), value, timeoutMs);
  }

  async expectJagadeeshMLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.jagadeeshMLink), count, timeoutMs);
  }

  async scrollJagadeeshMLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.jagadeeshMLink));
  }

  async doubleClickCover(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.cover));
  }

  async longPressCover(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.cover));
  }

  async expectCoverHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.cover), timeoutMs);
  }

  async expectCoverText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.cover), expected, timeoutMs);
  }

  async expectCoverContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.cover), substring, timeoutMs);
  }

  async expectCoverValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.cover), value, timeoutMs);
  }

  async expectCoverEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.cover), timeoutMs);
  }

  async expectCoverDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.cover), timeoutMs);
  }

  async expectCoverChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.cover), timeoutMs);
  }

  async expectCoverUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.cover), timeoutMs);
  }

  async expectCoverFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.cover), timeoutMs);
  }

  async expectCoverCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.cover), count, timeoutMs);
  }

  async scrollCoverIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.cover));
  }

  async doubleClickDashboard(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.dashboard));
  }

  async longPressDashboard(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.dashboard));
  }

  async expectDashboardHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.dashboard), timeoutMs);
  }

  async expectDashboardText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.dashboard), expected, timeoutMs);
  }

  async expectDashboardContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.dashboard), substring, timeoutMs);
  }

  async expectDashboardValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.dashboard), value, timeoutMs);
  }

  async expectDashboardEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.dashboard), timeoutMs);
  }

  async expectDashboardDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.dashboard), timeoutMs);
  }

  async expectDashboardChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.dashboard), timeoutMs);
  }

  async expectDashboardUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.dashboard), timeoutMs);
  }

  async expectDashboardFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.dashboard), timeoutMs);
  }

  async expectDashboardCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.dashboard), count, timeoutMs);
  }

  async scrollDashboardIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.dashboard));
  }

  async doubleClickMyWorkspace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.myWorkspace));
  }

  async longPressMyWorkspace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.myWorkspace));
  }

  async expectMyWorkspaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.myWorkspace), expected, timeoutMs);
  }

  async expectMyWorkspaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.myWorkspace), substring, timeoutMs);
  }

  async expectMyWorkspaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.myWorkspace), value, timeoutMs);
  }

  async expectMyWorkspaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.myWorkspace), count, timeoutMs);
  }

  async scrollMyWorkspaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.myWorkspace));
  }

  async doubleClickTeamWorkspace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.teamWorkspace));
  }

  async longPressTeamWorkspace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.teamWorkspace));
  }

  async expectTeamWorkspaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.teamWorkspace), expected, timeoutMs);
  }

  async expectTeamWorkspaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.teamWorkspace), substring, timeoutMs);
  }

  async expectTeamWorkspaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.teamWorkspace), value, timeoutMs);
  }

  async expectTeamWorkspaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.teamWorkspace), count, timeoutMs);
  }

  async scrollTeamWorkspaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.teamWorkspace));
  }

  async doubleClickAttendanceTime(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.attendanceTime));
  }

  async longPressAttendanceTime(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.attendanceTime));
  }

  async expectAttendanceTimeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.attendanceTime), expected, timeoutMs);
  }

  async expectAttendanceTimeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.attendanceTime), substring, timeoutMs);
  }

  async expectAttendanceTimeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.attendanceTime), value, timeoutMs);
  }

  async expectAttendanceTimeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.attendanceTime), count, timeoutMs);
  }

  async scrollAttendanceTimeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.attendanceTime));
  }

  async doubleClickFinance(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.finance));
  }

  async longPressFinance(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.finance));
  }

  async expectFinanceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.finance), timeoutMs);
  }

  async expectFinanceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.finance), expected, timeoutMs);
  }

  async expectFinanceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.finance), substring, timeoutMs);
  }

  async expectFinanceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.finance), value, timeoutMs);
  }

  async expectFinanceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.finance), timeoutMs);
  }

  async expectFinanceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.finance), timeoutMs);
  }

  async expectFinanceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.finance), timeoutMs);
  }

  async expectFinanceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.finance), timeoutMs);
  }

  async expectFinanceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.finance), timeoutMs);
  }

  async expectFinanceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.finance), count, timeoutMs);
  }

  async scrollFinanceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.finance));
  }

  async doubleClickPerformance(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.performance));
  }

  async longPressPerformance(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.performance));
  }

  async expectPerformanceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.performance), timeoutMs);
  }

  async expectPerformanceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.performance), expected, timeoutMs);
  }

  async expectPerformanceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.performance), substring, timeoutMs);
  }

  async expectPerformanceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.performance), value, timeoutMs);
  }

  async expectPerformanceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.performance), timeoutMs);
  }

  async expectPerformanceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.performance), timeoutMs);
  }

  async expectPerformanceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.performance), timeoutMs);
  }

  async expectPerformanceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.performance), timeoutMs);
  }

  async expectPerformanceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.performance), timeoutMs);
  }

  async expectPerformanceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.performance), count, timeoutMs);
  }

  async scrollPerformanceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.performance));
  }

  async doubleClickProbationReviews(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.probationReviews));
  }

  async longPressProbationReviews(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.probationReviews));
  }

  async expectProbationReviewsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.probationReviews), timeoutMs);
  }

  async expectProbationReviewsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.probationReviews), expected, timeoutMs);
  }

  async expectProbationReviewsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.probationReviews), substring, timeoutMs);
  }

  async expectProbationReviewsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.probationReviews), value, timeoutMs);
  }

  async expectProbationReviewsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.probationReviews), timeoutMs);
  }

  async expectProbationReviewsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.probationReviews), timeoutMs);
  }

  async expectProbationReviewsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.probationReviews), timeoutMs);
  }

  async expectProbationReviewsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.probationReviews), timeoutMs);
  }

  async expectProbationReviewsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.probationReviews), timeoutMs);
  }

  async expectProbationReviewsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.probationReviews), count, timeoutMs);
  }

  async scrollProbationReviewsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.probationReviews));
  }

  async doubleClickSetGoalsKraKpi(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.setGoalsKraKpi));
  }

  async longPressSetGoalsKraKpi(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.setGoalsKraKpi));
  }

  async expectSetGoalsKraKpiHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.setGoalsKraKpi), timeoutMs);
  }

  async expectSetGoalsKraKpiText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.setGoalsKraKpi), expected, timeoutMs);
  }

  async expectSetGoalsKraKpiContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.setGoalsKraKpi), substring, timeoutMs);
  }

  async expectSetGoalsKraKpiValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.setGoalsKraKpi), value, timeoutMs);
  }

  async expectSetGoalsKraKpiEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.setGoalsKraKpi), timeoutMs);
  }

  async expectSetGoalsKraKpiDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.setGoalsKraKpi), timeoutMs);
  }

  async expectSetGoalsKraKpiChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.setGoalsKraKpi), timeoutMs);
  }

  async expectSetGoalsKraKpiUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.setGoalsKraKpi), timeoutMs);
  }

  async expectSetGoalsKraKpiFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.setGoalsKraKpi), timeoutMs);
  }

  async expectSetGoalsKraKpiCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.setGoalsKraKpi), count, timeoutMs);
  }

  async scrollSetGoalsKraKpiIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.setGoalsKraKpi));
  }

  async doubleClickTeamReviews(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.teamReviews));
  }

  async longPressTeamReviews(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.teamReviews));
  }

  async expectTeamReviewsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.teamReviews), timeoutMs);
  }

  async expectTeamReviewsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.teamReviews), expected, timeoutMs);
  }

  async expectTeamReviewsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.teamReviews), substring, timeoutMs);
  }

  async expectTeamReviewsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.teamReviews), value, timeoutMs);
  }

  async expectTeamReviewsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.teamReviews), timeoutMs);
  }

  async expectTeamReviewsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.teamReviews), timeoutMs);
  }

  async expectTeamReviewsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.teamReviews), timeoutMs);
  }

  async expectTeamReviewsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.teamReviews), timeoutMs);
  }

  async expectTeamReviewsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.teamReviews), timeoutMs);
  }

  async expectTeamReviewsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.teamReviews), count, timeoutMs);
  }

  async scrollTeamReviewsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.teamReviews));
  }

  async doubleClickTeamResignation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.teamResignation));
  }

  async longPressTeamResignation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.teamResignation));
  }

  async expectTeamResignationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.teamResignation), timeoutMs);
  }

  async expectTeamResignationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.teamResignation), expected, timeoutMs);
  }

  async expectTeamResignationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.teamResignation), substring, timeoutMs);
  }

  async expectTeamResignationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.teamResignation), value, timeoutMs);
  }

  async expectTeamResignationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.teamResignation), timeoutMs);
  }

  async expectTeamResignationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.teamResignation), timeoutMs);
  }

  async expectTeamResignationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.teamResignation), timeoutMs);
  }

  async expectTeamResignationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.teamResignation), timeoutMs);
  }

  async expectTeamResignationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.teamResignation), timeoutMs);
  }

  async expectTeamResignationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.teamResignation), count, timeoutMs);
  }

  async scrollTeamResignationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.teamResignation));
  }

  async doubleClickWorkPlace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.workPlace));
  }

  async longPressWorkPlace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.workPlace));
  }

  async expectWorkPlaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.workPlace), expected, timeoutMs);
  }

  async expectWorkPlaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.workPlace), substring, timeoutMs);
  }

  async expectWorkPlaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.workPlace), value, timeoutMs);
  }

  async expectWorkPlaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.workPlace), count, timeoutMs);
  }

  async scrollWorkPlaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.workPlace));
  }

  async doubleClickLogout(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.logout));
  }

  async longPressLogout(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.logout));
  }

  async expectLogoutHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.logout), timeoutMs);
  }

  async expectLogoutText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.logout), expected, timeoutMs);
  }

  async expectLogoutContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.logout), substring, timeoutMs);
  }

  async expectLogoutValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.logout), value, timeoutMs);
  }

  async expectLogoutEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.logout), timeoutMs);
  }

  async expectLogoutDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.logout), timeoutMs);
  }

  async expectLogoutChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.logout), timeoutMs);
  }

  async expectLogoutUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.logout), timeoutMs);
  }

  async expectLogoutFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.logout), timeoutMs);
  }

  async expectLogoutCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.logout), count, timeoutMs);
  }

  async scrollLogoutIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.logout));
  }

  async doubleClickHideNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.hideNavigation));
  }

  async longPressHideNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.hideNavigation));
  }

  async expectHideNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.hideNavigation), expected, timeoutMs);
  }

  async expectHideNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.hideNavigation), substring, timeoutMs);
  }

  async expectHideNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.hideNavigation), value, timeoutMs);
  }

  async expectHideNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.hideNavigation), count, timeoutMs);
  }

  async scrollHideNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.hideNavigation));
  }

  async doubleClickMinifyNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.minifyNavigation));
  }

  async longPressMinifyNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.minifyNavigation));
  }

  async expectMinifyNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.minifyNavigation), expected, timeoutMs);
  }

  async expectMinifyNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.minifyNavigation), substring, timeoutMs);
  }

  async expectMinifyNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.minifyNavigation), value, timeoutMs);
  }

  async expectMinifyNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.minifyNavigation), count, timeoutMs);
  }

  async scrollMinifyNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.minifyNavigation));
  }

  async doubleClickLockNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.lockNavigation));
  }

  async longPressLockNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.lockNavigation));
  }

  async expectLockNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.lockNavigation), expected, timeoutMs);
  }

  async expectLockNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.lockNavigation), substring, timeoutMs);
  }

  async expectLockNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.lockNavigation), value, timeoutMs);
  }

  async expectLockNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.lockNavigation), count, timeoutMs);
  }

  async scrollLockNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.lockNavigation));
  }

  async doubleClickYouGot0Unread(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.youGot0Unread));
  }

  async longPressYouGot0Unread(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.youGot0Unread));
  }

  async expectYouGot0UnreadHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.youGot0Unread), expected, timeoutMs);
  }

  async expectYouGot0UnreadContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.youGot0Unread), substring, timeoutMs);
  }

  async expectYouGot0UnreadValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.youGot0Unread), value, timeoutMs);
  }

  async expectYouGot0UnreadEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.youGot0Unread), count, timeoutMs);
  }

  async scrollYouGot0UnreadIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.youGot0Unread));
  }

  async doubleClickMyApps(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.myApps));
  }

  async longPressMyApps(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.myApps));
  }

  async expectMyAppsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.myApps), timeoutMs);
  }

  async expectMyAppsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.myApps), expected, timeoutMs);
  }

  async expectMyAppsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.myApps), substring, timeoutMs);
  }

  async expectMyAppsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.myApps), value, timeoutMs);
  }

  async expectMyAppsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.myApps), timeoutMs);
  }

  async expectMyAppsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.myApps), timeoutMs);
  }

  async expectMyAppsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.myApps), timeoutMs);
  }

  async expectMyAppsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.myApps), timeoutMs);
  }

  async expectMyAppsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.myApps), timeoutMs);
  }

  async expectMyAppsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.myApps), count, timeoutMs);
  }

  async scrollMyAppsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.myApps));
  }

  async doubleClickMyProfile(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.myProfile));
  }

  async longPressMyProfile(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.myProfile));
  }

  async expectMyProfileHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.myProfile), expected, timeoutMs);
  }

  async expectMyProfileContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.myProfile), substring, timeoutMs);
  }

  async expectMyProfileValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.myProfile), value, timeoutMs);
  }

  async expectMyProfileEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.myProfile), count, timeoutMs);
  }

  async scrollMyProfileIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.myProfile));
  }

  async doubleClickHome(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.home));
  }

  async longPressHome(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.home));
  }

  async expectHomeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.home), timeoutMs);
  }

  async expectHomeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.home), expected, timeoutMs);
  }

  async expectHomeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.home), substring, timeoutMs);
  }

  async expectHomeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.home), value, timeoutMs);
  }

  async expectHomeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.home), timeoutMs);
  }

  async expectHomeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.home), timeoutMs);
  }

  async expectHomeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.home), timeoutMs);
  }

  async expectHomeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.home), timeoutMs);
  }

  async expectHomeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.home), timeoutMs);
  }

  async expectHomeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.home), count, timeoutMs);
  }

  async scrollHomeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.home));
  }

  async doubleClickTeamWorkspaceOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.teamWorkspaceOption));
  }

  async longPressTeamWorkspaceOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.teamWorkspaceOption));
  }

  async expectTeamWorkspaceOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.teamWorkspaceOption), timeoutMs);
  }

  async expectTeamWorkspaceOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.teamWorkspaceOption), expected, timeoutMs);
  }

  async expectTeamWorkspaceOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.teamWorkspaceOption), substring, timeoutMs);
  }

  async expectTeamWorkspaceOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.teamWorkspaceOption), value, timeoutMs);
  }

  async expectTeamWorkspaceOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.teamWorkspaceOption), timeoutMs);
  }

  async expectTeamWorkspaceOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.teamWorkspaceOption), timeoutMs);
  }

  async expectTeamWorkspaceOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.teamWorkspaceOption), timeoutMs);
  }

  async expectTeamWorkspaceOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.teamWorkspaceOption), timeoutMs);
  }

  async expectTeamWorkspaceOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.teamWorkspaceOption), timeoutMs);
  }

  async expectTeamWorkspaceOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.teamWorkspaceOption), count, timeoutMs);
  }

  async scrollTeamWorkspaceOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.teamWorkspaceOption));
  }

  async doubleClickPerformanceOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.performanceOption));
  }

  async longPressPerformanceOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.performanceOption));
  }

  async expectPerformanceOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.performanceOption), timeoutMs);
  }

  async expectPerformanceOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.performanceOption), expected, timeoutMs);
  }

  async expectPerformanceOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.performanceOption), substring, timeoutMs);
  }

  async expectPerformanceOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.performanceOption), value, timeoutMs);
  }

  async expectPerformanceOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.performanceOption), timeoutMs);
  }

  async expectPerformanceOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.performanceOption), timeoutMs);
  }

  async expectPerformanceOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.performanceOption), timeoutMs);
  }

  async expectPerformanceOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.performanceOption), timeoutMs);
  }

  async expectPerformanceOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.performanceOption), timeoutMs);
  }

  async expectPerformanceOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.performanceOption), count, timeoutMs);
  }

  async scrollPerformanceOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.performanceOption));
  }

  async doubleClickSetGoalsKraKpiOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.setGoalsKraKpiOption));
  }

  async longPressSetGoalsKraKpiOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.setGoalsKraKpiOption));
  }

  async expectSetGoalsKraKpiOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.setGoalsKraKpiOption), timeoutMs);
  }

  async expectSetGoalsKraKpiOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.setGoalsKraKpiOption), expected, timeoutMs);
  }

  async expectSetGoalsKraKpiOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.setGoalsKraKpiOption), substring, timeoutMs);
  }

  async expectSetGoalsKraKpiOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.setGoalsKraKpiOption), value, timeoutMs);
  }

  async expectSetGoalsKraKpiOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.setGoalsKraKpiOption), timeoutMs);
  }

  async expectSetGoalsKraKpiOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.setGoalsKraKpiOption), timeoutMs);
  }

  async expectSetGoalsKraKpiOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.setGoalsKraKpiOption), timeoutMs);
  }

  async expectSetGoalsKraKpiOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.setGoalsKraKpiOption), timeoutMs);
  }

  async expectSetGoalsKraKpiOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.setGoalsKraKpiOption), timeoutMs);
  }

  async expectSetGoalsKraKpiOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.setGoalsKraKpiOption), count, timeoutMs);
  }

  async scrollSetGoalsKraKpiOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.setGoalsKraKpiOption));
  }

  async clickSearchFilter(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.searchFilter));
  }

  async doubleClickSearchFilter(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.searchFilter));
  }

  async longPressSearchFilter(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.searchFilter));
  }

  async expectSearchFilterHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.searchFilter), expected, timeoutMs);
  }

  async expectSearchFilterContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.searchFilter), substring, timeoutMs);
  }

  async expectSearchFilterValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.searchFilter), value, timeoutMs);
  }

  async expectSearchFilterEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.searchFilter), count, timeoutMs);
  }

  async scrollSearchFilterIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.searchFilter));
  }

  async expectEmployeeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.employee), timeoutMs);
  }

  async expectEmployeeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.employee), expected, timeoutMs);
  }

  async expectEmployeeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.employee), substring, timeoutMs);
  }

  async expectEmployeeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.employee), value, timeoutMs);
  }

  async expectEmployeeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.employee), timeoutMs);
  }

  async expectEmployeeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.employee), timeoutMs);
  }

  async expectEmployeeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.employee), timeoutMs);
  }

  async expectEmployeeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.employee), timeoutMs);
  }

  async expectEmployeeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.employee), timeoutMs);
  }

  async expectEmployeeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.employee), count, timeoutMs);
  }

  async scrollEmployeeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.employee));
  }

  async doubleClickSelectEmployee(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.selectEmployee));
  }

  async longPressSelectEmployee(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.selectEmployee));
  }

  async expectSelectEmployeeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.selectEmployee), timeoutMs);
  }

  async expectSelectEmployeeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.selectEmployee), expected, timeoutMs);
  }

  async expectSelectEmployeeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.selectEmployee), substring, timeoutMs);
  }

  async expectSelectEmployeeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.selectEmployee), value, timeoutMs);
  }

  async expectSelectEmployeeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.selectEmployee), timeoutMs);
  }

  async expectSelectEmployeeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.selectEmployee), timeoutMs);
  }

  async expectSelectEmployeeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.selectEmployee), timeoutMs);
  }

  async expectSelectEmployeeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.selectEmployee), timeoutMs);
  }

  async expectSelectEmployeeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.selectEmployee), timeoutMs);
  }

  async expectSelectEmployeeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.selectEmployee), count, timeoutMs);
  }

  async scrollSelectEmployeeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.selectEmployee));
  }

  async doubleClickSelectEmployeeSelectEmployee(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.selectEmployeeSelectEmployee));
  }

  async longPressSelectEmployeeSelectEmployee(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.selectEmployeeSelectEmployee));
  }

  async expectSelectEmployeeSelectEmployeeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.selectEmployeeSelectEmployee), timeoutMs);
  }

  async expectSelectEmployeeSelectEmployeeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.selectEmployeeSelectEmployee), expected, timeoutMs);
  }

  async expectSelectEmployeeSelectEmployeeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.selectEmployeeSelectEmployee), substring, timeoutMs);
  }

  async expectSelectEmployeeSelectEmployeeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.selectEmployeeSelectEmployee), value, timeoutMs);
  }

  async expectSelectEmployeeSelectEmployeeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.selectEmployeeSelectEmployee), timeoutMs);
  }

  async expectSelectEmployeeSelectEmployeeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.selectEmployeeSelectEmployee), timeoutMs);
  }

  async expectSelectEmployeeSelectEmployeeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.selectEmployeeSelectEmployee), timeoutMs);
  }

  async expectSelectEmployeeSelectEmployeeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.selectEmployeeSelectEmployee), timeoutMs);
  }

  async expectSelectEmployeeSelectEmployeeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.selectEmployeeSelectEmployee), timeoutMs);
  }

  async expectSelectEmployeeSelectEmployeeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.selectEmployeeSelectEmployee), count, timeoutMs);
  }

  async scrollSelectEmployeeSelectEmployeeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.selectEmployeeSelectEmployee));
  }

  async expectFiscalYearHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.fiscalYear), timeoutMs);
  }

  async expectFiscalYearText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.fiscalYear), expected, timeoutMs);
  }

  async expectFiscalYearContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.fiscalYear), substring, timeoutMs);
  }

  async expectFiscalYearValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.fiscalYear), value, timeoutMs);
  }

  async expectFiscalYearEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.fiscalYear), timeoutMs);
  }

  async expectFiscalYearDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.fiscalYear), timeoutMs);
  }

  async expectFiscalYearChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.fiscalYear), timeoutMs);
  }

  async expectFiscalYearUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.fiscalYear), timeoutMs);
  }

  async expectFiscalYearFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.fiscalYear), timeoutMs);
  }

  async expectFiscalYearCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.fiscalYear), count, timeoutMs);
  }

  async scrollFiscalYearIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.fiscalYear));
  }

  async doubleClickFy20262027(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.fy20262027));
  }

  async longPressFy20262027(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.fy20262027));
  }

  async expectFy20262027Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.fy20262027), timeoutMs);
  }

  async expectFy20262027Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.fy20262027), expected, timeoutMs);
  }

  async expectFy20262027ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.fy20262027), substring, timeoutMs);
  }

  async expectFy20262027Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.fy20262027), value, timeoutMs);
  }

  async expectFy20262027Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.fy20262027), timeoutMs);
  }

  async expectFy20262027Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.fy20262027), timeoutMs);
  }

  async expectFy20262027Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.fy20262027), timeoutMs);
  }

  async expectFy20262027Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.fy20262027), timeoutMs);
  }

  async expectFy20262027Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.fy20262027), timeoutMs);
  }

  async expectFy20262027Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.fy20262027), count, timeoutMs);
  }

  async scrollFy20262027IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.fy20262027));
  }

  async doubleClickFy20262027Fy20262027(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.fy20262027Fy20262027));
  }

  async longPressFy20262027Fy20262027(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.fy20262027Fy20262027));
  }

  async expectFy20262027Fy20262027Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.fy20262027Fy20262027), timeoutMs);
  }

  async expectFy20262027Fy20262027Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.fy20262027Fy20262027), expected, timeoutMs);
  }

  async expectFy20262027Fy20262027ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.fy20262027Fy20262027), substring, timeoutMs);
  }

  async expectFy20262027Fy20262027Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.fy20262027Fy20262027), value, timeoutMs);
  }

  async expectFy20262027Fy20262027Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.fy20262027Fy20262027), timeoutMs);
  }

  async expectFy20262027Fy20262027Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.fy20262027Fy20262027), timeoutMs);
  }

  async expectFy20262027Fy20262027Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.fy20262027Fy20262027), timeoutMs);
  }

  async expectFy20262027Fy20262027Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.fy20262027Fy20262027), timeoutMs);
  }

  async expectFy20262027Fy20262027Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.fy20262027Fy20262027), timeoutMs);
  }

  async expectFy20262027Fy20262027Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.fy20262027Fy20262027), count, timeoutMs);
  }

  async scrollFy20262027Fy20262027IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.fy20262027Fy20262027));
  }

  async longPressSearch(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.search));
  }

  async expectSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.search), timeoutMs);
  }

  async expectSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.search), expected, timeoutMs);
  }

  async expectSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.search), substring, timeoutMs);
  }

  async expectSearchValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.search), value, timeoutMs);
  }

  async expectSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.search), timeoutMs);
  }

  async expectSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.search), timeoutMs);
  }

  async expectSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.search), timeoutMs);
  }

  async expectSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.search), timeoutMs);
  }

  async expectSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.search), timeoutMs);
  }

  async expectSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.search), count, timeoutMs);
  }

  async scrollSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.search));
  }

  async longPressReset(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.reset));
  }

  async expectResetHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.reset), timeoutMs);
  }

  async expectResetText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.reset), expected, timeoutMs);
  }

  async expectResetContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.reset), substring, timeoutMs);
  }

  async expectResetValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.reset), value, timeoutMs);
  }

  async expectResetEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.reset), timeoutMs);
  }

  async expectResetDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.reset), timeoutMs);
  }

  async expectResetChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.reset), timeoutMs);
  }

  async expectResetUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.reset), timeoutMs);
  }

  async expectResetFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.reset), timeoutMs);
  }

  async expectResetCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.reset), count, timeoutMs);
  }

  async scrollResetIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.reset));
  }

  async doubleClickPrevious(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.previous));
  }

  async longPressPrevious(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.previous));
  }

  async expectPreviousHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.previous), timeoutMs);
  }

  async expectPreviousText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.previous), expected, timeoutMs);
  }

  async expectPreviousContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.previous), substring, timeoutMs);
  }

  async expectPreviousValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.previous), value, timeoutMs);
  }

  async expectPreviousEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.previous), timeoutMs);
  }

  async expectPreviousDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.previous), timeoutMs);
  }

  async expectPreviousChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.previous), timeoutMs);
  }

  async expectPreviousUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.previous), timeoutMs);
  }

  async expectPreviousFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.previous), timeoutMs);
  }

  async expectPreviousCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.previous), count, timeoutMs);
  }

  async scrollPreviousIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.previous));
  }

  async longPressNext(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.next));
  }

  async expectNextHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.next), timeoutMs);
  }

  async expectNextText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.next), expected, timeoutMs);
  }

  async expectNextContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.next), substring, timeoutMs);
  }

  async expectNextValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.next), value, timeoutMs);
  }

  async expectNextEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.next), timeoutMs);
  }

  async expectNextDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.next), timeoutMs);
  }

  async expectNextChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.next), timeoutMs);
  }

  async expectNextUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.next), timeoutMs);
  }

  async expectNextFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.next), timeoutMs);
  }

  async expectNextCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.next), count, timeoutMs);
  }

  async scrollNextIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.next));
  }

  async longPressClose(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.close));
  }

  async expectCloseHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.close), timeoutMs);
  }

  async expectCloseText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.close), expected, timeoutMs);
  }

  async expectCloseContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.close), substring, timeoutMs);
  }

  async expectCloseValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.close), value, timeoutMs);
  }

  async expectCloseEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.close), timeoutMs);
  }

  async expectCloseDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.close), timeoutMs);
  }

  async expectCloseChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.close), timeoutMs);
  }

  async expectCloseUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.close), timeoutMs);
  }

  async expectCloseFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.close), timeoutMs);
  }

  async expectCloseCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.close), count, timeoutMs);
  }

  async scrollCloseIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.close));
  }

  async longPressCloseButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.closeButton));
  }

  async expectCloseButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.closeButton), expected, timeoutMs);
  }

  async expectCloseButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.closeButton), substring, timeoutMs);
  }

  async expectCloseButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.closeButton), value, timeoutMs);
  }

  async expectCloseButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.closeButton), count, timeoutMs);
  }

  async scrollCloseButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.closeButton));
  }

  async doubleClickBreezingMinds(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.breezingMinds));
  }

  async longPressBreezingMinds(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.breezingMinds));
  }

  async expectBreezingMindsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SetGoalsKrakpiPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SetGoalsKrakpiPage.L.breezingMinds), expected, timeoutMs);
  }

  async expectBreezingMindsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SetGoalsKrakpiPage.L.breezingMinds), substring, timeoutMs);
  }

  async expectBreezingMindsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SetGoalsKrakpiPage.L.breezingMinds), value, timeoutMs);
  }

  async expectBreezingMindsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SetGoalsKrakpiPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SetGoalsKrakpiPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SetGoalsKrakpiPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SetGoalsKrakpiPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SetGoalsKrakpiPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SetGoalsKrakpiPage.L.breezingMinds), count, timeoutMs);
  }

  async scrollBreezingMindsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SetGoalsKrakpiPage.L.breezingMinds));
  }

}

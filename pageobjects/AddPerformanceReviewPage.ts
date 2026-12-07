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

export class AddPerformanceReviewPage {
  private static readonly L = {
    employeeSelfService: { strategy: 'role' as const, value: 'Employee Self Service', role: 'link', actionKind: 'link' as const },
    jagadeeshMLink: { strategy: 'text' as const, value: 'Jagadeesh M', role: 'generic', actionKind: 'link' as const },
    cover: { strategy: 'altText' as const, value: 'cover', role: 'img', actionKind: 'generic' as const },
    dashboard: { strategy: 'role' as const, value: 'Dashboard', role: 'link', actionKind: 'link' as const },
    myWorkspace: { strategy: 'title' as const, value: 'My Workspace', role: 'generic', actionKind: 'link' as const },
    announcement: { strategy: 'role' as const, value: 'Announcement', role: 'link', actionKind: 'link' as const },
    applyLeave: { strategy: 'role' as const, value: 'Apply Leave', role: 'link', actionKind: 'link' as const },
    attendanceTime: { strategy: 'title' as const, value: 'Attendance & Time', role: 'generic', actionKind: 'link' as const },
    compensationFinance: { strategy: 'title' as const, value: 'Compensation & Finance', role: 'generic', actionKind: 'link' as const },
    performanceReviews: { strategy: 'role' as const, value: 'Performance Reviews', role: 'link', actionKind: 'link' as const },
    resignation: { strategy: 'role' as const, value: 'Resignation', role: 'link', actionKind: 'link' as const },
    teamWorkspace: { strategy: 'title' as const, value: 'Team Workspace', role: 'generic', actionKind: 'link' as const },
    workPlace: { strategy: 'title' as const, value: 'Work Place', role: 'generic', actionKind: 'link' as const },
    logout: { strategy: 'css' as const, value: '#idLogout[title="Logout"]', role: 'generic', actionKind: 'link' as const },
    hideNavigation: { strategy: 'title' as const, value: 'Hide Navigation', role: 'link', actionKind: 'link' as const },
    minifyNavigation: { strategy: 'title' as const, value: 'Minify Navigation', role: 'link', actionKind: 'link' as const },
    lockNavigation: { strategy: 'title' as const, value: 'Lock Navigation', role: 'link', actionKind: 'link' as const },
    youGot0Unread: { strategy: 'css' as const, value: '#notificationTrigger[title="You got 0 unread notifications"]', role: 'link', actionKind: 'link' as const },
    myApps: { strategy: 'title' as const, value: 'My Apps', role: 'link', actionKind: 'link' as const },
    myProfile: { strategy: 'title' as const, value: 'My Profile', role: 'link', actionKind: 'link' as const },
    home: { strategy: 'role' as const, value: 'Home', role: 'link', actionKind: 'link' as const },
    myWorkspaceOption: { strategy: 'role' as const, value: 'My Workspace', role: 'option', actionKind: 'generic' as const },
    performanceReviewsOption: { strategy: 'role' as const, value: 'Performance Reviews', role: 'option', actionKind: 'generic' as const },
    fiscalYear: { strategy: 'css' as const, value: '#fiscal_year[name="fiscal_year"]', role: 'combobox', actionKind: 'combobox' as const },
    fy20262027: { strategy: 'role' as const, value: 'FY 2026-2027', role: 'combobox', actionKind: 'generic' as const },
    fy20262027Fy20262027: { strategy: 'css' as const, value: '#select2-fiscal_year-container[title=" FY 2026-2027"]', role: 'textbox', actionKind: 'generic' as const },
    selectPeriod: { strategy: 'role' as const, value: 'Select Period', role: 'heading', level: 2, actionKind: 'text' as const },
    h1AprSept: { strategy: 'role' as const, value: 'H1 (Apr - Sept)', role: 'button', actionKind: 'button' as const },
    h2OctMar: { strategy: 'role' as const, value: 'H2 (Oct - Mar)', role: 'button', actionKind: 'button' as const },
    kraKpi: { strategy: 'role' as const, value: 'KRA/KPI', role: 'heading', level: 2, actionKind: 'text' as const },
    jobKnowledge: { strategy: 'text' as const, value: '1. Job Knowledge & Productivity', role: 'generic', actionKind: 'link' as const },
    planningSchedulingProcessKnowledge: { strategy: 'text' as const, value: '2. Planning/Scheduling (Process, Knowledge sharing & Standard implementation)', role: 'generic', actionKind: 'link' as const },
    professionalSkills: { strategy: 'text' as const, value: '3. Professional Skills', role: 'generic', actionKind: 'link' as const },
    quality: { strategy: 'text' as const, value: '4. Quality', role: 'generic', actionKind: 'link' as const },
    goalsObjectives: { strategy: 'role' as const, value: 'Goals & Objectives', role: 'heading', level: 2, actionKind: 'text' as const },
    close: { strategy: 'role' as const, value: '×', role: 'button', actionKind: 'button' as const },
    closeButton: { strategy: 'role' as const, value: '×', role: 'button', actionKind: 'button' as const },
    breezingMinds: { strategy: 'role' as const, value: 'ESS', role: 'link', actionKind: 'link' as const },
  } as const;

  readonly table1: WebTable; // columns: ["KPI", "Weightage", "Self Rating", "Self Comment"]
  readonly table2: WebTable; // columns: ["KPI", "Weightage", "Self Rating", "Self Comment"]
  readonly table3: WebTable; // columns: ["KPI", "Weightage", "Self Rating", "Self Comment"]
  readonly table4: WebTable; // columns: ["KPI", "Weightage", "Self Rating", "Self Comment"]
  readonly table5: WebTable; // columns: ["Goal Name", "Comment"]

  constructor(private readonly page: Page) {
    this.table1 = webTable(this.page, '#collapse1 table');
    this.table2 = webTable(this.page, '#collapse2 table');
    this.table3 = webTable(this.page, '#collapse3 table');
    this.table4 = webTable(this.page, '#collapse4 table');
    this.table5 = webTable(this.page, '#panel-1 table');
  }

  async clickEmployeeSelfService(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.employeeSelfService));
  }

  async expectEmployeeSelfServiceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.employeeSelfService), timeoutMs, soft);
  }

  async clickJagadeeshMLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.jagadeeshMLink));
  }

  async expectJagadeeshMLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.jagadeeshMLink), timeoutMs, soft);
  }

  async clickCover(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.cover));
  }

  async expectCoverVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.cover), timeoutMs, soft);
  }

  async clickDashboard(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.dashboard));
  }

  async expectDashboardVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.dashboard), timeoutMs, soft);
  }

  async clickMyWorkspace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.myWorkspace));
  }

  async expectMyWorkspaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.myWorkspace), timeoutMs, soft);
  }

  async clickAnnouncement(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.announcement));
  }

  async expectAnnouncementVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.announcement), timeoutMs, soft);
  }

  async clickApplyLeave(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.applyLeave));
  }

  async expectApplyLeaveVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.applyLeave), timeoutMs, soft);
  }

  async clickAttendanceTime(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.attendanceTime));
  }

  async expectAttendanceTimeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.attendanceTime), timeoutMs, soft);
  }

  async clickCompensationFinance(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.compensationFinance));
  }

  async expectCompensationFinanceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.compensationFinance), timeoutMs, soft);
  }

  async clickPerformanceReviews(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.performanceReviews));
  }

  async expectPerformanceReviewsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.performanceReviews), timeoutMs, soft);
  }

  async clickResignation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.resignation));
  }

  async expectResignationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.resignation), timeoutMs, soft);
  }

  async clickTeamWorkspace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.teamWorkspace));
  }

  async expectTeamWorkspaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.teamWorkspace), timeoutMs, soft);
  }

  async clickWorkPlace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.workPlace));
  }

  async expectWorkPlaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.workPlace), timeoutMs, soft);
  }

  async clickLogout(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.logout));
  }

  async expectLogoutVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.logout), timeoutMs, soft);
  }

  async clickHideNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.hideNavigation));
  }

  async expectHideNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.hideNavigation), timeoutMs, soft);
  }

  async clickMinifyNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.minifyNavigation));
  }

  async expectMinifyNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.minifyNavigation), timeoutMs, soft);
  }

  async clickLockNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.lockNavigation));
  }

  async expectLockNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.lockNavigation), timeoutMs, soft);
  }

  async clickYouGot0Unread(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.youGot0Unread));
  }

  async expectYouGot0UnreadVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.youGot0Unread), timeoutMs, soft);
  }

  async clickMyApps(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.myApps));
  }

  async expectMyAppsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.myApps), timeoutMs, soft);
  }

  async clickMyProfile(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.myProfile));
  }

  async expectMyProfileVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.myProfile), timeoutMs, soft);
  }

  async clickHome(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.home));
  }

  async expectHomeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.home), timeoutMs, soft);
  }

  async clickMyWorkspaceOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.myWorkspaceOption));
  }

  async expectMyWorkspaceOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.myWorkspaceOption), timeoutMs, soft);
  }

  async clickPerformanceReviewsOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.performanceReviewsOption));
  }

  async expectPerformanceReviewsOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.performanceReviewsOption), timeoutMs, soft);
  }

  async selectFiscalYear(value: string): Promise<void> {
    await selectOptionWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.fiscalYear), value);
  }

  async expectFiscalYearVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.fiscalYear), timeoutMs, soft);
  }

  async clickFy20262027(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.fy20262027));
  }

  async expectFy20262027Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.fy20262027), timeoutMs, soft);
  }

  async clickFy20262027Fy20262027(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.fy20262027Fy20262027));
  }

  async expectFy20262027Fy20262027Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.fy20262027Fy20262027), timeoutMs, soft);
  }

  async getInnerTextSelectPeriod(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.selectPeriod));
  }

  async expectSelectPeriodVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.selectPeriod), timeoutMs, soft);
  }

  async clickH1AprSept(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.h1AprSept));
  }

  async doubleClickH1AprSept(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.h1AprSept));
  }

  async expectH1AprSeptVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.h1AprSept), timeoutMs, soft);
  }

  async clickH2OctMar(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.h2OctMar));
  }

  async doubleClickH2OctMar(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.h2OctMar));
  }

  async expectH2OctMarVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.h2OctMar), timeoutMs, soft);
  }

  async getInnerTextKraKpi(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.kraKpi));
  }

  async expectKraKpiVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.kraKpi), timeoutMs, soft);
  }

  async clickJobKnowledge(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.jobKnowledge));
  }

  async expectJobKnowledgeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.jobKnowledge), timeoutMs, soft);
  }

  async clickPlanningSchedulingProcessKnowledge(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.planningSchedulingProcessKnowledge));
  }

  async expectPlanningSchedulingProcessKnowledgeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.planningSchedulingProcessKnowledge), timeoutMs, soft);
  }

  async clickProfessionalSkills(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.professionalSkills));
  }

  async expectProfessionalSkillsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.professionalSkills), timeoutMs, soft);
  }

  async clickQuality(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.quality));
  }

  async expectQualityVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.quality), timeoutMs, soft);
  }

  async getInnerTextGoalsObjectives(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.goalsObjectives));
  }

  async expectGoalsObjectivesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.goalsObjectives), timeoutMs, soft);
  }

  async clickClose(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.close));
  }

  async doubleClickClose(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.close));
  }

  async expectCloseVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.close), timeoutMs, soft);
  }

  async clickCloseButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.closeButton));
  }

  async doubleClickCloseButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.closeButton));
  }

  async expectCloseButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.closeButton), timeoutMs, soft);
  }

  async clickBreezingMinds(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.breezingMinds));
  }

  async expectBreezingMindsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPerformanceReviewPage.L.breezingMinds), timeoutMs, soft);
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
    await expectPageTitle(this.page, 'Add My Performance Review - BreezingMinds ESS', timeoutMs);
  }

  async performLogout(): Promise<void> {
    await this.clickLogout();
  }

  // ── #collapse1 table ──────────────────────────────────────────────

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

  // ── #collapse2 table ──────────────────────────────────────────────

  /** Text of any cell. row is 0-based; col is column name or 0-based index. */
  async getTable2TableText(row: number, col: number | string): Promise<string> {
    return this.table2.getText(row, col);
  }

  /** All text values for a column across every row. */
  async getTable2TableColumn(col: number | string): Promise<string[]> {
    return this.table2.getColumn(col);
  }

  /** All cell values for a row as { "Column Name": "value" }. */
  async getTable2TableRowData(row: number): Promise<Record<string, string>> {
    return this.table2.getRowData(row);
  }

  /** First row where col equals value (exact). Pass exact=false for contains match. */
  async findTable2TableRow(col: number | string, value: string, exact = true): Promise<number> {
    return this.table2.findRow(col, value, exact);
  }

  /** First row where any cell contains text (case-insensitive). */
  async findTable2TableRowByText(text: string): Promise<number> {
    return this.table2.findRowByText(text);
  }

  /** Total number of body rows. */
  async getTable2TableRowCount(): Promise<number> {
    return this.table2.rowCount();
  }

  /** Click the <a> link inside a cell. */
  async clickTable2TableLink(row: number, col: number | string): Promise<void> {
    return this.table2.clickLink(row, col);
  }

  /** href of the link inside a cell, or null if there is no link. */
  async getTable2TableLinkHref(row: number, col: number | string): Promise<string | null> {
    const cell = await this.table2.cell(row, col);
    const link = cell.locator('a');
    return (await link.count()) > 0 ? link.getAttribute('href') : null;
  }

  /** Check the row selection checkbox (idempotent). */
  async checkTable2TableRow(row: number): Promise<void> {
    const cb = this.table2.row(row).locator('input[type="checkbox"]').first();
    if (await cb.isChecked()) return;
    await cb.check({ force: true });
  }

  /** Uncheck the row selection checkbox (idempotent). */
  async uncheckTable2TableRow(row: number): Promise<void> {
    const cb = this.table2.row(row).locator('input[type="checkbox"]').first();
    if (!(await cb.isChecked())) return;
    await cb.uncheck({ force: true });
  }

  /** Whether the row selection checkbox is currently checked. */
  async isTable2TableRowChecked(row: number): Promise<boolean> {
    return this.table2.row(row).locator('input[type="checkbox"]').first().isChecked();
  }

  /** Current state of the toggle switch (role="switch") in the row — true = on/active. */
  async getTable2TableSwitchState(row: number): Promise<boolean> {
    return this.table2.getSwitchState(row);
  }

  /** Toggle the switch in a row. Pass targetState=true/false to set explicitly. */
  async toggleTable2TableSwitch(row: number, targetState?: boolean): Promise<void> {
    return this.table2.toggleSwitch(row, targetState);
  }

  /** Click a button in a row by optional label; omit label to click the last button (action menu). */
  async clickTable2TableButton(row: number, label?: string): Promise<void> {
    return this.table2.clickButton(row, label);
  }

  /** Click a named option inside an already-open row action dropdown. */
  async clickTable2TableMenuOption(label: string): Promise<void> {
    return this.table2.clickMenuOption(label);
  }

  /** Click a column header to sort. Call twice to reverse direction. */
  async sortTable2TableBy(col: string): Promise<void> {
    return this.table2.sortBy(col);
  }

  /** Locator for any element inside a row — toggles, buttons, custom controls. */
  getTable2TableInRow(row: number, selector: string): Locator {
    return this.table2.getInRow(row, selector);
  }

  // ── #collapse3 table ──────────────────────────────────────────────

  /** Text of any cell. row is 0-based; col is column name or 0-based index. */
  async getTable3TableText(row: number, col: number | string): Promise<string> {
    return this.table3.getText(row, col);
  }

  /** All text values for a column across every row. */
  async getTable3TableColumn(col: number | string): Promise<string[]> {
    return this.table3.getColumn(col);
  }

  /** All cell values for a row as { "Column Name": "value" }. */
  async getTable3TableRowData(row: number): Promise<Record<string, string>> {
    return this.table3.getRowData(row);
  }

  /** First row where col equals value (exact). Pass exact=false for contains match. */
  async findTable3TableRow(col: number | string, value: string, exact = true): Promise<number> {
    return this.table3.findRow(col, value, exact);
  }

  /** First row where any cell contains text (case-insensitive). */
  async findTable3TableRowByText(text: string): Promise<number> {
    return this.table3.findRowByText(text);
  }

  /** Total number of body rows. */
  async getTable3TableRowCount(): Promise<number> {
    return this.table3.rowCount();
  }

  /** Click the <a> link inside a cell. */
  async clickTable3TableLink(row: number, col: number | string): Promise<void> {
    return this.table3.clickLink(row, col);
  }

  /** href of the link inside a cell, or null if there is no link. */
  async getTable3TableLinkHref(row: number, col: number | string): Promise<string | null> {
    const cell = await this.table3.cell(row, col);
    const link = cell.locator('a');
    return (await link.count()) > 0 ? link.getAttribute('href') : null;
  }

  /** Check the row selection checkbox (idempotent). */
  async checkTable3TableRow(row: number): Promise<void> {
    const cb = this.table3.row(row).locator('input[type="checkbox"]').first();
    if (await cb.isChecked()) return;
    await cb.check({ force: true });
  }

  /** Uncheck the row selection checkbox (idempotent). */
  async uncheckTable3TableRow(row: number): Promise<void> {
    const cb = this.table3.row(row).locator('input[type="checkbox"]').first();
    if (!(await cb.isChecked())) return;
    await cb.uncheck({ force: true });
  }

  /** Whether the row selection checkbox is currently checked. */
  async isTable3TableRowChecked(row: number): Promise<boolean> {
    return this.table3.row(row).locator('input[type="checkbox"]').first().isChecked();
  }

  /** Current state of the toggle switch (role="switch") in the row — true = on/active. */
  async getTable3TableSwitchState(row: number): Promise<boolean> {
    return this.table3.getSwitchState(row);
  }

  /** Toggle the switch in a row. Pass targetState=true/false to set explicitly. */
  async toggleTable3TableSwitch(row: number, targetState?: boolean): Promise<void> {
    return this.table3.toggleSwitch(row, targetState);
  }

  /** Click a button in a row by optional label; omit label to click the last button (action menu). */
  async clickTable3TableButton(row: number, label?: string): Promise<void> {
    return this.table3.clickButton(row, label);
  }

  /** Click a named option inside an already-open row action dropdown. */
  async clickTable3TableMenuOption(label: string): Promise<void> {
    return this.table3.clickMenuOption(label);
  }

  /** Click a column header to sort. Call twice to reverse direction. */
  async sortTable3TableBy(col: string): Promise<void> {
    return this.table3.sortBy(col);
  }

  /** Locator for any element inside a row — toggles, buttons, custom controls. */
  getTable3TableInRow(row: number, selector: string): Locator {
    return this.table3.getInRow(row, selector);
  }

  // ── #collapse4 table ──────────────────────────────────────────────

  /** Text of any cell. row is 0-based; col is column name or 0-based index. */
  async getTable4TableText(row: number, col: number | string): Promise<string> {
    return this.table4.getText(row, col);
  }

  /** All text values for a column across every row. */
  async getTable4TableColumn(col: number | string): Promise<string[]> {
    return this.table4.getColumn(col);
  }

  /** All cell values for a row as { "Column Name": "value" }. */
  async getTable4TableRowData(row: number): Promise<Record<string, string>> {
    return this.table4.getRowData(row);
  }

  /** First row where col equals value (exact). Pass exact=false for contains match. */
  async findTable4TableRow(col: number | string, value: string, exact = true): Promise<number> {
    return this.table4.findRow(col, value, exact);
  }

  /** First row where any cell contains text (case-insensitive). */
  async findTable4TableRowByText(text: string): Promise<number> {
    return this.table4.findRowByText(text);
  }

  /** Total number of body rows. */
  async getTable4TableRowCount(): Promise<number> {
    return this.table4.rowCount();
  }

  /** Click the <a> link inside a cell. */
  async clickTable4TableLink(row: number, col: number | string): Promise<void> {
    return this.table4.clickLink(row, col);
  }

  /** href of the link inside a cell, or null if there is no link. */
  async getTable4TableLinkHref(row: number, col: number | string): Promise<string | null> {
    const cell = await this.table4.cell(row, col);
    const link = cell.locator('a');
    return (await link.count()) > 0 ? link.getAttribute('href') : null;
  }

  /** Check the row selection checkbox (idempotent). */
  async checkTable4TableRow(row: number): Promise<void> {
    const cb = this.table4.row(row).locator('input[type="checkbox"]').first();
    if (await cb.isChecked()) return;
    await cb.check({ force: true });
  }

  /** Uncheck the row selection checkbox (idempotent). */
  async uncheckTable4TableRow(row: number): Promise<void> {
    const cb = this.table4.row(row).locator('input[type="checkbox"]').first();
    if (!(await cb.isChecked())) return;
    await cb.uncheck({ force: true });
  }

  /** Whether the row selection checkbox is currently checked. */
  async isTable4TableRowChecked(row: number): Promise<boolean> {
    return this.table4.row(row).locator('input[type="checkbox"]').first().isChecked();
  }

  /** Current state of the toggle switch (role="switch") in the row — true = on/active. */
  async getTable4TableSwitchState(row: number): Promise<boolean> {
    return this.table4.getSwitchState(row);
  }

  /** Toggle the switch in a row. Pass targetState=true/false to set explicitly. */
  async toggleTable4TableSwitch(row: number, targetState?: boolean): Promise<void> {
    return this.table4.toggleSwitch(row, targetState);
  }

  /** Click a button in a row by optional label; omit label to click the last button (action menu). */
  async clickTable4TableButton(row: number, label?: string): Promise<void> {
    return this.table4.clickButton(row, label);
  }

  /** Click a named option inside an already-open row action dropdown. */
  async clickTable4TableMenuOption(label: string): Promise<void> {
    return this.table4.clickMenuOption(label);
  }

  /** Click a column header to sort. Call twice to reverse direction. */
  async sortTable4TableBy(col: string): Promise<void> {
    return this.table4.sortBy(col);
  }

  /** Locator for any element inside a row — toggles, buttons, custom controls. */
  getTable4TableInRow(row: number, selector: string): Locator {
    return this.table4.getInRow(row, selector);
  }

  // ── #panel-1 table ──────────────────────────────────────────────

  /** Text of any cell. row is 0-based; col is column name or 0-based index. */
  async getTable5TableText(row: number, col: number | string): Promise<string> {
    return this.table5.getText(row, col);
  }

  /** All text values for a column across every row. */
  async getTable5TableColumn(col: number | string): Promise<string[]> {
    return this.table5.getColumn(col);
  }

  /** All cell values for a row as { "Column Name": "value" }. */
  async getTable5TableRowData(row: number): Promise<Record<string, string>> {
    return this.table5.getRowData(row);
  }

  /** First row where col equals value (exact). Pass exact=false for contains match. */
  async findTable5TableRow(col: number | string, value: string, exact = true): Promise<number> {
    return this.table5.findRow(col, value, exact);
  }

  /** First row where any cell contains text (case-insensitive). */
  async findTable5TableRowByText(text: string): Promise<number> {
    return this.table5.findRowByText(text);
  }

  /** Total number of body rows. */
  async getTable5TableRowCount(): Promise<number> {
    return this.table5.rowCount();
  }

  /** Click the <a> link inside a cell. */
  async clickTable5TableLink(row: number, col: number | string): Promise<void> {
    return this.table5.clickLink(row, col);
  }

  /** href of the link inside a cell, or null if there is no link. */
  async getTable5TableLinkHref(row: number, col: number | string): Promise<string | null> {
    const cell = await this.table5.cell(row, col);
    const link = cell.locator('a');
    return (await link.count()) > 0 ? link.getAttribute('href') : null;
  }

  /** Check the row selection checkbox (idempotent). */
  async checkTable5TableRow(row: number): Promise<void> {
    const cb = this.table5.row(row).locator('input[type="checkbox"]').first();
    if (await cb.isChecked()) return;
    await cb.check({ force: true });
  }

  /** Uncheck the row selection checkbox (idempotent). */
  async uncheckTable5TableRow(row: number): Promise<void> {
    const cb = this.table5.row(row).locator('input[type="checkbox"]').first();
    if (!(await cb.isChecked())) return;
    await cb.uncheck({ force: true });
  }

  /** Whether the row selection checkbox is currently checked. */
  async isTable5TableRowChecked(row: number): Promise<boolean> {
    return this.table5.row(row).locator('input[type="checkbox"]').first().isChecked();
  }

  /** Current state of the toggle switch (role="switch") in the row — true = on/active. */
  async getTable5TableSwitchState(row: number): Promise<boolean> {
    return this.table5.getSwitchState(row);
  }

  /** Toggle the switch in a row. Pass targetState=true/false to set explicitly. */
  async toggleTable5TableSwitch(row: number, targetState?: boolean): Promise<void> {
    return this.table5.toggleSwitch(row, targetState);
  }

  /** Click a button in a row by optional label; omit label to click the last button (action menu). */
  async clickTable5TableButton(row: number, label?: string): Promise<void> {
    return this.table5.clickButton(row, label);
  }

  /** Click a named option inside an already-open row action dropdown. */
  async clickTable5TableMenuOption(label: string): Promise<void> {
    return this.table5.clickMenuOption(label);
  }

  /** Click a column header to sort. Call twice to reverse direction. */
  async sortTable5TableBy(col: string): Promise<void> {
    return this.table5.sortBy(col);
  }

  /** Locator for any element inside a row — toggles, buttons, custom controls. */
  getTable5TableInRow(row: number, selector: string): Locator {
    return this.table5.getInRow(row, selector);
  }


  async doubleClickEmployeeSelfService(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.employeeSelfService));
  }

  async longPressEmployeeSelfService(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.employeeSelfService));
  }

  async expectEmployeeSelfServiceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.employeeSelfService), expected, timeoutMs);
  }

  async expectEmployeeSelfServiceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.employeeSelfService), substring, timeoutMs);
  }

  async expectEmployeeSelfServiceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.employeeSelfService), value, timeoutMs);
  }

  async expectEmployeeSelfServiceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.employeeSelfService), count, timeoutMs);
  }

  async scrollEmployeeSelfServiceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.employeeSelfService));
  }

  async doubleClickJagadeeshMLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.jagadeeshMLink));
  }

  async longPressJagadeeshMLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.jagadeeshMLink));
  }

  async expectJagadeeshMLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.jagadeeshMLink), expected, timeoutMs);
  }

  async expectJagadeeshMLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.jagadeeshMLink), substring, timeoutMs);
  }

  async expectJagadeeshMLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.jagadeeshMLink), value, timeoutMs);
  }

  async expectJagadeeshMLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.jagadeeshMLink), count, timeoutMs);
  }

  async scrollJagadeeshMLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.jagadeeshMLink));
  }

  async doubleClickCover(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.cover));
  }

  async longPressCover(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.cover));
  }

  async expectCoverHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.cover), timeoutMs);
  }

  async expectCoverText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.cover), expected, timeoutMs);
  }

  async expectCoverContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.cover), substring, timeoutMs);
  }

  async expectCoverValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.cover), value, timeoutMs);
  }

  async expectCoverEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.cover), timeoutMs);
  }

  async expectCoverDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.cover), timeoutMs);
  }

  async expectCoverChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.cover), timeoutMs);
  }

  async expectCoverUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.cover), timeoutMs);
  }

  async expectCoverFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.cover), timeoutMs);
  }

  async expectCoverCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.cover), count, timeoutMs);
  }

  async scrollCoverIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.cover));
  }

  async doubleClickDashboard(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.dashboard));
  }

  async longPressDashboard(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.dashboard));
  }

  async expectDashboardHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.dashboard), timeoutMs);
  }

  async expectDashboardText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.dashboard), expected, timeoutMs);
  }

  async expectDashboardContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.dashboard), substring, timeoutMs);
  }

  async expectDashboardValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.dashboard), value, timeoutMs);
  }

  async expectDashboardEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.dashboard), timeoutMs);
  }

  async expectDashboardDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.dashboard), timeoutMs);
  }

  async expectDashboardChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.dashboard), timeoutMs);
  }

  async expectDashboardUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.dashboard), timeoutMs);
  }

  async expectDashboardFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.dashboard), timeoutMs);
  }

  async expectDashboardCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.dashboard), count, timeoutMs);
  }

  async scrollDashboardIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.dashboard));
  }

  async doubleClickMyWorkspace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.myWorkspace));
  }

  async longPressMyWorkspace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.myWorkspace));
  }

  async expectMyWorkspaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.myWorkspace), expected, timeoutMs);
  }

  async expectMyWorkspaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.myWorkspace), substring, timeoutMs);
  }

  async expectMyWorkspaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.myWorkspace), value, timeoutMs);
  }

  async expectMyWorkspaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.myWorkspace), count, timeoutMs);
  }

  async scrollMyWorkspaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.myWorkspace));
  }

  async doubleClickAnnouncement(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.announcement));
  }

  async longPressAnnouncement(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.announcement));
  }

  async expectAnnouncementHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.announcement), expected, timeoutMs);
  }

  async expectAnnouncementContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.announcement), substring, timeoutMs);
  }

  async expectAnnouncementValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.announcement), value, timeoutMs);
  }

  async expectAnnouncementEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.announcement), count, timeoutMs);
  }

  async scrollAnnouncementIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.announcement));
  }

  async doubleClickApplyLeave(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.applyLeave));
  }

  async longPressApplyLeave(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.applyLeave));
  }

  async expectApplyLeaveHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.applyLeave), expected, timeoutMs);
  }

  async expectApplyLeaveContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.applyLeave), substring, timeoutMs);
  }

  async expectApplyLeaveValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.applyLeave), value, timeoutMs);
  }

  async expectApplyLeaveEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.applyLeave), count, timeoutMs);
  }

  async scrollApplyLeaveIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.applyLeave));
  }

  async doubleClickAttendanceTime(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.attendanceTime));
  }

  async longPressAttendanceTime(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.attendanceTime));
  }

  async expectAttendanceTimeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.attendanceTime), expected, timeoutMs);
  }

  async expectAttendanceTimeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.attendanceTime), substring, timeoutMs);
  }

  async expectAttendanceTimeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.attendanceTime), value, timeoutMs);
  }

  async expectAttendanceTimeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.attendanceTime), count, timeoutMs);
  }

  async scrollAttendanceTimeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.attendanceTime));
  }

  async doubleClickCompensationFinance(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.compensationFinance));
  }

  async longPressCompensationFinance(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.compensationFinance));
  }

  async expectCompensationFinanceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.compensationFinance), expected, timeoutMs);
  }

  async expectCompensationFinanceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.compensationFinance), substring, timeoutMs);
  }

  async expectCompensationFinanceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.compensationFinance), value, timeoutMs);
  }

  async expectCompensationFinanceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.compensationFinance), count, timeoutMs);
  }

  async scrollCompensationFinanceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.compensationFinance));
  }

  async doubleClickPerformanceReviews(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.performanceReviews));
  }

  async longPressPerformanceReviews(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.performanceReviews));
  }

  async expectPerformanceReviewsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.performanceReviews), expected, timeoutMs);
  }

  async expectPerformanceReviewsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.performanceReviews), substring, timeoutMs);
  }

  async expectPerformanceReviewsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.performanceReviews), value, timeoutMs);
  }

  async expectPerformanceReviewsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.performanceReviews), count, timeoutMs);
  }

  async scrollPerformanceReviewsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.performanceReviews));
  }

  async doubleClickResignation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.resignation));
  }

  async longPressResignation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.resignation));
  }

  async expectResignationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.resignation), timeoutMs);
  }

  async expectResignationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.resignation), expected, timeoutMs);
  }

  async expectResignationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.resignation), substring, timeoutMs);
  }

  async expectResignationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.resignation), value, timeoutMs);
  }

  async expectResignationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.resignation), timeoutMs);
  }

  async expectResignationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.resignation), timeoutMs);
  }

  async expectResignationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.resignation), timeoutMs);
  }

  async expectResignationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.resignation), timeoutMs);
  }

  async expectResignationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.resignation), timeoutMs);
  }

  async expectResignationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.resignation), count, timeoutMs);
  }

  async scrollResignationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.resignation));
  }

  async doubleClickTeamWorkspace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.teamWorkspace));
  }

  async longPressTeamWorkspace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.teamWorkspace));
  }

  async expectTeamWorkspaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.teamWorkspace), expected, timeoutMs);
  }

  async expectTeamWorkspaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.teamWorkspace), substring, timeoutMs);
  }

  async expectTeamWorkspaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.teamWorkspace), value, timeoutMs);
  }

  async expectTeamWorkspaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.teamWorkspace), count, timeoutMs);
  }

  async scrollTeamWorkspaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.teamWorkspace));
  }

  async doubleClickWorkPlace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.workPlace));
  }

  async longPressWorkPlace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.workPlace));
  }

  async expectWorkPlaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.workPlace), expected, timeoutMs);
  }

  async expectWorkPlaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.workPlace), substring, timeoutMs);
  }

  async expectWorkPlaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.workPlace), value, timeoutMs);
  }

  async expectWorkPlaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.workPlace), count, timeoutMs);
  }

  async scrollWorkPlaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.workPlace));
  }

  async doubleClickLogout(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.logout));
  }

  async longPressLogout(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.logout));
  }

  async expectLogoutHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.logout), timeoutMs);
  }

  async expectLogoutText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.logout), expected, timeoutMs);
  }

  async expectLogoutContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.logout), substring, timeoutMs);
  }

  async expectLogoutValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.logout), value, timeoutMs);
  }

  async expectLogoutEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.logout), timeoutMs);
  }

  async expectLogoutDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.logout), timeoutMs);
  }

  async expectLogoutChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.logout), timeoutMs);
  }

  async expectLogoutUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.logout), timeoutMs);
  }

  async expectLogoutFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.logout), timeoutMs);
  }

  async expectLogoutCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.logout), count, timeoutMs);
  }

  async scrollLogoutIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.logout));
  }

  async doubleClickHideNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.hideNavigation));
  }

  async longPressHideNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.hideNavigation));
  }

  async expectHideNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.hideNavigation), expected, timeoutMs);
  }

  async expectHideNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.hideNavigation), substring, timeoutMs);
  }

  async expectHideNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.hideNavigation), value, timeoutMs);
  }

  async expectHideNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.hideNavigation), count, timeoutMs);
  }

  async scrollHideNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.hideNavigation));
  }

  async doubleClickMinifyNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.minifyNavigation));
  }

  async longPressMinifyNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.minifyNavigation));
  }

  async expectMinifyNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.minifyNavigation), expected, timeoutMs);
  }

  async expectMinifyNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.minifyNavigation), substring, timeoutMs);
  }

  async expectMinifyNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.minifyNavigation), value, timeoutMs);
  }

  async expectMinifyNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.minifyNavigation), count, timeoutMs);
  }

  async scrollMinifyNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.minifyNavigation));
  }

  async doubleClickLockNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.lockNavigation));
  }

  async longPressLockNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.lockNavigation));
  }

  async expectLockNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.lockNavigation), expected, timeoutMs);
  }

  async expectLockNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.lockNavigation), substring, timeoutMs);
  }

  async expectLockNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.lockNavigation), value, timeoutMs);
  }

  async expectLockNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.lockNavigation), count, timeoutMs);
  }

  async scrollLockNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.lockNavigation));
  }

  async doubleClickYouGot0Unread(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.youGot0Unread));
  }

  async longPressYouGot0Unread(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.youGot0Unread));
  }

  async expectYouGot0UnreadHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.youGot0Unread), expected, timeoutMs);
  }

  async expectYouGot0UnreadContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.youGot0Unread), substring, timeoutMs);
  }

  async expectYouGot0UnreadValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.youGot0Unread), value, timeoutMs);
  }

  async expectYouGot0UnreadEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.youGot0Unread), count, timeoutMs);
  }

  async scrollYouGot0UnreadIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.youGot0Unread));
  }

  async doubleClickMyApps(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.myApps));
  }

  async longPressMyApps(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.myApps));
  }

  async expectMyAppsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.myApps), timeoutMs);
  }

  async expectMyAppsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.myApps), expected, timeoutMs);
  }

  async expectMyAppsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.myApps), substring, timeoutMs);
  }

  async expectMyAppsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.myApps), value, timeoutMs);
  }

  async expectMyAppsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.myApps), timeoutMs);
  }

  async expectMyAppsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.myApps), timeoutMs);
  }

  async expectMyAppsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.myApps), timeoutMs);
  }

  async expectMyAppsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.myApps), timeoutMs);
  }

  async expectMyAppsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.myApps), timeoutMs);
  }

  async expectMyAppsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.myApps), count, timeoutMs);
  }

  async scrollMyAppsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.myApps));
  }

  async doubleClickMyProfile(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.myProfile));
  }

  async longPressMyProfile(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.myProfile));
  }

  async expectMyProfileHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.myProfile), expected, timeoutMs);
  }

  async expectMyProfileContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.myProfile), substring, timeoutMs);
  }

  async expectMyProfileValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.myProfile), value, timeoutMs);
  }

  async expectMyProfileEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.myProfile), count, timeoutMs);
  }

  async scrollMyProfileIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.myProfile));
  }

  async doubleClickHome(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.home));
  }

  async longPressHome(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.home));
  }

  async expectHomeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.home), timeoutMs);
  }

  async expectHomeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.home), expected, timeoutMs);
  }

  async expectHomeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.home), substring, timeoutMs);
  }

  async expectHomeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.home), value, timeoutMs);
  }

  async expectHomeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.home), timeoutMs);
  }

  async expectHomeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.home), timeoutMs);
  }

  async expectHomeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.home), timeoutMs);
  }

  async expectHomeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.home), timeoutMs);
  }

  async expectHomeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.home), timeoutMs);
  }

  async expectHomeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.home), count, timeoutMs);
  }

  async scrollHomeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.home));
  }

  async doubleClickMyWorkspaceOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.myWorkspaceOption));
  }

  async longPressMyWorkspaceOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.myWorkspaceOption));
  }

  async expectMyWorkspaceOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.myWorkspaceOption), expected, timeoutMs);
  }

  async expectMyWorkspaceOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.myWorkspaceOption), substring, timeoutMs);
  }

  async expectMyWorkspaceOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.myWorkspaceOption), value, timeoutMs);
  }

  async expectMyWorkspaceOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.myWorkspaceOption), count, timeoutMs);
  }

  async scrollMyWorkspaceOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.myWorkspaceOption));
  }

  async doubleClickPerformanceReviewsOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.performanceReviewsOption));
  }

  async longPressPerformanceReviewsOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.performanceReviewsOption));
  }

  async expectPerformanceReviewsOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.performanceReviewsOption), timeoutMs);
  }

  async expectPerformanceReviewsOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.performanceReviewsOption), expected, timeoutMs);
  }

  async expectPerformanceReviewsOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.performanceReviewsOption), substring, timeoutMs);
  }

  async expectPerformanceReviewsOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.performanceReviewsOption), value, timeoutMs);
  }

  async expectPerformanceReviewsOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.performanceReviewsOption), timeoutMs);
  }

  async expectPerformanceReviewsOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.performanceReviewsOption), timeoutMs);
  }

  async expectPerformanceReviewsOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.performanceReviewsOption), timeoutMs);
  }

  async expectPerformanceReviewsOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.performanceReviewsOption), timeoutMs);
  }

  async expectPerformanceReviewsOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.performanceReviewsOption), timeoutMs);
  }

  async expectPerformanceReviewsOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.performanceReviewsOption), count, timeoutMs);
  }

  async scrollPerformanceReviewsOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.performanceReviewsOption));
  }

  async expectFiscalYearHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.fiscalYear), timeoutMs);
  }

  async expectFiscalYearText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.fiscalYear), expected, timeoutMs);
  }

  async expectFiscalYearContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.fiscalYear), substring, timeoutMs);
  }

  async expectFiscalYearValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.fiscalYear), value, timeoutMs);
  }

  async expectFiscalYearEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.fiscalYear), timeoutMs);
  }

  async expectFiscalYearDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.fiscalYear), timeoutMs);
  }

  async expectFiscalYearChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.fiscalYear), timeoutMs);
  }

  async expectFiscalYearUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.fiscalYear), timeoutMs);
  }

  async expectFiscalYearFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.fiscalYear), timeoutMs);
  }

  async expectFiscalYearCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.fiscalYear), count, timeoutMs);
  }

  async scrollFiscalYearIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.fiscalYear));
  }

  async doubleClickFy20262027(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.fy20262027));
  }

  async longPressFy20262027(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.fy20262027));
  }

  async expectFy20262027Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.fy20262027), timeoutMs);
  }

  async expectFy20262027Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.fy20262027), expected, timeoutMs);
  }

  async expectFy20262027ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.fy20262027), substring, timeoutMs);
  }

  async expectFy20262027Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.fy20262027), value, timeoutMs);
  }

  async expectFy20262027Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.fy20262027), timeoutMs);
  }

  async expectFy20262027Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.fy20262027), timeoutMs);
  }

  async expectFy20262027Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.fy20262027), timeoutMs);
  }

  async expectFy20262027Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.fy20262027), timeoutMs);
  }

  async expectFy20262027Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.fy20262027), timeoutMs);
  }

  async expectFy20262027Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.fy20262027), count, timeoutMs);
  }

  async scrollFy20262027IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.fy20262027));
  }

  async doubleClickFy20262027Fy20262027(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.fy20262027Fy20262027));
  }

  async longPressFy20262027Fy20262027(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.fy20262027Fy20262027));
  }

  async expectFy20262027Fy20262027Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.fy20262027Fy20262027), timeoutMs);
  }

  async expectFy20262027Fy20262027Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.fy20262027Fy20262027), expected, timeoutMs);
  }

  async expectFy20262027Fy20262027ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.fy20262027Fy20262027), substring, timeoutMs);
  }

  async expectFy20262027Fy20262027Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.fy20262027Fy20262027), value, timeoutMs);
  }

  async expectFy20262027Fy20262027Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.fy20262027Fy20262027), timeoutMs);
  }

  async expectFy20262027Fy20262027Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.fy20262027Fy20262027), timeoutMs);
  }

  async expectFy20262027Fy20262027Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.fy20262027Fy20262027), timeoutMs);
  }

  async expectFy20262027Fy20262027Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.fy20262027Fy20262027), timeoutMs);
  }

  async expectFy20262027Fy20262027Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.fy20262027Fy20262027), timeoutMs);
  }

  async expectFy20262027Fy20262027Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.fy20262027Fy20262027), count, timeoutMs);
  }

  async scrollFy20262027Fy20262027IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.fy20262027Fy20262027));
  }

  async clickSelectPeriod(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.selectPeriod));
  }

  async doubleClickSelectPeriod(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.selectPeriod));
  }

  async longPressSelectPeriod(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.selectPeriod));
  }

  async expectSelectPeriodHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.selectPeriod), timeoutMs);
  }

  async expectSelectPeriodText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.selectPeriod), expected, timeoutMs);
  }

  async expectSelectPeriodContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.selectPeriod), substring, timeoutMs);
  }

  async expectSelectPeriodValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.selectPeriod), value, timeoutMs);
  }

  async expectSelectPeriodEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.selectPeriod), timeoutMs);
  }

  async expectSelectPeriodDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.selectPeriod), timeoutMs);
  }

  async expectSelectPeriodChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.selectPeriod), timeoutMs);
  }

  async expectSelectPeriodUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.selectPeriod), timeoutMs);
  }

  async expectSelectPeriodFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.selectPeriod), timeoutMs);
  }

  async expectSelectPeriodCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.selectPeriod), count, timeoutMs);
  }

  async scrollSelectPeriodIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.selectPeriod));
  }

  async longPressH1AprSept(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.h1AprSept));
  }

  async expectH1AprSeptHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.h1AprSept), timeoutMs);
  }

  async expectH1AprSeptText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.h1AprSept), expected, timeoutMs);
  }

  async expectH1AprSeptContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.h1AprSept), substring, timeoutMs);
  }

  async expectH1AprSeptValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.h1AprSept), value, timeoutMs);
  }

  async expectH1AprSeptEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.h1AprSept), timeoutMs);
  }

  async expectH1AprSeptDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.h1AprSept), timeoutMs);
  }

  async expectH1AprSeptChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.h1AprSept), timeoutMs);
  }

  async expectH1AprSeptUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.h1AprSept), timeoutMs);
  }

  async expectH1AprSeptFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.h1AprSept), timeoutMs);
  }

  async expectH1AprSeptCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.h1AprSept), count, timeoutMs);
  }

  async scrollH1AprSeptIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.h1AprSept));
  }

  async longPressH2OctMar(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.h2OctMar));
  }

  async expectH2OctMarHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.h2OctMar), timeoutMs);
  }

  async expectH2OctMarText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.h2OctMar), expected, timeoutMs);
  }

  async expectH2OctMarContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.h2OctMar), substring, timeoutMs);
  }

  async expectH2OctMarValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.h2OctMar), value, timeoutMs);
  }

  async expectH2OctMarEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.h2OctMar), timeoutMs);
  }

  async expectH2OctMarDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.h2OctMar), timeoutMs);
  }

  async expectH2OctMarChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.h2OctMar), timeoutMs);
  }

  async expectH2OctMarUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.h2OctMar), timeoutMs);
  }

  async expectH2OctMarFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.h2OctMar), timeoutMs);
  }

  async expectH2OctMarCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.h2OctMar), count, timeoutMs);
  }

  async scrollH2OctMarIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.h2OctMar));
  }

  async clickKraKpi(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.kraKpi));
  }

  async doubleClickKraKpi(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.kraKpi));
  }

  async longPressKraKpi(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.kraKpi));
  }

  async expectKraKpiHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.kraKpi), timeoutMs);
  }

  async expectKraKpiText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.kraKpi), expected, timeoutMs);
  }

  async expectKraKpiContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.kraKpi), substring, timeoutMs);
  }

  async expectKraKpiValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.kraKpi), value, timeoutMs);
  }

  async expectKraKpiEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.kraKpi), timeoutMs);
  }

  async expectKraKpiDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.kraKpi), timeoutMs);
  }

  async expectKraKpiChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.kraKpi), timeoutMs);
  }

  async expectKraKpiUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.kraKpi), timeoutMs);
  }

  async expectKraKpiFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.kraKpi), timeoutMs);
  }

  async expectKraKpiCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.kraKpi), count, timeoutMs);
  }

  async scrollKraKpiIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.kraKpi));
  }

  async doubleClickJobKnowledge(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.jobKnowledge));
  }

  async longPressJobKnowledge(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.jobKnowledge));
  }

  async expectJobKnowledgeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.jobKnowledge), timeoutMs);
  }

  async expectJobKnowledgeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.jobKnowledge), expected, timeoutMs);
  }

  async expectJobKnowledgeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.jobKnowledge), substring, timeoutMs);
  }

  async expectJobKnowledgeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.jobKnowledge), value, timeoutMs);
  }

  async expectJobKnowledgeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.jobKnowledge), timeoutMs);
  }

  async expectJobKnowledgeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.jobKnowledge), timeoutMs);
  }

  async expectJobKnowledgeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.jobKnowledge), timeoutMs);
  }

  async expectJobKnowledgeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.jobKnowledge), timeoutMs);
  }

  async expectJobKnowledgeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.jobKnowledge), timeoutMs);
  }

  async expectJobKnowledgeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.jobKnowledge), count, timeoutMs);
  }

  async scrollJobKnowledgeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.jobKnowledge));
  }

  async doubleClickPlanningSchedulingProcessKnowledge(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.planningSchedulingProcessKnowledge));
  }

  async longPressPlanningSchedulingProcessKnowledge(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.planningSchedulingProcessKnowledge));
  }

  async expectPlanningSchedulingProcessKnowledgeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.planningSchedulingProcessKnowledge), timeoutMs);
  }

  async expectPlanningSchedulingProcessKnowledgeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.planningSchedulingProcessKnowledge), expected, timeoutMs);
  }

  async expectPlanningSchedulingProcessKnowledgeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.planningSchedulingProcessKnowledge), substring, timeoutMs);
  }

  async expectPlanningSchedulingProcessKnowledgeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.planningSchedulingProcessKnowledge), value, timeoutMs);
  }

  async expectPlanningSchedulingProcessKnowledgeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.planningSchedulingProcessKnowledge), timeoutMs);
  }

  async expectPlanningSchedulingProcessKnowledgeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.planningSchedulingProcessKnowledge), timeoutMs);
  }

  async expectPlanningSchedulingProcessKnowledgeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.planningSchedulingProcessKnowledge), timeoutMs);
  }

  async expectPlanningSchedulingProcessKnowledgeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.planningSchedulingProcessKnowledge), timeoutMs);
  }

  async expectPlanningSchedulingProcessKnowledgeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.planningSchedulingProcessKnowledge), timeoutMs);
  }

  async expectPlanningSchedulingProcessKnowledgeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.planningSchedulingProcessKnowledge), count, timeoutMs);
  }

  async scrollPlanningSchedulingProcessKnowledgeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.planningSchedulingProcessKnowledge));
  }

  async doubleClickProfessionalSkills(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.professionalSkills));
  }

  async longPressProfessionalSkills(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.professionalSkills));
  }

  async expectProfessionalSkillsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.professionalSkills), timeoutMs);
  }

  async expectProfessionalSkillsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.professionalSkills), expected, timeoutMs);
  }

  async expectProfessionalSkillsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.professionalSkills), substring, timeoutMs);
  }

  async expectProfessionalSkillsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.professionalSkills), value, timeoutMs);
  }

  async expectProfessionalSkillsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.professionalSkills), timeoutMs);
  }

  async expectProfessionalSkillsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.professionalSkills), timeoutMs);
  }

  async expectProfessionalSkillsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.professionalSkills), timeoutMs);
  }

  async expectProfessionalSkillsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.professionalSkills), timeoutMs);
  }

  async expectProfessionalSkillsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.professionalSkills), timeoutMs);
  }

  async expectProfessionalSkillsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.professionalSkills), count, timeoutMs);
  }

  async scrollProfessionalSkillsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.professionalSkills));
  }

  async doubleClickQuality(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.quality));
  }

  async longPressQuality(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.quality));
  }

  async expectQualityHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.quality), timeoutMs);
  }

  async expectQualityText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.quality), expected, timeoutMs);
  }

  async expectQualityContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.quality), substring, timeoutMs);
  }

  async expectQualityValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.quality), value, timeoutMs);
  }

  async expectQualityEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.quality), timeoutMs);
  }

  async expectQualityDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.quality), timeoutMs);
  }

  async expectQualityChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.quality), timeoutMs);
  }

  async expectQualityUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.quality), timeoutMs);
  }

  async expectQualityFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.quality), timeoutMs);
  }

  async expectQualityCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.quality), count, timeoutMs);
  }

  async scrollQualityIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.quality));
  }

  async clickGoalsObjectives(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.goalsObjectives));
  }

  async doubleClickGoalsObjectives(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.goalsObjectives));
  }

  async longPressGoalsObjectives(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.goalsObjectives));
  }

  async expectGoalsObjectivesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.goalsObjectives), timeoutMs);
  }

  async expectGoalsObjectivesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.goalsObjectives), expected, timeoutMs);
  }

  async expectGoalsObjectivesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.goalsObjectives), substring, timeoutMs);
  }

  async expectGoalsObjectivesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.goalsObjectives), value, timeoutMs);
  }

  async expectGoalsObjectivesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.goalsObjectives), timeoutMs);
  }

  async expectGoalsObjectivesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.goalsObjectives), timeoutMs);
  }

  async expectGoalsObjectivesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.goalsObjectives), timeoutMs);
  }

  async expectGoalsObjectivesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.goalsObjectives), timeoutMs);
  }

  async expectGoalsObjectivesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.goalsObjectives), timeoutMs);
  }

  async expectGoalsObjectivesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.goalsObjectives), count, timeoutMs);
  }

  async scrollGoalsObjectivesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.goalsObjectives));
  }

  async longPressClose(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.close));
  }

  async expectCloseHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.close), timeoutMs);
  }

  async expectCloseText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.close), expected, timeoutMs);
  }

  async expectCloseContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.close), substring, timeoutMs);
  }

  async expectCloseValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.close), value, timeoutMs);
  }

  async expectCloseEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.close), timeoutMs);
  }

  async expectCloseDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.close), timeoutMs);
  }

  async expectCloseChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.close), timeoutMs);
  }

  async expectCloseUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.close), timeoutMs);
  }

  async expectCloseFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.close), timeoutMs);
  }

  async expectCloseCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.close), count, timeoutMs);
  }

  async scrollCloseIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.close));
  }

  async longPressCloseButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.closeButton));
  }

  async expectCloseButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.closeButton), expected, timeoutMs);
  }

  async expectCloseButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.closeButton), substring, timeoutMs);
  }

  async expectCloseButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.closeButton), value, timeoutMs);
  }

  async expectCloseButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.closeButton), count, timeoutMs);
  }

  async scrollCloseButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.closeButton));
  }

  async doubleClickBreezingMinds(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.breezingMinds));
  }

  async longPressBreezingMinds(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.breezingMinds));
  }

  async expectBreezingMindsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPerformanceReviewPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPerformanceReviewPage.L.breezingMinds), expected, timeoutMs);
  }

  async expectBreezingMindsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPerformanceReviewPage.L.breezingMinds), substring, timeoutMs);
  }

  async expectBreezingMindsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPerformanceReviewPage.L.breezingMinds), value, timeoutMs);
  }

  async expectBreezingMindsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPerformanceReviewPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPerformanceReviewPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPerformanceReviewPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPerformanceReviewPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPerformanceReviewPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPerformanceReviewPage.L.breezingMinds), count, timeoutMs);
  }

  async scrollBreezingMindsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPerformanceReviewPage.L.breezingMinds));
  }

}

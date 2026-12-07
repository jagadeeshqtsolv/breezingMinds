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

export class ClaimRequestsPage {
  private static readonly L = {
    employeeSelfService: { strategy: 'role' as const, value: 'Employee Self Service', role: 'link', actionKind: 'link' as const },
    jagadeeshMLink: { strategy: 'text' as const, value: 'Jagadeesh M', role: 'generic', actionKind: 'link' as const },
    cover: { strategy: 'altText' as const, value: 'cover', role: 'img', actionKind: 'generic' as const },
    dashboard: { strategy: 'role' as const, value: 'Dashboard', role: 'link', actionKind: 'link' as const },
    myWorkspace: { strategy: 'title' as const, value: 'My Workspace', role: 'generic', actionKind: 'link' as const },
    teamWorkspace: { strategy: 'title' as const, value: 'Team Workspace', role: 'generic', actionKind: 'link' as const },
    attendanceTime: { strategy: 'title' as const, value: 'Attendance & Time', role: 'generic', actionKind: 'link' as const },
    finance: { strategy: 'title' as const, value: 'Finance', role: 'generic', actionKind: 'link' as const },
    claimRequests: { strategy: 'role' as const, value: 'Claim Requests', role: 'link', actionKind: 'link' as const },
    performance: { strategy: 'title' as const, value: 'Performance', role: 'generic', actionKind: 'link' as const },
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
    financeOption: { strategy: 'role' as const, value: 'Finance', role: 'option', actionKind: 'generic' as const },
    claimRequestsOption: { strategy: 'role' as const, value: 'Claim Requests', role: 'option', actionKind: 'generic' as const },
    close: { strategy: 'role' as const, value: '×', role: 'button', actionKind: 'button' as const },
    closeButton: { strategy: 'role' as const, value: '×', role: 'button', actionKind: 'button' as const },
    searchFilter: { strategy: 'role' as const, value: 'Search & Filter', role: 'heading', level: 2, actionKind: 'text' as const },
    expenseType: { strategy: 'css' as const, value: '#expense_type[name="expense_type"]', role: 'combobox', actionKind: 'combobox' as const },
    selectExpense: { strategy: 'role' as const, value: 'Select Expense', role: 'combobox', actionKind: 'generic' as const },
    selectExpenseSelectExpense: { strategy: 'css' as const, value: '#select2-expense_type-container', role: 'textbox', actionKind: 'generic' as const },
    fromDate: { strategy: 'css' as const, value: '#from_date[name="from_date"]', role: 'textbox', actionKind: 'textbox' as const },
    toDate: { strategy: 'css' as const, value: '#to_date[name="to_date"]', role: 'textbox', actionKind: 'textbox' as const },
    claimStatus: { strategy: 'css' as const, value: '#claim_status[name="claim_status"]', role: 'combobox', actionKind: 'combobox' as const },
    selectStatus: { strategy: 'role' as const, value: 'Select Status', role: 'combobox', actionKind: 'generic' as const },
    selectStatusSelectStatus: { strategy: 'css' as const, value: '#select2-claim_status-container', role: 'textbox', actionKind: 'generic' as const },
    employee: { strategy: 'css' as const, value: '#employee[name="employee"]', role: 'combobox', actionKind: 'combobox' as const },
    selectEmployee: { strategy: 'role' as const, value: 'Select Employee', role: 'combobox', actionKind: 'generic' as const },
    selectEmployeeSelectEmployee: { strategy: 'css' as const, value: '#select2-employee-container', role: 'textbox', actionKind: 'generic' as const },
    search: { strategy: 'css' as const, value: '#search-button', role: 'button', actionKind: 'button' as const },
    reset: { strategy: 'css' as const, value: '#reset-button', role: 'button', actionKind: 'button' as const },
    breezingMinds: { strategy: 'role' as const, value: 'ESS', role: 'link', actionKind: 'link' as const },
  } as const;

  readonly idtable: WebTable; // columns: ["Claim ID", "Employee Detail", "Expense Type", "Expense From", "Expense To", "Claimed Amount", "Approved Amount", "Status", "Expected Payment Date", "Submitted On", "Updated On", "Actions"]

  constructor(private readonly page: Page) {
    this.idtable = webTable(this.page, '#idtable');
  }

  async clickEmployeeSelfService(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.employeeSelfService));
  }

  async expectEmployeeSelfServiceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.employeeSelfService), timeoutMs, soft);
  }

  async clickJagadeeshMLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.jagadeeshMLink));
  }

  async expectJagadeeshMLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.jagadeeshMLink), timeoutMs, soft);
  }

  async clickCover(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.cover));
  }

  async expectCoverVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.cover), timeoutMs, soft);
  }

  async clickDashboard(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.dashboard));
  }

  async expectDashboardVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.dashboard), timeoutMs, soft);
  }

  async clickMyWorkspace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.myWorkspace));
  }

  async expectMyWorkspaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.myWorkspace), timeoutMs, soft);
  }

  async clickTeamWorkspace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.teamWorkspace));
  }

  async expectTeamWorkspaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.teamWorkspace), timeoutMs, soft);
  }

  async clickAttendanceTime(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.attendanceTime));
  }

  async expectAttendanceTimeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.attendanceTime), timeoutMs, soft);
  }

  async clickFinance(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.finance));
  }

  async expectFinanceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.finance), timeoutMs, soft);
  }

  async clickClaimRequests(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.claimRequests));
  }

  async expectClaimRequestsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.claimRequests), timeoutMs, soft);
  }

  async clickPerformance(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.performance));
  }

  async expectPerformanceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.performance), timeoutMs, soft);
  }

  async clickTeamResignation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.teamResignation));
  }

  async expectTeamResignationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.teamResignation), timeoutMs, soft);
  }

  async clickWorkPlace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.workPlace));
  }

  async expectWorkPlaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.workPlace), timeoutMs, soft);
  }

  async clickLogout(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.logout));
  }

  async expectLogoutVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.logout), timeoutMs, soft);
  }

  async clickHideNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.hideNavigation));
  }

  async expectHideNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.hideNavigation), timeoutMs, soft);
  }

  async clickMinifyNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.minifyNavigation));
  }

  async expectMinifyNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.minifyNavigation), timeoutMs, soft);
  }

  async clickLockNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.lockNavigation));
  }

  async expectLockNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.lockNavigation), timeoutMs, soft);
  }

  async clickYouGot0Unread(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.youGot0Unread));
  }

  async expectYouGot0UnreadVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.youGot0Unread), timeoutMs, soft);
  }

  async clickMyApps(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.myApps));
  }

  async expectMyAppsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.myApps), timeoutMs, soft);
  }

  async clickMyProfile(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.myProfile));
  }

  async expectMyProfileVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.myProfile), timeoutMs, soft);
  }

  async clickHome(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.home));
  }

  async expectHomeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.home), timeoutMs, soft);
  }

  async clickTeamWorkspaceOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.teamWorkspaceOption));
  }

  async expectTeamWorkspaceOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.teamWorkspaceOption), timeoutMs, soft);
  }

  async clickFinanceOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.financeOption));
  }

  async expectFinanceOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.financeOption), timeoutMs, soft);
  }

  async clickClaimRequestsOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.claimRequestsOption));
  }

  async expectClaimRequestsOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.claimRequestsOption), timeoutMs, soft);
  }

  async clickClose(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.close));
  }

  async doubleClickClose(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.close));
  }

  async expectCloseVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.close), timeoutMs, soft);
  }

  async clickCloseButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.closeButton));
  }

  async doubleClickCloseButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.closeButton));
  }

  async expectCloseButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.closeButton), timeoutMs, soft);
  }

  async getInnerTextSearchFilter(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ClaimRequestsPage.L.searchFilter));
  }

  async expectSearchFilterVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.searchFilter), timeoutMs, soft);
  }

  async selectExpenseType(value: string): Promise<void> {
    await selectOptionWhenVisible(webLocator(this.page, ClaimRequestsPage.L.expenseType), value);
  }

  async expectExpenseTypeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.expenseType), timeoutMs, soft);
  }

  async clickSelectExpense(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.selectExpense));
  }

  async expectSelectExpenseVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.selectExpense), timeoutMs, soft);
  }

  async clickSelectExpenseSelectExpense(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.selectExpenseSelectExpense));
  }

  async expectSelectExpenseSelectExpenseVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.selectExpenseSelectExpense), timeoutMs, soft);
  }

  async fillFromDate(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, ClaimRequestsPage.L.fromDate), value);
  }

  async clearFromDate(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, ClaimRequestsPage.L.fromDate));
  }

  async getFromDateValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ClaimRequestsPage.L.fromDate));
  }

  async expectFromDateVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.fromDate), timeoutMs, soft);
  }

  async fillToDate(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, ClaimRequestsPage.L.toDate), value);
  }

  async clearToDate(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, ClaimRequestsPage.L.toDate));
  }

  async getToDateValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ClaimRequestsPage.L.toDate));
  }

  async expectToDateVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.toDate), timeoutMs, soft);
  }

  async selectClaimStatus(value: string): Promise<void> {
    await selectOptionWhenVisible(webLocator(this.page, ClaimRequestsPage.L.claimStatus), value);
  }

  async expectClaimStatusVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.claimStatus), timeoutMs, soft);
  }

  async clickSelectStatus(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.selectStatus));
  }

  async expectSelectStatusVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.selectStatus), timeoutMs, soft);
  }

  async clickSelectStatusSelectStatus(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.selectStatusSelectStatus));
  }

  async expectSelectStatusSelectStatusVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.selectStatusSelectStatus), timeoutMs, soft);
  }

  async selectEmployee(value: string): Promise<void> {
    await selectOptionWhenVisible(webLocator(this.page, ClaimRequestsPage.L.employee), value);
  }

  async expectEmployeeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.employee), timeoutMs, soft);
  }

  async clickSelectEmployee(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.selectEmployee));
  }

  async expectSelectEmployeeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.selectEmployee), timeoutMs, soft);
  }

  async clickSelectEmployeeSelectEmployee(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.selectEmployeeSelectEmployee));
  }

  async expectSelectEmployeeSelectEmployeeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.selectEmployeeSelectEmployee), timeoutMs, soft);
  }

  async clickSearch(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.search));
  }

  async doubleClickSearch(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.search));
  }

  async expectSearchVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.search), timeoutMs, soft);
  }

  async clickReset(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.reset));
  }

  async doubleClickReset(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.reset));
  }

  async expectResetVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.reset), timeoutMs, soft);
  }

  async clickBreezingMinds(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.breezingMinds));
  }

  async expectBreezingMindsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ClaimRequestsPage.L.breezingMinds), timeoutMs, soft);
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
    await expectPageTitle(this.page, 'Claim Requests - BreezingMinds ESS', timeoutMs);
  }

  async performLogout(): Promise<void> {
    await this.clickLogout();
  }

  // ── #idtable ──────────────────────────────────────────────

  /** Text of any cell. row is 0-based; col is column name or 0-based index. */
  async getIdtableTableText(row: number, col: number | string): Promise<string> {
    return this.idtable.getText(row, col);
  }

  /** All text values for a column across every row. */
  async getIdtableTableColumn(col: number | string): Promise<string[]> {
    return this.idtable.getColumn(col);
  }

  /** All cell values for a row as { "Column Name": "value" }. */
  async getIdtableTableRowData(row: number): Promise<Record<string, string>> {
    return this.idtable.getRowData(row);
  }

  /** First row where col equals value (exact). Pass exact=false for contains match. */
  async findIdtableTableRow(col: number | string, value: string, exact = true): Promise<number> {
    return this.idtable.findRow(col, value, exact);
  }

  /** First row where any cell contains text (case-insensitive). */
  async findIdtableTableRowByText(text: string): Promise<number> {
    return this.idtable.findRowByText(text);
  }

  /** Total number of body rows. */
  async getIdtableTableRowCount(): Promise<number> {
    return this.idtable.rowCount();
  }

  /** Click the <a> link inside a cell. */
  async clickIdtableTableLink(row: number, col: number | string): Promise<void> {
    return this.idtable.clickLink(row, col);
  }

  /** href of the link inside a cell, or null if there is no link. */
  async getIdtableTableLinkHref(row: number, col: number | string): Promise<string | null> {
    const cell = await this.idtable.cell(row, col);
    const link = cell.locator('a');
    return (await link.count()) > 0 ? link.getAttribute('href') : null;
  }

  /** Check the row selection checkbox (idempotent). */
  async checkIdtableTableRow(row: number): Promise<void> {
    const cb = this.idtable.row(row).locator('input[type="checkbox"]').first();
    if (await cb.isChecked()) return;
    await cb.check({ force: true });
  }

  /** Uncheck the row selection checkbox (idempotent). */
  async uncheckIdtableTableRow(row: number): Promise<void> {
    const cb = this.idtable.row(row).locator('input[type="checkbox"]').first();
    if (!(await cb.isChecked())) return;
    await cb.uncheck({ force: true });
  }

  /** Whether the row selection checkbox is currently checked. */
  async isIdtableTableRowChecked(row: number): Promise<boolean> {
    return this.idtable.row(row).locator('input[type="checkbox"]').first().isChecked();
  }

  /** Current state of the toggle switch (role="switch") in the row — true = on/active. */
  async getIdtableTableSwitchState(row: number): Promise<boolean> {
    return this.idtable.getSwitchState(row);
  }

  /** Toggle the switch in a row. Pass targetState=true/false to set explicitly. */
  async toggleIdtableTableSwitch(row: number, targetState?: boolean): Promise<void> {
    return this.idtable.toggleSwitch(row, targetState);
  }

  /** Click a button in a row by optional label; omit label to click the last button (action menu). */
  async clickIdtableTableButton(row: number, label?: string): Promise<void> {
    return this.idtable.clickButton(row, label);
  }

  /** Click a named option inside an already-open row action dropdown. */
  async clickIdtableTableMenuOption(label: string): Promise<void> {
    return this.idtable.clickMenuOption(label);
  }

  /** Click a column header to sort. Call twice to reverse direction. */
  async sortIdtableTableBy(col: string): Promise<void> {
    return this.idtable.sortBy(col);
  }

  /** Locator for any element inside a row — toggles, buttons, custom controls. */
  getIdtableTableInRow(row: number, selector: string): Locator {
    return this.idtable.getInRow(row, selector);
  }


  async doubleClickEmployeeSelfService(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.employeeSelfService));
  }

  async longPressEmployeeSelfService(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.employeeSelfService));
  }

  async expectEmployeeSelfServiceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.employeeSelfService), expected, timeoutMs);
  }

  async expectEmployeeSelfServiceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.employeeSelfService), substring, timeoutMs);
  }

  async expectEmployeeSelfServiceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.employeeSelfService), value, timeoutMs);
  }

  async expectEmployeeSelfServiceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.employeeSelfService), count, timeoutMs);
  }

  async scrollEmployeeSelfServiceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.employeeSelfService));
  }

  async doubleClickJagadeeshMLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.jagadeeshMLink));
  }

  async longPressJagadeeshMLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.jagadeeshMLink));
  }

  async expectJagadeeshMLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.jagadeeshMLink), expected, timeoutMs);
  }

  async expectJagadeeshMLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.jagadeeshMLink), substring, timeoutMs);
  }

  async expectJagadeeshMLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.jagadeeshMLink), value, timeoutMs);
  }

  async expectJagadeeshMLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.jagadeeshMLink), count, timeoutMs);
  }

  async scrollJagadeeshMLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.jagadeeshMLink));
  }

  async doubleClickCover(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.cover));
  }

  async longPressCover(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.cover));
  }

  async expectCoverHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.cover), timeoutMs);
  }

  async expectCoverText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.cover), expected, timeoutMs);
  }

  async expectCoverContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.cover), substring, timeoutMs);
  }

  async expectCoverValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.cover), value, timeoutMs);
  }

  async expectCoverEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.cover), timeoutMs);
  }

  async expectCoverDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.cover), timeoutMs);
  }

  async expectCoverChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.cover), timeoutMs);
  }

  async expectCoverUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.cover), timeoutMs);
  }

  async expectCoverFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.cover), timeoutMs);
  }

  async expectCoverCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.cover), count, timeoutMs);
  }

  async scrollCoverIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.cover));
  }

  async doubleClickDashboard(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.dashboard));
  }

  async longPressDashboard(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.dashboard));
  }

  async expectDashboardHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.dashboard), timeoutMs);
  }

  async expectDashboardText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.dashboard), expected, timeoutMs);
  }

  async expectDashboardContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.dashboard), substring, timeoutMs);
  }

  async expectDashboardValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.dashboard), value, timeoutMs);
  }

  async expectDashboardEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.dashboard), timeoutMs);
  }

  async expectDashboardDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.dashboard), timeoutMs);
  }

  async expectDashboardChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.dashboard), timeoutMs);
  }

  async expectDashboardUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.dashboard), timeoutMs);
  }

  async expectDashboardFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.dashboard), timeoutMs);
  }

  async expectDashboardCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.dashboard), count, timeoutMs);
  }

  async scrollDashboardIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.dashboard));
  }

  async doubleClickMyWorkspace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.myWorkspace));
  }

  async longPressMyWorkspace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.myWorkspace));
  }

  async expectMyWorkspaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.myWorkspace), expected, timeoutMs);
  }

  async expectMyWorkspaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.myWorkspace), substring, timeoutMs);
  }

  async expectMyWorkspaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.myWorkspace), value, timeoutMs);
  }

  async expectMyWorkspaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.myWorkspace), count, timeoutMs);
  }

  async scrollMyWorkspaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.myWorkspace));
  }

  async doubleClickTeamWorkspace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.teamWorkspace));
  }

  async longPressTeamWorkspace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.teamWorkspace));
  }

  async expectTeamWorkspaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.teamWorkspace), expected, timeoutMs);
  }

  async expectTeamWorkspaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.teamWorkspace), substring, timeoutMs);
  }

  async expectTeamWorkspaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.teamWorkspace), value, timeoutMs);
  }

  async expectTeamWorkspaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.teamWorkspace), count, timeoutMs);
  }

  async scrollTeamWorkspaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.teamWorkspace));
  }

  async doubleClickAttendanceTime(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.attendanceTime));
  }

  async longPressAttendanceTime(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.attendanceTime));
  }

  async expectAttendanceTimeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.attendanceTime), expected, timeoutMs);
  }

  async expectAttendanceTimeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.attendanceTime), substring, timeoutMs);
  }

  async expectAttendanceTimeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.attendanceTime), value, timeoutMs);
  }

  async expectAttendanceTimeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.attendanceTime), count, timeoutMs);
  }

  async scrollAttendanceTimeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.attendanceTime));
  }

  async doubleClickFinance(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.finance));
  }

  async longPressFinance(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.finance));
  }

  async expectFinanceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.finance), timeoutMs);
  }

  async expectFinanceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.finance), expected, timeoutMs);
  }

  async expectFinanceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.finance), substring, timeoutMs);
  }

  async expectFinanceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.finance), value, timeoutMs);
  }

  async expectFinanceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.finance), timeoutMs);
  }

  async expectFinanceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.finance), timeoutMs);
  }

  async expectFinanceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.finance), timeoutMs);
  }

  async expectFinanceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.finance), timeoutMs);
  }

  async expectFinanceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.finance), timeoutMs);
  }

  async expectFinanceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.finance), count, timeoutMs);
  }

  async scrollFinanceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.finance));
  }

  async doubleClickClaimRequests(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.claimRequests));
  }

  async longPressClaimRequests(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.claimRequests));
  }

  async expectClaimRequestsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.claimRequests), timeoutMs);
  }

  async expectClaimRequestsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.claimRequests), expected, timeoutMs);
  }

  async expectClaimRequestsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.claimRequests), substring, timeoutMs);
  }

  async expectClaimRequestsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.claimRequests), value, timeoutMs);
  }

  async expectClaimRequestsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.claimRequests), timeoutMs);
  }

  async expectClaimRequestsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.claimRequests), timeoutMs);
  }

  async expectClaimRequestsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.claimRequests), timeoutMs);
  }

  async expectClaimRequestsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.claimRequests), timeoutMs);
  }

  async expectClaimRequestsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.claimRequests), timeoutMs);
  }

  async expectClaimRequestsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.claimRequests), count, timeoutMs);
  }

  async scrollClaimRequestsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.claimRequests));
  }

  async doubleClickPerformance(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.performance));
  }

  async longPressPerformance(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.performance));
  }

  async expectPerformanceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.performance), timeoutMs);
  }

  async expectPerformanceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.performance), expected, timeoutMs);
  }

  async expectPerformanceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.performance), substring, timeoutMs);
  }

  async expectPerformanceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.performance), value, timeoutMs);
  }

  async expectPerformanceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.performance), timeoutMs);
  }

  async expectPerformanceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.performance), timeoutMs);
  }

  async expectPerformanceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.performance), timeoutMs);
  }

  async expectPerformanceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.performance), timeoutMs);
  }

  async expectPerformanceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.performance), timeoutMs);
  }

  async expectPerformanceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.performance), count, timeoutMs);
  }

  async scrollPerformanceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.performance));
  }

  async doubleClickTeamResignation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.teamResignation));
  }

  async longPressTeamResignation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.teamResignation));
  }

  async expectTeamResignationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.teamResignation), timeoutMs);
  }

  async expectTeamResignationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.teamResignation), expected, timeoutMs);
  }

  async expectTeamResignationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.teamResignation), substring, timeoutMs);
  }

  async expectTeamResignationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.teamResignation), value, timeoutMs);
  }

  async expectTeamResignationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.teamResignation), timeoutMs);
  }

  async expectTeamResignationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.teamResignation), timeoutMs);
  }

  async expectTeamResignationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.teamResignation), timeoutMs);
  }

  async expectTeamResignationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.teamResignation), timeoutMs);
  }

  async expectTeamResignationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.teamResignation), timeoutMs);
  }

  async expectTeamResignationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.teamResignation), count, timeoutMs);
  }

  async scrollTeamResignationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.teamResignation));
  }

  async doubleClickWorkPlace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.workPlace));
  }

  async longPressWorkPlace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.workPlace));
  }

  async expectWorkPlaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.workPlace), expected, timeoutMs);
  }

  async expectWorkPlaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.workPlace), substring, timeoutMs);
  }

  async expectWorkPlaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.workPlace), value, timeoutMs);
  }

  async expectWorkPlaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.workPlace), count, timeoutMs);
  }

  async scrollWorkPlaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.workPlace));
  }

  async doubleClickLogout(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.logout));
  }

  async longPressLogout(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.logout));
  }

  async expectLogoutHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.logout), timeoutMs);
  }

  async expectLogoutText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.logout), expected, timeoutMs);
  }

  async expectLogoutContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.logout), substring, timeoutMs);
  }

  async expectLogoutValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.logout), value, timeoutMs);
  }

  async expectLogoutEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.logout), timeoutMs);
  }

  async expectLogoutDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.logout), timeoutMs);
  }

  async expectLogoutChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.logout), timeoutMs);
  }

  async expectLogoutUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.logout), timeoutMs);
  }

  async expectLogoutFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.logout), timeoutMs);
  }

  async expectLogoutCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.logout), count, timeoutMs);
  }

  async scrollLogoutIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.logout));
  }

  async doubleClickHideNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.hideNavigation));
  }

  async longPressHideNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.hideNavigation));
  }

  async expectHideNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.hideNavigation), expected, timeoutMs);
  }

  async expectHideNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.hideNavigation), substring, timeoutMs);
  }

  async expectHideNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.hideNavigation), value, timeoutMs);
  }

  async expectHideNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.hideNavigation), count, timeoutMs);
  }

  async scrollHideNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.hideNavigation));
  }

  async doubleClickMinifyNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.minifyNavigation));
  }

  async longPressMinifyNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.minifyNavigation));
  }

  async expectMinifyNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.minifyNavigation), expected, timeoutMs);
  }

  async expectMinifyNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.minifyNavigation), substring, timeoutMs);
  }

  async expectMinifyNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.minifyNavigation), value, timeoutMs);
  }

  async expectMinifyNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.minifyNavigation), count, timeoutMs);
  }

  async scrollMinifyNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.minifyNavigation));
  }

  async doubleClickLockNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.lockNavigation));
  }

  async longPressLockNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.lockNavigation));
  }

  async expectLockNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.lockNavigation), expected, timeoutMs);
  }

  async expectLockNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.lockNavigation), substring, timeoutMs);
  }

  async expectLockNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.lockNavigation), value, timeoutMs);
  }

  async expectLockNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.lockNavigation), count, timeoutMs);
  }

  async scrollLockNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.lockNavigation));
  }

  async doubleClickYouGot0Unread(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.youGot0Unread));
  }

  async longPressYouGot0Unread(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.youGot0Unread));
  }

  async expectYouGot0UnreadHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.youGot0Unread), expected, timeoutMs);
  }

  async expectYouGot0UnreadContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.youGot0Unread), substring, timeoutMs);
  }

  async expectYouGot0UnreadValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.youGot0Unread), value, timeoutMs);
  }

  async expectYouGot0UnreadEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.youGot0Unread), count, timeoutMs);
  }

  async scrollYouGot0UnreadIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.youGot0Unread));
  }

  async doubleClickMyApps(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.myApps));
  }

  async longPressMyApps(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.myApps));
  }

  async expectMyAppsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.myApps), timeoutMs);
  }

  async expectMyAppsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.myApps), expected, timeoutMs);
  }

  async expectMyAppsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.myApps), substring, timeoutMs);
  }

  async expectMyAppsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.myApps), value, timeoutMs);
  }

  async expectMyAppsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.myApps), timeoutMs);
  }

  async expectMyAppsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.myApps), timeoutMs);
  }

  async expectMyAppsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.myApps), timeoutMs);
  }

  async expectMyAppsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.myApps), timeoutMs);
  }

  async expectMyAppsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.myApps), timeoutMs);
  }

  async expectMyAppsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.myApps), count, timeoutMs);
  }

  async scrollMyAppsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.myApps));
  }

  async doubleClickMyProfile(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.myProfile));
  }

  async longPressMyProfile(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.myProfile));
  }

  async expectMyProfileHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.myProfile), expected, timeoutMs);
  }

  async expectMyProfileContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.myProfile), substring, timeoutMs);
  }

  async expectMyProfileValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.myProfile), value, timeoutMs);
  }

  async expectMyProfileEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.myProfile), count, timeoutMs);
  }

  async scrollMyProfileIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.myProfile));
  }

  async doubleClickHome(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.home));
  }

  async longPressHome(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.home));
  }

  async expectHomeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.home), timeoutMs);
  }

  async expectHomeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.home), expected, timeoutMs);
  }

  async expectHomeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.home), substring, timeoutMs);
  }

  async expectHomeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.home), value, timeoutMs);
  }

  async expectHomeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.home), timeoutMs);
  }

  async expectHomeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.home), timeoutMs);
  }

  async expectHomeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.home), timeoutMs);
  }

  async expectHomeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.home), timeoutMs);
  }

  async expectHomeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.home), timeoutMs);
  }

  async expectHomeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.home), count, timeoutMs);
  }

  async scrollHomeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.home));
  }

  async doubleClickTeamWorkspaceOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.teamWorkspaceOption));
  }

  async longPressTeamWorkspaceOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.teamWorkspaceOption));
  }

  async expectTeamWorkspaceOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.teamWorkspaceOption), timeoutMs);
  }

  async expectTeamWorkspaceOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.teamWorkspaceOption), expected, timeoutMs);
  }

  async expectTeamWorkspaceOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.teamWorkspaceOption), substring, timeoutMs);
  }

  async expectTeamWorkspaceOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.teamWorkspaceOption), value, timeoutMs);
  }

  async expectTeamWorkspaceOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.teamWorkspaceOption), timeoutMs);
  }

  async expectTeamWorkspaceOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.teamWorkspaceOption), timeoutMs);
  }

  async expectTeamWorkspaceOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.teamWorkspaceOption), timeoutMs);
  }

  async expectTeamWorkspaceOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.teamWorkspaceOption), timeoutMs);
  }

  async expectTeamWorkspaceOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.teamWorkspaceOption), timeoutMs);
  }

  async expectTeamWorkspaceOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.teamWorkspaceOption), count, timeoutMs);
  }

  async scrollTeamWorkspaceOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.teamWorkspaceOption));
  }

  async doubleClickFinanceOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.financeOption));
  }

  async longPressFinanceOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.financeOption));
  }

  async expectFinanceOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.financeOption), timeoutMs);
  }

  async expectFinanceOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.financeOption), expected, timeoutMs);
  }

  async expectFinanceOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.financeOption), substring, timeoutMs);
  }

  async expectFinanceOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.financeOption), value, timeoutMs);
  }

  async expectFinanceOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.financeOption), timeoutMs);
  }

  async expectFinanceOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.financeOption), timeoutMs);
  }

  async expectFinanceOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.financeOption), timeoutMs);
  }

  async expectFinanceOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.financeOption), timeoutMs);
  }

  async expectFinanceOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.financeOption), timeoutMs);
  }

  async expectFinanceOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.financeOption), count, timeoutMs);
  }

  async scrollFinanceOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.financeOption));
  }

  async doubleClickClaimRequestsOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.claimRequestsOption));
  }

  async longPressClaimRequestsOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.claimRequestsOption));
  }

  async expectClaimRequestsOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.claimRequestsOption), timeoutMs);
  }

  async expectClaimRequestsOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.claimRequestsOption), expected, timeoutMs);
  }

  async expectClaimRequestsOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.claimRequestsOption), substring, timeoutMs);
  }

  async expectClaimRequestsOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.claimRequestsOption), value, timeoutMs);
  }

  async expectClaimRequestsOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.claimRequestsOption), timeoutMs);
  }

  async expectClaimRequestsOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.claimRequestsOption), timeoutMs);
  }

  async expectClaimRequestsOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.claimRequestsOption), timeoutMs);
  }

  async expectClaimRequestsOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.claimRequestsOption), timeoutMs);
  }

  async expectClaimRequestsOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.claimRequestsOption), timeoutMs);
  }

  async expectClaimRequestsOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.claimRequestsOption), count, timeoutMs);
  }

  async scrollClaimRequestsOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.claimRequestsOption));
  }

  async longPressClose(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.close));
  }

  async expectCloseHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.close), timeoutMs);
  }

  async expectCloseText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.close), expected, timeoutMs);
  }

  async expectCloseContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.close), substring, timeoutMs);
  }

  async expectCloseValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.close), value, timeoutMs);
  }

  async expectCloseEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.close), timeoutMs);
  }

  async expectCloseDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.close), timeoutMs);
  }

  async expectCloseChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.close), timeoutMs);
  }

  async expectCloseUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.close), timeoutMs);
  }

  async expectCloseFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.close), timeoutMs);
  }

  async expectCloseCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.close), count, timeoutMs);
  }

  async scrollCloseIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.close));
  }

  async longPressCloseButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.closeButton));
  }

  async expectCloseButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.closeButton), expected, timeoutMs);
  }

  async expectCloseButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.closeButton), substring, timeoutMs);
  }

  async expectCloseButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.closeButton), value, timeoutMs);
  }

  async expectCloseButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.closeButton), count, timeoutMs);
  }

  async scrollCloseButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.closeButton));
  }

  async clickSearchFilter(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.searchFilter));
  }

  async doubleClickSearchFilter(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.searchFilter));
  }

  async longPressSearchFilter(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.searchFilter));
  }

  async expectSearchFilterHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.searchFilter), expected, timeoutMs);
  }

  async expectSearchFilterContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.searchFilter), substring, timeoutMs);
  }

  async expectSearchFilterValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.searchFilter), value, timeoutMs);
  }

  async expectSearchFilterEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.searchFilter), count, timeoutMs);
  }

  async scrollSearchFilterIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.searchFilter));
  }

  async expectExpenseTypeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.expenseType), timeoutMs);
  }

  async expectExpenseTypeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.expenseType), expected, timeoutMs);
  }

  async expectExpenseTypeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.expenseType), substring, timeoutMs);
  }

  async expectExpenseTypeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.expenseType), value, timeoutMs);
  }

  async expectExpenseTypeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.expenseType), timeoutMs);
  }

  async expectExpenseTypeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.expenseType), timeoutMs);
  }

  async expectExpenseTypeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.expenseType), timeoutMs);
  }

  async expectExpenseTypeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.expenseType), timeoutMs);
  }

  async expectExpenseTypeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.expenseType), timeoutMs);
  }

  async expectExpenseTypeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.expenseType), count, timeoutMs);
  }

  async scrollExpenseTypeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.expenseType));
  }

  async doubleClickSelectExpense(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.selectExpense));
  }

  async longPressSelectExpense(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.selectExpense));
  }

  async expectSelectExpenseHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.selectExpense), timeoutMs);
  }

  async expectSelectExpenseText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.selectExpense), expected, timeoutMs);
  }

  async expectSelectExpenseContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.selectExpense), substring, timeoutMs);
  }

  async expectSelectExpenseValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.selectExpense), value, timeoutMs);
  }

  async expectSelectExpenseEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.selectExpense), timeoutMs);
  }

  async expectSelectExpenseDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.selectExpense), timeoutMs);
  }

  async expectSelectExpenseChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.selectExpense), timeoutMs);
  }

  async expectSelectExpenseUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.selectExpense), timeoutMs);
  }

  async expectSelectExpenseFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.selectExpense), timeoutMs);
  }

  async expectSelectExpenseCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.selectExpense), count, timeoutMs);
  }

  async scrollSelectExpenseIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.selectExpense));
  }

  async doubleClickSelectExpenseSelectExpense(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.selectExpenseSelectExpense));
  }

  async longPressSelectExpenseSelectExpense(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.selectExpenseSelectExpense));
  }

  async expectSelectExpenseSelectExpenseHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.selectExpenseSelectExpense), timeoutMs);
  }

  async expectSelectExpenseSelectExpenseText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.selectExpenseSelectExpense), expected, timeoutMs);
  }

  async expectSelectExpenseSelectExpenseContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.selectExpenseSelectExpense), substring, timeoutMs);
  }

  async expectSelectExpenseSelectExpenseValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.selectExpenseSelectExpense), value, timeoutMs);
  }

  async expectSelectExpenseSelectExpenseEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.selectExpenseSelectExpense), timeoutMs);
  }

  async expectSelectExpenseSelectExpenseDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.selectExpenseSelectExpense), timeoutMs);
  }

  async expectSelectExpenseSelectExpenseChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.selectExpenseSelectExpense), timeoutMs);
  }

  async expectSelectExpenseSelectExpenseUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.selectExpenseSelectExpense), timeoutMs);
  }

  async expectSelectExpenseSelectExpenseFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.selectExpenseSelectExpense), timeoutMs);
  }

  async expectSelectExpenseSelectExpenseCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.selectExpenseSelectExpense), count, timeoutMs);
  }

  async scrollSelectExpenseSelectExpenseIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.selectExpenseSelectExpense));
  }

  async typeTextFromDate(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, ClaimRequestsPage.L.fromDate), value);
  }

  async expectFromDateHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.fromDate), timeoutMs);
  }

  async expectFromDateText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.fromDate), expected, timeoutMs);
  }

  async expectFromDateContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.fromDate), substring, timeoutMs);
  }

  async expectFromDateValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.fromDate), value, timeoutMs);
  }

  async expectFromDateEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.fromDate), timeoutMs);
  }

  async expectFromDateDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.fromDate), timeoutMs);
  }

  async expectFromDateChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.fromDate), timeoutMs);
  }

  async expectFromDateUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.fromDate), timeoutMs);
  }

  async expectFromDateFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.fromDate), timeoutMs);
  }

  async expectFromDateCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.fromDate), count, timeoutMs);
  }

  async scrollFromDateIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.fromDate));
  }

  async typeTextToDate(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, ClaimRequestsPage.L.toDate), value);
  }

  async expectToDateHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.toDate), timeoutMs);
  }

  async expectToDateText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.toDate), expected, timeoutMs);
  }

  async expectToDateContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.toDate), substring, timeoutMs);
  }

  async expectToDateValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.toDate), value, timeoutMs);
  }

  async expectToDateEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.toDate), timeoutMs);
  }

  async expectToDateDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.toDate), timeoutMs);
  }

  async expectToDateChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.toDate), timeoutMs);
  }

  async expectToDateUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.toDate), timeoutMs);
  }

  async expectToDateFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.toDate), timeoutMs);
  }

  async expectToDateCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.toDate), count, timeoutMs);
  }

  async scrollToDateIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.toDate));
  }

  async expectClaimStatusHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.claimStatus), timeoutMs);
  }

  async expectClaimStatusText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.claimStatus), expected, timeoutMs);
  }

  async expectClaimStatusContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.claimStatus), substring, timeoutMs);
  }

  async expectClaimStatusValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.claimStatus), value, timeoutMs);
  }

  async expectClaimStatusEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.claimStatus), timeoutMs);
  }

  async expectClaimStatusDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.claimStatus), timeoutMs);
  }

  async expectClaimStatusChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.claimStatus), timeoutMs);
  }

  async expectClaimStatusUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.claimStatus), timeoutMs);
  }

  async expectClaimStatusFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.claimStatus), timeoutMs);
  }

  async expectClaimStatusCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.claimStatus), count, timeoutMs);
  }

  async scrollClaimStatusIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.claimStatus));
  }

  async doubleClickSelectStatus(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.selectStatus));
  }

  async longPressSelectStatus(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.selectStatus));
  }

  async expectSelectStatusHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.selectStatus), timeoutMs);
  }

  async expectSelectStatusText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.selectStatus), expected, timeoutMs);
  }

  async expectSelectStatusContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.selectStatus), substring, timeoutMs);
  }

  async expectSelectStatusValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.selectStatus), value, timeoutMs);
  }

  async expectSelectStatusEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.selectStatus), timeoutMs);
  }

  async expectSelectStatusDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.selectStatus), timeoutMs);
  }

  async expectSelectStatusChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.selectStatus), timeoutMs);
  }

  async expectSelectStatusUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.selectStatus), timeoutMs);
  }

  async expectSelectStatusFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.selectStatus), timeoutMs);
  }

  async expectSelectStatusCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.selectStatus), count, timeoutMs);
  }

  async scrollSelectStatusIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.selectStatus));
  }

  async doubleClickSelectStatusSelectStatus(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.selectStatusSelectStatus));
  }

  async longPressSelectStatusSelectStatus(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.selectStatusSelectStatus));
  }

  async expectSelectStatusSelectStatusHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.selectStatusSelectStatus), timeoutMs);
  }

  async expectSelectStatusSelectStatusText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.selectStatusSelectStatus), expected, timeoutMs);
  }

  async expectSelectStatusSelectStatusContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.selectStatusSelectStatus), substring, timeoutMs);
  }

  async expectSelectStatusSelectStatusValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.selectStatusSelectStatus), value, timeoutMs);
  }

  async expectSelectStatusSelectStatusEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.selectStatusSelectStatus), timeoutMs);
  }

  async expectSelectStatusSelectStatusDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.selectStatusSelectStatus), timeoutMs);
  }

  async expectSelectStatusSelectStatusChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.selectStatusSelectStatus), timeoutMs);
  }

  async expectSelectStatusSelectStatusUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.selectStatusSelectStatus), timeoutMs);
  }

  async expectSelectStatusSelectStatusFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.selectStatusSelectStatus), timeoutMs);
  }

  async expectSelectStatusSelectStatusCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.selectStatusSelectStatus), count, timeoutMs);
  }

  async scrollSelectStatusSelectStatusIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.selectStatusSelectStatus));
  }

  async expectEmployeeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.employee), timeoutMs);
  }

  async expectEmployeeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.employee), expected, timeoutMs);
  }

  async expectEmployeeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.employee), substring, timeoutMs);
  }

  async expectEmployeeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.employee), value, timeoutMs);
  }

  async expectEmployeeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.employee), timeoutMs);
  }

  async expectEmployeeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.employee), timeoutMs);
  }

  async expectEmployeeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.employee), timeoutMs);
  }

  async expectEmployeeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.employee), timeoutMs);
  }

  async expectEmployeeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.employee), timeoutMs);
  }

  async expectEmployeeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.employee), count, timeoutMs);
  }

  async scrollEmployeeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.employee));
  }

  async doubleClickSelectEmployee(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.selectEmployee));
  }

  async longPressSelectEmployee(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.selectEmployee));
  }

  async expectSelectEmployeeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.selectEmployee), timeoutMs);
  }

  async expectSelectEmployeeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.selectEmployee), expected, timeoutMs);
  }

  async expectSelectEmployeeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.selectEmployee), substring, timeoutMs);
  }

  async expectSelectEmployeeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.selectEmployee), value, timeoutMs);
  }

  async expectSelectEmployeeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.selectEmployee), timeoutMs);
  }

  async expectSelectEmployeeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.selectEmployee), timeoutMs);
  }

  async expectSelectEmployeeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.selectEmployee), timeoutMs);
  }

  async expectSelectEmployeeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.selectEmployee), timeoutMs);
  }

  async expectSelectEmployeeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.selectEmployee), timeoutMs);
  }

  async expectSelectEmployeeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.selectEmployee), count, timeoutMs);
  }

  async scrollSelectEmployeeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.selectEmployee));
  }

  async doubleClickSelectEmployeeSelectEmployee(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.selectEmployeeSelectEmployee));
  }

  async longPressSelectEmployeeSelectEmployee(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.selectEmployeeSelectEmployee));
  }

  async expectSelectEmployeeSelectEmployeeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.selectEmployeeSelectEmployee), timeoutMs);
  }

  async expectSelectEmployeeSelectEmployeeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.selectEmployeeSelectEmployee), expected, timeoutMs);
  }

  async expectSelectEmployeeSelectEmployeeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.selectEmployeeSelectEmployee), substring, timeoutMs);
  }

  async expectSelectEmployeeSelectEmployeeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.selectEmployeeSelectEmployee), value, timeoutMs);
  }

  async expectSelectEmployeeSelectEmployeeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.selectEmployeeSelectEmployee), timeoutMs);
  }

  async expectSelectEmployeeSelectEmployeeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.selectEmployeeSelectEmployee), timeoutMs);
  }

  async expectSelectEmployeeSelectEmployeeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.selectEmployeeSelectEmployee), timeoutMs);
  }

  async expectSelectEmployeeSelectEmployeeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.selectEmployeeSelectEmployee), timeoutMs);
  }

  async expectSelectEmployeeSelectEmployeeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.selectEmployeeSelectEmployee), timeoutMs);
  }

  async expectSelectEmployeeSelectEmployeeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.selectEmployeeSelectEmployee), count, timeoutMs);
  }

  async scrollSelectEmployeeSelectEmployeeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.selectEmployeeSelectEmployee));
  }

  async longPressSearch(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.search));
  }

  async expectSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.search), timeoutMs);
  }

  async expectSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.search), expected, timeoutMs);
  }

  async expectSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.search), substring, timeoutMs);
  }

  async expectSearchValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.search), value, timeoutMs);
  }

  async expectSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.search), timeoutMs);
  }

  async expectSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.search), timeoutMs);
  }

  async expectSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.search), timeoutMs);
  }

  async expectSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.search), timeoutMs);
  }

  async expectSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.search), timeoutMs);
  }

  async expectSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.search), count, timeoutMs);
  }

  async scrollSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.search));
  }

  async longPressReset(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.reset));
  }

  async expectResetHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.reset), timeoutMs);
  }

  async expectResetText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.reset), expected, timeoutMs);
  }

  async expectResetContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.reset), substring, timeoutMs);
  }

  async expectResetValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.reset), value, timeoutMs);
  }

  async expectResetEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.reset), timeoutMs);
  }

  async expectResetDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.reset), timeoutMs);
  }

  async expectResetChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.reset), timeoutMs);
  }

  async expectResetUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.reset), timeoutMs);
  }

  async expectResetFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.reset), timeoutMs);
  }

  async expectResetCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.reset), count, timeoutMs);
  }

  async scrollResetIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.reset));
  }

  async doubleClickBreezingMinds(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ClaimRequestsPage.L.breezingMinds));
  }

  async longPressBreezingMinds(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ClaimRequestsPage.L.breezingMinds));
  }

  async expectBreezingMindsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ClaimRequestsPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ClaimRequestsPage.L.breezingMinds), expected, timeoutMs);
  }

  async expectBreezingMindsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ClaimRequestsPage.L.breezingMinds), substring, timeoutMs);
  }

  async expectBreezingMindsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ClaimRequestsPage.L.breezingMinds), value, timeoutMs);
  }

  async expectBreezingMindsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ClaimRequestsPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ClaimRequestsPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ClaimRequestsPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ClaimRequestsPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ClaimRequestsPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ClaimRequestsPage.L.breezingMinds), count, timeoutMs);
  }

  async scrollBreezingMindsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ClaimRequestsPage.L.breezingMinds));
  }

}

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

export class MyClaimPage {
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
    downloadDocuments: { strategy: 'role' as const, value: 'Download Documents', role: 'link', actionKind: 'link' as const },
    expensesClaims: { strategy: 'role' as const, value: 'Expenses Claims', role: 'link', actionKind: 'link' as const },
    flexiBenefitPlan: { strategy: 'role' as const, value: 'Flexi Benefit Plan', role: 'link', actionKind: 'link' as const },
    investmentDeclaration: { strategy: 'role' as const, value: 'Investment Declaration', role: 'link', actionKind: 'link' as const },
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
    compensationFinanceOption: { strategy: 'role' as const, value: 'Compensation & Finance', role: 'option', actionKind: 'generic' as const },
    myClaim: { strategy: 'role' as const, value: 'My Claim', role: 'option', actionKind: 'generic' as const },
    submitClaim: { strategy: 'css' as const, value: '#btnAddUser', role: 'link', actionKind: 'link' as const },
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
    search: { strategy: 'css' as const, value: '#search-button', role: 'button', actionKind: 'button' as const },
    reset: { strategy: 'css' as const, value: '#reset-button', role: 'button', actionKind: 'button' as const },
    breezingMinds: { strategy: 'role' as const, value: 'ESS', role: 'link', actionKind: 'link' as const },
  } as const;

  readonly idtable: WebTable; // columns: ["Claim ID", "Expense Type", "Expense From", "Expense To", "Claimed Amount", "Approved Amount", "Status", "Expected Payment Date", "Submitted On", "Updated On", "Actions"]

  constructor(private readonly page: Page) {
    this.idtable = webTable(this.page, '#idtable');
  }

  async clickEmployeeSelfService(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.employeeSelfService));
  }

  async expectEmployeeSelfServiceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.employeeSelfService), timeoutMs, soft);
  }

  async clickJagadeeshMLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.jagadeeshMLink));
  }

  async expectJagadeeshMLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.jagadeeshMLink), timeoutMs, soft);
  }

  async clickCover(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.cover));
  }

  async expectCoverVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.cover), timeoutMs, soft);
  }

  async clickDashboard(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.dashboard));
  }

  async expectDashboardVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.dashboard), timeoutMs, soft);
  }

  async clickMyWorkspace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.myWorkspace));
  }

  async expectMyWorkspaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.myWorkspace), timeoutMs, soft);
  }

  async clickAnnouncement(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.announcement));
  }

  async expectAnnouncementVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.announcement), timeoutMs, soft);
  }

  async clickApplyLeave(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.applyLeave));
  }

  async expectApplyLeaveVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.applyLeave), timeoutMs, soft);
  }

  async clickAttendanceTime(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.attendanceTime));
  }

  async expectAttendanceTimeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.attendanceTime), timeoutMs, soft);
  }

  async clickCompensationFinance(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.compensationFinance));
  }

  async expectCompensationFinanceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.compensationFinance), timeoutMs, soft);
  }

  async clickDownloadDocuments(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.downloadDocuments));
  }

  async expectDownloadDocumentsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.downloadDocuments), timeoutMs, soft);
  }

  async clickExpensesClaims(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.expensesClaims));
  }

  async expectExpensesClaimsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.expensesClaims), timeoutMs, soft);
  }

  async clickFlexiBenefitPlan(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.flexiBenefitPlan));
  }

  async expectFlexiBenefitPlanVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.flexiBenefitPlan), timeoutMs, soft);
  }

  async clickInvestmentDeclaration(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.investmentDeclaration));
  }

  async expectInvestmentDeclarationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.investmentDeclaration), timeoutMs, soft);
  }

  async clickPerformanceReviews(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.performanceReviews));
  }

  async expectPerformanceReviewsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.performanceReviews), timeoutMs, soft);
  }

  async clickResignation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.resignation));
  }

  async expectResignationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.resignation), timeoutMs, soft);
  }

  async clickTeamWorkspace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.teamWorkspace));
  }

  async expectTeamWorkspaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.teamWorkspace), timeoutMs, soft);
  }

  async clickWorkPlace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.workPlace));
  }

  async expectWorkPlaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.workPlace), timeoutMs, soft);
  }

  async clickLogout(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.logout));
  }

  async expectLogoutVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.logout), timeoutMs, soft);
  }

  async clickHideNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.hideNavigation));
  }

  async expectHideNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.hideNavigation), timeoutMs, soft);
  }

  async clickMinifyNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.minifyNavigation));
  }

  async expectMinifyNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.minifyNavigation), timeoutMs, soft);
  }

  async clickLockNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.lockNavigation));
  }

  async expectLockNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.lockNavigation), timeoutMs, soft);
  }

  async clickYouGot0Unread(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.youGot0Unread));
  }

  async expectYouGot0UnreadVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.youGot0Unread), timeoutMs, soft);
  }

  async clickMyApps(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.myApps));
  }

  async expectMyAppsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.myApps), timeoutMs, soft);
  }

  async clickMyProfile(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.myProfile));
  }

  async expectMyProfileVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.myProfile), timeoutMs, soft);
  }

  async clickHome(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.home));
  }

  async expectHomeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.home), timeoutMs, soft);
  }

  async clickMyWorkspaceOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.myWorkspaceOption));
  }

  async expectMyWorkspaceOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.myWorkspaceOption), timeoutMs, soft);
  }

  async clickCompensationFinanceOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.compensationFinanceOption));
  }

  async expectCompensationFinanceOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.compensationFinanceOption), timeoutMs, soft);
  }

  async clickMyClaim(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.myClaim));
  }

  async expectMyClaimVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.myClaim), timeoutMs, soft);
  }

  async clickSubmitClaim(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.submitClaim));
  }

  async expectSubmitClaimVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.submitClaim), timeoutMs, soft);
  }

  async clickClose(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.close));
  }

  async doubleClickClose(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.close));
  }

  async expectCloseVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.close), timeoutMs, soft);
  }

  async clickCloseButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.closeButton));
  }

  async doubleClickCloseButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.closeButton));
  }

  async expectCloseButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.closeButton), timeoutMs, soft);
  }

  async getInnerTextSearchFilter(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MyClaimPage.L.searchFilter));
  }

  async expectSearchFilterVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.searchFilter), timeoutMs, soft);
  }

  async selectExpenseType(value: string): Promise<void> {
    await selectOptionWhenVisible(webLocator(this.page, MyClaimPage.L.expenseType), value);
  }

  async expectExpenseTypeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.expenseType), timeoutMs, soft);
  }

  async clickSelectExpense(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.selectExpense));
  }

  async expectSelectExpenseVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.selectExpense), timeoutMs, soft);
  }

  async clickSelectExpenseSelectExpense(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.selectExpenseSelectExpense));
  }

  async expectSelectExpenseSelectExpenseVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.selectExpenseSelectExpense), timeoutMs, soft);
  }

  async fillFromDate(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, MyClaimPage.L.fromDate), value);
  }

  async clearFromDate(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, MyClaimPage.L.fromDate));
  }

  async getFromDateValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MyClaimPage.L.fromDate));
  }

  async expectFromDateVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.fromDate), timeoutMs, soft);
  }

  async fillToDate(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, MyClaimPage.L.toDate), value);
  }

  async clearToDate(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, MyClaimPage.L.toDate));
  }

  async getToDateValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MyClaimPage.L.toDate));
  }

  async expectToDateVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.toDate), timeoutMs, soft);
  }

  async selectClaimStatus(value: string): Promise<void> {
    await selectOptionWhenVisible(webLocator(this.page, MyClaimPage.L.claimStatus), value);
  }

  async expectClaimStatusVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.claimStatus), timeoutMs, soft);
  }

  async clickSelectStatus(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.selectStatus));
  }

  async expectSelectStatusVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.selectStatus), timeoutMs, soft);
  }

  async clickSelectStatusSelectStatus(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.selectStatusSelectStatus));
  }

  async expectSelectStatusSelectStatusVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.selectStatusSelectStatus), timeoutMs, soft);
  }

  async clickSearch(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.search));
  }

  async doubleClickSearch(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.search));
  }

  async expectSearchVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.search), timeoutMs, soft);
  }

  async clickReset(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.reset));
  }

  async doubleClickReset(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.reset));
  }

  async expectResetVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.reset), timeoutMs, soft);
  }

  async clickBreezingMinds(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.breezingMinds));
  }

  async expectBreezingMindsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyClaimPage.L.breezingMinds), timeoutMs, soft);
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
    await expectPageTitle(this.page, 'My Claim - BreezingMinds ESS', timeoutMs);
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
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.employeeSelfService));
  }

  async longPressEmployeeSelfService(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.employeeSelfService));
  }

  async expectEmployeeSelfServiceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.employeeSelfService), expected, timeoutMs);
  }

  async expectEmployeeSelfServiceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.employeeSelfService), substring, timeoutMs);
  }

  async expectEmployeeSelfServiceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.employeeSelfService), value, timeoutMs);
  }

  async expectEmployeeSelfServiceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.employeeSelfService), count, timeoutMs);
  }

  async scrollEmployeeSelfServiceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.employeeSelfService));
  }

  async doubleClickJagadeeshMLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.jagadeeshMLink));
  }

  async longPressJagadeeshMLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.jagadeeshMLink));
  }

  async expectJagadeeshMLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.jagadeeshMLink), expected, timeoutMs);
  }

  async expectJagadeeshMLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.jagadeeshMLink), substring, timeoutMs);
  }

  async expectJagadeeshMLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.jagadeeshMLink), value, timeoutMs);
  }

  async expectJagadeeshMLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.jagadeeshMLink), count, timeoutMs);
  }

  async scrollJagadeeshMLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.jagadeeshMLink));
  }

  async doubleClickCover(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.cover));
  }

  async longPressCover(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.cover));
  }

  async expectCoverHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.cover), timeoutMs);
  }

  async expectCoverText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.cover), expected, timeoutMs);
  }

  async expectCoverContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.cover), substring, timeoutMs);
  }

  async expectCoverValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.cover), value, timeoutMs);
  }

  async expectCoverEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.cover), timeoutMs);
  }

  async expectCoverDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.cover), timeoutMs);
  }

  async expectCoverChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.cover), timeoutMs);
  }

  async expectCoverUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.cover), timeoutMs);
  }

  async expectCoverFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.cover), timeoutMs);
  }

  async expectCoverCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.cover), count, timeoutMs);
  }

  async scrollCoverIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.cover));
  }

  async doubleClickDashboard(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.dashboard));
  }

  async longPressDashboard(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.dashboard));
  }

  async expectDashboardHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.dashboard), timeoutMs);
  }

  async expectDashboardText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.dashboard), expected, timeoutMs);
  }

  async expectDashboardContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.dashboard), substring, timeoutMs);
  }

  async expectDashboardValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.dashboard), value, timeoutMs);
  }

  async expectDashboardEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.dashboard), timeoutMs);
  }

  async expectDashboardDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.dashboard), timeoutMs);
  }

  async expectDashboardChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.dashboard), timeoutMs);
  }

  async expectDashboardUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.dashboard), timeoutMs);
  }

  async expectDashboardFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.dashboard), timeoutMs);
  }

  async expectDashboardCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.dashboard), count, timeoutMs);
  }

  async scrollDashboardIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.dashboard));
  }

  async doubleClickMyWorkspace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.myWorkspace));
  }

  async longPressMyWorkspace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.myWorkspace));
  }

  async expectMyWorkspaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.myWorkspace), expected, timeoutMs);
  }

  async expectMyWorkspaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.myWorkspace), substring, timeoutMs);
  }

  async expectMyWorkspaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.myWorkspace), value, timeoutMs);
  }

  async expectMyWorkspaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.myWorkspace), count, timeoutMs);
  }

  async scrollMyWorkspaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.myWorkspace));
  }

  async doubleClickAnnouncement(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.announcement));
  }

  async longPressAnnouncement(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.announcement));
  }

  async expectAnnouncementHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.announcement), expected, timeoutMs);
  }

  async expectAnnouncementContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.announcement), substring, timeoutMs);
  }

  async expectAnnouncementValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.announcement), value, timeoutMs);
  }

  async expectAnnouncementEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.announcement), count, timeoutMs);
  }

  async scrollAnnouncementIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.announcement));
  }

  async doubleClickApplyLeave(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.applyLeave));
  }

  async longPressApplyLeave(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.applyLeave));
  }

  async expectApplyLeaveHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.applyLeave), expected, timeoutMs);
  }

  async expectApplyLeaveContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.applyLeave), substring, timeoutMs);
  }

  async expectApplyLeaveValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.applyLeave), value, timeoutMs);
  }

  async expectApplyLeaveEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.applyLeave), count, timeoutMs);
  }

  async scrollApplyLeaveIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.applyLeave));
  }

  async doubleClickAttendanceTime(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.attendanceTime));
  }

  async longPressAttendanceTime(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.attendanceTime));
  }

  async expectAttendanceTimeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.attendanceTime), expected, timeoutMs);
  }

  async expectAttendanceTimeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.attendanceTime), substring, timeoutMs);
  }

  async expectAttendanceTimeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.attendanceTime), value, timeoutMs);
  }

  async expectAttendanceTimeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.attendanceTime), count, timeoutMs);
  }

  async scrollAttendanceTimeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.attendanceTime));
  }

  async doubleClickCompensationFinance(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.compensationFinance));
  }

  async longPressCompensationFinance(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.compensationFinance));
  }

  async expectCompensationFinanceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.compensationFinance), expected, timeoutMs);
  }

  async expectCompensationFinanceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.compensationFinance), substring, timeoutMs);
  }

  async expectCompensationFinanceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.compensationFinance), value, timeoutMs);
  }

  async expectCompensationFinanceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.compensationFinance), count, timeoutMs);
  }

  async scrollCompensationFinanceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.compensationFinance));
  }

  async doubleClickDownloadDocuments(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.downloadDocuments));
  }

  async longPressDownloadDocuments(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.downloadDocuments));
  }

  async expectDownloadDocumentsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.downloadDocuments), timeoutMs);
  }

  async expectDownloadDocumentsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.downloadDocuments), expected, timeoutMs);
  }

  async expectDownloadDocumentsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.downloadDocuments), substring, timeoutMs);
  }

  async expectDownloadDocumentsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.downloadDocuments), value, timeoutMs);
  }

  async expectDownloadDocumentsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.downloadDocuments), timeoutMs);
  }

  async expectDownloadDocumentsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.downloadDocuments), timeoutMs);
  }

  async expectDownloadDocumentsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.downloadDocuments), timeoutMs);
  }

  async expectDownloadDocumentsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.downloadDocuments), timeoutMs);
  }

  async expectDownloadDocumentsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.downloadDocuments), timeoutMs);
  }

  async expectDownloadDocumentsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.downloadDocuments), count, timeoutMs);
  }

  async scrollDownloadDocumentsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.downloadDocuments));
  }

  async doubleClickExpensesClaims(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.expensesClaims));
  }

  async longPressExpensesClaims(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.expensesClaims));
  }

  async expectExpensesClaimsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.expensesClaims), timeoutMs);
  }

  async expectExpensesClaimsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.expensesClaims), expected, timeoutMs);
  }

  async expectExpensesClaimsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.expensesClaims), substring, timeoutMs);
  }

  async expectExpensesClaimsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.expensesClaims), value, timeoutMs);
  }

  async expectExpensesClaimsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.expensesClaims), timeoutMs);
  }

  async expectExpensesClaimsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.expensesClaims), timeoutMs);
  }

  async expectExpensesClaimsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.expensesClaims), timeoutMs);
  }

  async expectExpensesClaimsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.expensesClaims), timeoutMs);
  }

  async expectExpensesClaimsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.expensesClaims), timeoutMs);
  }

  async expectExpensesClaimsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.expensesClaims), count, timeoutMs);
  }

  async scrollExpensesClaimsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.expensesClaims));
  }

  async doubleClickFlexiBenefitPlan(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.flexiBenefitPlan));
  }

  async longPressFlexiBenefitPlan(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.flexiBenefitPlan));
  }

  async expectFlexiBenefitPlanHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.flexiBenefitPlan), timeoutMs);
  }

  async expectFlexiBenefitPlanText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.flexiBenefitPlan), expected, timeoutMs);
  }

  async expectFlexiBenefitPlanContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.flexiBenefitPlan), substring, timeoutMs);
  }

  async expectFlexiBenefitPlanValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.flexiBenefitPlan), value, timeoutMs);
  }

  async expectFlexiBenefitPlanEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.flexiBenefitPlan), timeoutMs);
  }

  async expectFlexiBenefitPlanDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.flexiBenefitPlan), timeoutMs);
  }

  async expectFlexiBenefitPlanChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.flexiBenefitPlan), timeoutMs);
  }

  async expectFlexiBenefitPlanUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.flexiBenefitPlan), timeoutMs);
  }

  async expectFlexiBenefitPlanFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.flexiBenefitPlan), timeoutMs);
  }

  async expectFlexiBenefitPlanCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.flexiBenefitPlan), count, timeoutMs);
  }

  async scrollFlexiBenefitPlanIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.flexiBenefitPlan));
  }

  async doubleClickInvestmentDeclaration(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.investmentDeclaration));
  }

  async longPressInvestmentDeclaration(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.investmentDeclaration));
  }

  async expectInvestmentDeclarationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.investmentDeclaration), timeoutMs);
  }

  async expectInvestmentDeclarationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.investmentDeclaration), expected, timeoutMs);
  }

  async expectInvestmentDeclarationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.investmentDeclaration), substring, timeoutMs);
  }

  async expectInvestmentDeclarationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.investmentDeclaration), value, timeoutMs);
  }

  async expectInvestmentDeclarationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.investmentDeclaration), timeoutMs);
  }

  async expectInvestmentDeclarationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.investmentDeclaration), timeoutMs);
  }

  async expectInvestmentDeclarationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.investmentDeclaration), timeoutMs);
  }

  async expectInvestmentDeclarationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.investmentDeclaration), timeoutMs);
  }

  async expectInvestmentDeclarationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.investmentDeclaration), timeoutMs);
  }

  async expectInvestmentDeclarationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.investmentDeclaration), count, timeoutMs);
  }

  async scrollInvestmentDeclarationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.investmentDeclaration));
  }

  async doubleClickPerformanceReviews(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.performanceReviews));
  }

  async longPressPerformanceReviews(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.performanceReviews));
  }

  async expectPerformanceReviewsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.performanceReviews), expected, timeoutMs);
  }

  async expectPerformanceReviewsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.performanceReviews), substring, timeoutMs);
  }

  async expectPerformanceReviewsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.performanceReviews), value, timeoutMs);
  }

  async expectPerformanceReviewsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.performanceReviews), count, timeoutMs);
  }

  async scrollPerformanceReviewsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.performanceReviews));
  }

  async doubleClickResignation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.resignation));
  }

  async longPressResignation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.resignation));
  }

  async expectResignationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.resignation), timeoutMs);
  }

  async expectResignationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.resignation), expected, timeoutMs);
  }

  async expectResignationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.resignation), substring, timeoutMs);
  }

  async expectResignationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.resignation), value, timeoutMs);
  }

  async expectResignationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.resignation), timeoutMs);
  }

  async expectResignationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.resignation), timeoutMs);
  }

  async expectResignationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.resignation), timeoutMs);
  }

  async expectResignationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.resignation), timeoutMs);
  }

  async expectResignationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.resignation), timeoutMs);
  }

  async expectResignationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.resignation), count, timeoutMs);
  }

  async scrollResignationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.resignation));
  }

  async doubleClickTeamWorkspace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.teamWorkspace));
  }

  async longPressTeamWorkspace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.teamWorkspace));
  }

  async expectTeamWorkspaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.teamWorkspace), expected, timeoutMs);
  }

  async expectTeamWorkspaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.teamWorkspace), substring, timeoutMs);
  }

  async expectTeamWorkspaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.teamWorkspace), value, timeoutMs);
  }

  async expectTeamWorkspaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.teamWorkspace), count, timeoutMs);
  }

  async scrollTeamWorkspaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.teamWorkspace));
  }

  async doubleClickWorkPlace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.workPlace));
  }

  async longPressWorkPlace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.workPlace));
  }

  async expectWorkPlaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.workPlace), expected, timeoutMs);
  }

  async expectWorkPlaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.workPlace), substring, timeoutMs);
  }

  async expectWorkPlaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.workPlace), value, timeoutMs);
  }

  async expectWorkPlaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.workPlace), count, timeoutMs);
  }

  async scrollWorkPlaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.workPlace));
  }

  async doubleClickLogout(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.logout));
  }

  async longPressLogout(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.logout));
  }

  async expectLogoutHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.logout), timeoutMs);
  }

  async expectLogoutText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.logout), expected, timeoutMs);
  }

  async expectLogoutContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.logout), substring, timeoutMs);
  }

  async expectLogoutValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.logout), value, timeoutMs);
  }

  async expectLogoutEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.logout), timeoutMs);
  }

  async expectLogoutDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.logout), timeoutMs);
  }

  async expectLogoutChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.logout), timeoutMs);
  }

  async expectLogoutUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.logout), timeoutMs);
  }

  async expectLogoutFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.logout), timeoutMs);
  }

  async expectLogoutCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.logout), count, timeoutMs);
  }

  async scrollLogoutIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.logout));
  }

  async doubleClickHideNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.hideNavigation));
  }

  async longPressHideNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.hideNavigation));
  }

  async expectHideNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.hideNavigation), expected, timeoutMs);
  }

  async expectHideNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.hideNavigation), substring, timeoutMs);
  }

  async expectHideNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.hideNavigation), value, timeoutMs);
  }

  async expectHideNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.hideNavigation), count, timeoutMs);
  }

  async scrollHideNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.hideNavigation));
  }

  async doubleClickMinifyNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.minifyNavigation));
  }

  async longPressMinifyNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.minifyNavigation));
  }

  async expectMinifyNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.minifyNavigation), expected, timeoutMs);
  }

  async expectMinifyNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.minifyNavigation), substring, timeoutMs);
  }

  async expectMinifyNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.minifyNavigation), value, timeoutMs);
  }

  async expectMinifyNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.minifyNavigation), count, timeoutMs);
  }

  async scrollMinifyNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.minifyNavigation));
  }

  async doubleClickLockNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.lockNavigation));
  }

  async longPressLockNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.lockNavigation));
  }

  async expectLockNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.lockNavigation), expected, timeoutMs);
  }

  async expectLockNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.lockNavigation), substring, timeoutMs);
  }

  async expectLockNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.lockNavigation), value, timeoutMs);
  }

  async expectLockNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.lockNavigation), count, timeoutMs);
  }

  async scrollLockNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.lockNavigation));
  }

  async doubleClickYouGot0Unread(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.youGot0Unread));
  }

  async longPressYouGot0Unread(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.youGot0Unread));
  }

  async expectYouGot0UnreadHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.youGot0Unread), expected, timeoutMs);
  }

  async expectYouGot0UnreadContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.youGot0Unread), substring, timeoutMs);
  }

  async expectYouGot0UnreadValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.youGot0Unread), value, timeoutMs);
  }

  async expectYouGot0UnreadEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.youGot0Unread), count, timeoutMs);
  }

  async scrollYouGot0UnreadIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.youGot0Unread));
  }

  async doubleClickMyApps(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.myApps));
  }

  async longPressMyApps(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.myApps));
  }

  async expectMyAppsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.myApps), timeoutMs);
  }

  async expectMyAppsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.myApps), expected, timeoutMs);
  }

  async expectMyAppsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.myApps), substring, timeoutMs);
  }

  async expectMyAppsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.myApps), value, timeoutMs);
  }

  async expectMyAppsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.myApps), timeoutMs);
  }

  async expectMyAppsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.myApps), timeoutMs);
  }

  async expectMyAppsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.myApps), timeoutMs);
  }

  async expectMyAppsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.myApps), timeoutMs);
  }

  async expectMyAppsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.myApps), timeoutMs);
  }

  async expectMyAppsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.myApps), count, timeoutMs);
  }

  async scrollMyAppsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.myApps));
  }

  async doubleClickMyProfile(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.myProfile));
  }

  async longPressMyProfile(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.myProfile));
  }

  async expectMyProfileHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.myProfile), expected, timeoutMs);
  }

  async expectMyProfileContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.myProfile), substring, timeoutMs);
  }

  async expectMyProfileValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.myProfile), value, timeoutMs);
  }

  async expectMyProfileEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.myProfile), count, timeoutMs);
  }

  async scrollMyProfileIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.myProfile));
  }

  async doubleClickHome(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.home));
  }

  async longPressHome(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.home));
  }

  async expectHomeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.home), timeoutMs);
  }

  async expectHomeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.home), expected, timeoutMs);
  }

  async expectHomeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.home), substring, timeoutMs);
  }

  async expectHomeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.home), value, timeoutMs);
  }

  async expectHomeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.home), timeoutMs);
  }

  async expectHomeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.home), timeoutMs);
  }

  async expectHomeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.home), timeoutMs);
  }

  async expectHomeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.home), timeoutMs);
  }

  async expectHomeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.home), timeoutMs);
  }

  async expectHomeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.home), count, timeoutMs);
  }

  async scrollHomeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.home));
  }

  async doubleClickMyWorkspaceOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.myWorkspaceOption));
  }

  async longPressMyWorkspaceOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.myWorkspaceOption));
  }

  async expectMyWorkspaceOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.myWorkspaceOption), expected, timeoutMs);
  }

  async expectMyWorkspaceOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.myWorkspaceOption), substring, timeoutMs);
  }

  async expectMyWorkspaceOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.myWorkspaceOption), value, timeoutMs);
  }

  async expectMyWorkspaceOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.myWorkspaceOption), count, timeoutMs);
  }

  async scrollMyWorkspaceOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.myWorkspaceOption));
  }

  async doubleClickCompensationFinanceOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.compensationFinanceOption));
  }

  async longPressCompensationFinanceOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.compensationFinanceOption));
  }

  async expectCompensationFinanceOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.compensationFinanceOption), timeoutMs);
  }

  async expectCompensationFinanceOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.compensationFinanceOption), expected, timeoutMs);
  }

  async expectCompensationFinanceOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.compensationFinanceOption), substring, timeoutMs);
  }

  async expectCompensationFinanceOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.compensationFinanceOption), value, timeoutMs);
  }

  async expectCompensationFinanceOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.compensationFinanceOption), timeoutMs);
  }

  async expectCompensationFinanceOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.compensationFinanceOption), timeoutMs);
  }

  async expectCompensationFinanceOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.compensationFinanceOption), timeoutMs);
  }

  async expectCompensationFinanceOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.compensationFinanceOption), timeoutMs);
  }

  async expectCompensationFinanceOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.compensationFinanceOption), timeoutMs);
  }

  async expectCompensationFinanceOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.compensationFinanceOption), count, timeoutMs);
  }

  async scrollCompensationFinanceOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.compensationFinanceOption));
  }

  async doubleClickMyClaim(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.myClaim));
  }

  async longPressMyClaim(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.myClaim));
  }

  async expectMyClaimHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.myClaim), timeoutMs);
  }

  async expectMyClaimText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.myClaim), expected, timeoutMs);
  }

  async expectMyClaimContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.myClaim), substring, timeoutMs);
  }

  async expectMyClaimValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.myClaim), value, timeoutMs);
  }

  async expectMyClaimEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.myClaim), timeoutMs);
  }

  async expectMyClaimDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.myClaim), timeoutMs);
  }

  async expectMyClaimChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.myClaim), timeoutMs);
  }

  async expectMyClaimUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.myClaim), timeoutMs);
  }

  async expectMyClaimFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.myClaim), timeoutMs);
  }

  async expectMyClaimCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.myClaim), count, timeoutMs);
  }

  async scrollMyClaimIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.myClaim));
  }

  async doubleClickSubmitClaim(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.submitClaim));
  }

  async longPressSubmitClaim(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.submitClaim));
  }

  async expectSubmitClaimHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.submitClaim), timeoutMs);
  }

  async expectSubmitClaimText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.submitClaim), expected, timeoutMs);
  }

  async expectSubmitClaimContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.submitClaim), substring, timeoutMs);
  }

  async expectSubmitClaimValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.submitClaim), value, timeoutMs);
  }

  async expectSubmitClaimEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.submitClaim), timeoutMs);
  }

  async expectSubmitClaimDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.submitClaim), timeoutMs);
  }

  async expectSubmitClaimChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.submitClaim), timeoutMs);
  }

  async expectSubmitClaimUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.submitClaim), timeoutMs);
  }

  async expectSubmitClaimFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.submitClaim), timeoutMs);
  }

  async expectSubmitClaimCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.submitClaim), count, timeoutMs);
  }

  async scrollSubmitClaimIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.submitClaim));
  }

  async longPressClose(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.close));
  }

  async expectCloseHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.close), timeoutMs);
  }

  async expectCloseText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.close), expected, timeoutMs);
  }

  async expectCloseContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.close), substring, timeoutMs);
  }

  async expectCloseValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.close), value, timeoutMs);
  }

  async expectCloseEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.close), timeoutMs);
  }

  async expectCloseDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.close), timeoutMs);
  }

  async expectCloseChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.close), timeoutMs);
  }

  async expectCloseUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.close), timeoutMs);
  }

  async expectCloseFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.close), timeoutMs);
  }

  async expectCloseCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.close), count, timeoutMs);
  }

  async scrollCloseIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.close));
  }

  async longPressCloseButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.closeButton));
  }

  async expectCloseButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.closeButton), expected, timeoutMs);
  }

  async expectCloseButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.closeButton), substring, timeoutMs);
  }

  async expectCloseButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.closeButton), value, timeoutMs);
  }

  async expectCloseButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.closeButton), count, timeoutMs);
  }

  async scrollCloseButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.closeButton));
  }

  async clickSearchFilter(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyClaimPage.L.searchFilter));
  }

  async doubleClickSearchFilter(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.searchFilter));
  }

  async longPressSearchFilter(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.searchFilter));
  }

  async expectSearchFilterHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.searchFilter), expected, timeoutMs);
  }

  async expectSearchFilterContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.searchFilter), substring, timeoutMs);
  }

  async expectSearchFilterValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.searchFilter), value, timeoutMs);
  }

  async expectSearchFilterEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.searchFilter), count, timeoutMs);
  }

  async scrollSearchFilterIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.searchFilter));
  }

  async expectExpenseTypeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.expenseType), timeoutMs);
  }

  async expectExpenseTypeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.expenseType), expected, timeoutMs);
  }

  async expectExpenseTypeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.expenseType), substring, timeoutMs);
  }

  async expectExpenseTypeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.expenseType), value, timeoutMs);
  }

  async expectExpenseTypeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.expenseType), timeoutMs);
  }

  async expectExpenseTypeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.expenseType), timeoutMs);
  }

  async expectExpenseTypeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.expenseType), timeoutMs);
  }

  async expectExpenseTypeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.expenseType), timeoutMs);
  }

  async expectExpenseTypeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.expenseType), timeoutMs);
  }

  async expectExpenseTypeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.expenseType), count, timeoutMs);
  }

  async scrollExpenseTypeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.expenseType));
  }

  async doubleClickSelectExpense(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.selectExpense));
  }

  async longPressSelectExpense(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.selectExpense));
  }

  async expectSelectExpenseHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.selectExpense), timeoutMs);
  }

  async expectSelectExpenseText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.selectExpense), expected, timeoutMs);
  }

  async expectSelectExpenseContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.selectExpense), substring, timeoutMs);
  }

  async expectSelectExpenseValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.selectExpense), value, timeoutMs);
  }

  async expectSelectExpenseEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.selectExpense), timeoutMs);
  }

  async expectSelectExpenseDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.selectExpense), timeoutMs);
  }

  async expectSelectExpenseChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.selectExpense), timeoutMs);
  }

  async expectSelectExpenseUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.selectExpense), timeoutMs);
  }

  async expectSelectExpenseFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.selectExpense), timeoutMs);
  }

  async expectSelectExpenseCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.selectExpense), count, timeoutMs);
  }

  async scrollSelectExpenseIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.selectExpense));
  }

  async doubleClickSelectExpenseSelectExpense(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.selectExpenseSelectExpense));
  }

  async longPressSelectExpenseSelectExpense(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.selectExpenseSelectExpense));
  }

  async expectSelectExpenseSelectExpenseHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.selectExpenseSelectExpense), timeoutMs);
  }

  async expectSelectExpenseSelectExpenseText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.selectExpenseSelectExpense), expected, timeoutMs);
  }

  async expectSelectExpenseSelectExpenseContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.selectExpenseSelectExpense), substring, timeoutMs);
  }

  async expectSelectExpenseSelectExpenseValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.selectExpenseSelectExpense), value, timeoutMs);
  }

  async expectSelectExpenseSelectExpenseEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.selectExpenseSelectExpense), timeoutMs);
  }

  async expectSelectExpenseSelectExpenseDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.selectExpenseSelectExpense), timeoutMs);
  }

  async expectSelectExpenseSelectExpenseChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.selectExpenseSelectExpense), timeoutMs);
  }

  async expectSelectExpenseSelectExpenseUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.selectExpenseSelectExpense), timeoutMs);
  }

  async expectSelectExpenseSelectExpenseFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.selectExpenseSelectExpense), timeoutMs);
  }

  async expectSelectExpenseSelectExpenseCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.selectExpenseSelectExpense), count, timeoutMs);
  }

  async scrollSelectExpenseSelectExpenseIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.selectExpenseSelectExpense));
  }

  async typeTextFromDate(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, MyClaimPage.L.fromDate), value);
  }

  async expectFromDateHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.fromDate), timeoutMs);
  }

  async expectFromDateText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.fromDate), expected, timeoutMs);
  }

  async expectFromDateContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.fromDate), substring, timeoutMs);
  }

  async expectFromDateValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.fromDate), value, timeoutMs);
  }

  async expectFromDateEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.fromDate), timeoutMs);
  }

  async expectFromDateDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.fromDate), timeoutMs);
  }

  async expectFromDateChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.fromDate), timeoutMs);
  }

  async expectFromDateUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.fromDate), timeoutMs);
  }

  async expectFromDateFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.fromDate), timeoutMs);
  }

  async expectFromDateCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.fromDate), count, timeoutMs);
  }

  async scrollFromDateIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.fromDate));
  }

  async typeTextToDate(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, MyClaimPage.L.toDate), value);
  }

  async expectToDateHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.toDate), timeoutMs);
  }

  async expectToDateText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.toDate), expected, timeoutMs);
  }

  async expectToDateContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.toDate), substring, timeoutMs);
  }

  async expectToDateValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.toDate), value, timeoutMs);
  }

  async expectToDateEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.toDate), timeoutMs);
  }

  async expectToDateDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.toDate), timeoutMs);
  }

  async expectToDateChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.toDate), timeoutMs);
  }

  async expectToDateUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.toDate), timeoutMs);
  }

  async expectToDateFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.toDate), timeoutMs);
  }

  async expectToDateCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.toDate), count, timeoutMs);
  }

  async scrollToDateIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.toDate));
  }

  async expectClaimStatusHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.claimStatus), timeoutMs);
  }

  async expectClaimStatusText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.claimStatus), expected, timeoutMs);
  }

  async expectClaimStatusContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.claimStatus), substring, timeoutMs);
  }

  async expectClaimStatusValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.claimStatus), value, timeoutMs);
  }

  async expectClaimStatusEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.claimStatus), timeoutMs);
  }

  async expectClaimStatusDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.claimStatus), timeoutMs);
  }

  async expectClaimStatusChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.claimStatus), timeoutMs);
  }

  async expectClaimStatusUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.claimStatus), timeoutMs);
  }

  async expectClaimStatusFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.claimStatus), timeoutMs);
  }

  async expectClaimStatusCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.claimStatus), count, timeoutMs);
  }

  async scrollClaimStatusIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.claimStatus));
  }

  async doubleClickSelectStatus(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.selectStatus));
  }

  async longPressSelectStatus(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.selectStatus));
  }

  async expectSelectStatusHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.selectStatus), timeoutMs);
  }

  async expectSelectStatusText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.selectStatus), expected, timeoutMs);
  }

  async expectSelectStatusContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.selectStatus), substring, timeoutMs);
  }

  async expectSelectStatusValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.selectStatus), value, timeoutMs);
  }

  async expectSelectStatusEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.selectStatus), timeoutMs);
  }

  async expectSelectStatusDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.selectStatus), timeoutMs);
  }

  async expectSelectStatusChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.selectStatus), timeoutMs);
  }

  async expectSelectStatusUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.selectStatus), timeoutMs);
  }

  async expectSelectStatusFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.selectStatus), timeoutMs);
  }

  async expectSelectStatusCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.selectStatus), count, timeoutMs);
  }

  async scrollSelectStatusIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.selectStatus));
  }

  async doubleClickSelectStatusSelectStatus(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.selectStatusSelectStatus));
  }

  async longPressSelectStatusSelectStatus(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.selectStatusSelectStatus));
  }

  async expectSelectStatusSelectStatusHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.selectStatusSelectStatus), timeoutMs);
  }

  async expectSelectStatusSelectStatusText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.selectStatusSelectStatus), expected, timeoutMs);
  }

  async expectSelectStatusSelectStatusContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.selectStatusSelectStatus), substring, timeoutMs);
  }

  async expectSelectStatusSelectStatusValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.selectStatusSelectStatus), value, timeoutMs);
  }

  async expectSelectStatusSelectStatusEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.selectStatusSelectStatus), timeoutMs);
  }

  async expectSelectStatusSelectStatusDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.selectStatusSelectStatus), timeoutMs);
  }

  async expectSelectStatusSelectStatusChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.selectStatusSelectStatus), timeoutMs);
  }

  async expectSelectStatusSelectStatusUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.selectStatusSelectStatus), timeoutMs);
  }

  async expectSelectStatusSelectStatusFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.selectStatusSelectStatus), timeoutMs);
  }

  async expectSelectStatusSelectStatusCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.selectStatusSelectStatus), count, timeoutMs);
  }

  async scrollSelectStatusSelectStatusIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.selectStatusSelectStatus));
  }

  async longPressSearch(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.search));
  }

  async expectSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.search), timeoutMs);
  }

  async expectSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.search), expected, timeoutMs);
  }

  async expectSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.search), substring, timeoutMs);
  }

  async expectSearchValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.search), value, timeoutMs);
  }

  async expectSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.search), timeoutMs);
  }

  async expectSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.search), timeoutMs);
  }

  async expectSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.search), timeoutMs);
  }

  async expectSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.search), timeoutMs);
  }

  async expectSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.search), timeoutMs);
  }

  async expectSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.search), count, timeoutMs);
  }

  async scrollSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.search));
  }

  async longPressReset(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.reset));
  }

  async expectResetHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.reset), timeoutMs);
  }

  async expectResetText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.reset), expected, timeoutMs);
  }

  async expectResetContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.reset), substring, timeoutMs);
  }

  async expectResetValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.reset), value, timeoutMs);
  }

  async expectResetEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.reset), timeoutMs);
  }

  async expectResetDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.reset), timeoutMs);
  }

  async expectResetChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.reset), timeoutMs);
  }

  async expectResetUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.reset), timeoutMs);
  }

  async expectResetFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.reset), timeoutMs);
  }

  async expectResetCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.reset), count, timeoutMs);
  }

  async scrollResetIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.reset));
  }

  async doubleClickBreezingMinds(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyClaimPage.L.breezingMinds));
  }

  async longPressBreezingMinds(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyClaimPage.L.breezingMinds));
  }

  async expectBreezingMindsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyClaimPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyClaimPage.L.breezingMinds), expected, timeoutMs);
  }

  async expectBreezingMindsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyClaimPage.L.breezingMinds), substring, timeoutMs);
  }

  async expectBreezingMindsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyClaimPage.L.breezingMinds), value, timeoutMs);
  }

  async expectBreezingMindsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyClaimPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyClaimPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyClaimPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyClaimPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyClaimPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyClaimPage.L.breezingMinds), count, timeoutMs);
  }

  async scrollBreezingMindsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyClaimPage.L.breezingMinds));
  }

}

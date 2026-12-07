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

export class DownloadDocumentsPage {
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
    downloadDocumentsOption: { strategy: 'role' as const, value: 'Download Documents', role: 'option', actionKind: 'generic' as const },
    close: { strategy: 'role' as const, value: '×', role: 'button', actionKind: 'button' as const },
    closeButton: { strategy: 'role' as const, value: '×', role: 'button', actionKind: 'button' as const },
    searchFilter: { strategy: 'role' as const, value: 'Search & Filter', role: 'heading', level: 2, actionKind: 'text' as const },
    documentType: { strategy: 'css' as const, value: '#filterDocumentType[name="filterDocumentType"]', role: 'combobox', actionKind: 'combobox' as const },
    selectDocumentType: { strategy: 'role' as const, value: 'Select Document Type', role: 'combobox', actionKind: 'generic' as const },
    selectDocumentTypeSelectDocumentType: { strategy: 'css' as const, value: '#select2-filterDocumentType-container', role: 'textbox', actionKind: 'generic' as const },
    financialYear: { strategy: 'css' as const, value: '#filterYear[name="filterYear"]', role: 'combobox', actionKind: 'combobox' as const },
    selectYear: { strategy: 'role' as const, value: 'Select Year', role: 'combobox', actionKind: 'generic' as const },
    selectYearSelectYear: { strategy: 'css' as const, value: '#select2-filterYear-container', role: 'textbox', actionKind: 'generic' as const },
    month: { strategy: 'css' as const, value: '#filterMonth[name="filterMonth"]', role: 'combobox', actionKind: 'combobox' as const },
    selectMonth: { strategy: 'role' as const, value: 'Select Month', role: 'combobox', actionKind: 'generic' as const },
    selectMonthSelectMonth: { strategy: 'css' as const, value: '#select2-filterMonth-container', role: 'textbox', actionKind: 'generic' as const },
    search: { strategy: 'css' as const, value: '#search-button', role: 'button', actionKind: 'button' as const },
    reset: { strategy: 'css' as const, value: '#reset-button', role: 'button', actionKind: 'button' as const },
    previous: { strategy: 'role' as const, value: '« Previous', role: 'option', actionKind: 'generic' as const },
    next: { strategy: 'role' as const, value: 'Next »', role: 'button', actionKind: 'button' as const },
    breezingMinds: { strategy: 'role' as const, value: 'ESS', role: 'link', actionKind: 'link' as const },
  } as const;

  readonly table1: WebTable; // columns: ["Document Type", "Month/Year", "File/Document", "Uploaded On"]

  constructor(private readonly page: Page) {
    this.table1 = webTable(this.page, '#content table');
  }

  async clickEmployeeSelfService(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.employeeSelfService));
  }

  async expectEmployeeSelfServiceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.employeeSelfService), timeoutMs, soft);
  }

  async clickJagadeeshMLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.jagadeeshMLink));
  }

  async expectJagadeeshMLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.jagadeeshMLink), timeoutMs, soft);
  }

  async clickCover(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.cover));
  }

  async expectCoverVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.cover), timeoutMs, soft);
  }

  async clickDashboard(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.dashboard));
  }

  async expectDashboardVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.dashboard), timeoutMs, soft);
  }

  async clickMyWorkspace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.myWorkspace));
  }

  async expectMyWorkspaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.myWorkspace), timeoutMs, soft);
  }

  async clickAnnouncement(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.announcement));
  }

  async expectAnnouncementVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.announcement), timeoutMs, soft);
  }

  async clickApplyLeave(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.applyLeave));
  }

  async expectApplyLeaveVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.applyLeave), timeoutMs, soft);
  }

  async clickAttendanceTime(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.attendanceTime));
  }

  async expectAttendanceTimeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.attendanceTime), timeoutMs, soft);
  }

  async clickCompensationFinance(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.compensationFinance));
  }

  async expectCompensationFinanceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.compensationFinance), timeoutMs, soft);
  }

  async clickDownloadDocuments(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.downloadDocuments));
  }

  async expectDownloadDocumentsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.downloadDocuments), timeoutMs, soft);
  }

  async clickExpensesClaims(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.expensesClaims));
  }

  async expectExpensesClaimsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.expensesClaims), timeoutMs, soft);
  }

  async clickFlexiBenefitPlan(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.flexiBenefitPlan));
  }

  async expectFlexiBenefitPlanVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.flexiBenefitPlan), timeoutMs, soft);
  }

  async clickInvestmentDeclaration(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.investmentDeclaration));
  }

  async expectInvestmentDeclarationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.investmentDeclaration), timeoutMs, soft);
  }

  async clickPerformanceReviews(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.performanceReviews));
  }

  async expectPerformanceReviewsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.performanceReviews), timeoutMs, soft);
  }

  async clickResignation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.resignation));
  }

  async expectResignationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.resignation), timeoutMs, soft);
  }

  async clickTeamWorkspace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.teamWorkspace));
  }

  async expectTeamWorkspaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.teamWorkspace), timeoutMs, soft);
  }

  async clickWorkPlace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.workPlace));
  }

  async expectWorkPlaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.workPlace), timeoutMs, soft);
  }

  async clickLogout(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.logout));
  }

  async expectLogoutVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.logout), timeoutMs, soft);
  }

  async clickHideNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.hideNavigation));
  }

  async expectHideNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.hideNavigation), timeoutMs, soft);
  }

  async clickMinifyNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.minifyNavigation));
  }

  async expectMinifyNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.minifyNavigation), timeoutMs, soft);
  }

  async clickLockNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.lockNavigation));
  }

  async expectLockNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.lockNavigation), timeoutMs, soft);
  }

  async clickYouGot0Unread(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.youGot0Unread));
  }

  async expectYouGot0UnreadVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.youGot0Unread), timeoutMs, soft);
  }

  async clickMyApps(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.myApps));
  }

  async expectMyAppsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.myApps), timeoutMs, soft);
  }

  async clickMyProfile(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.myProfile));
  }

  async expectMyProfileVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.myProfile), timeoutMs, soft);
  }

  async clickHome(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.home));
  }

  async expectHomeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.home), timeoutMs, soft);
  }

  async clickMyWorkspaceOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.myWorkspaceOption));
  }

  async expectMyWorkspaceOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.myWorkspaceOption), timeoutMs, soft);
  }

  async clickCompensationFinanceOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.compensationFinanceOption));
  }

  async expectCompensationFinanceOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.compensationFinanceOption), timeoutMs, soft);
  }

  async clickDownloadDocumentsOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.downloadDocumentsOption));
  }

  async expectDownloadDocumentsOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.downloadDocumentsOption), timeoutMs, soft);
  }

  async clickClose(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.close));
  }

  async doubleClickClose(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.close));
  }

  async expectCloseVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.close), timeoutMs, soft);
  }

  async clickCloseButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.closeButton));
  }

  async doubleClickCloseButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.closeButton));
  }

  async expectCloseButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.closeButton), timeoutMs, soft);
  }

  async getInnerTextSearchFilter(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.searchFilter));
  }

  async expectSearchFilterVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.searchFilter), timeoutMs, soft);
  }

  async selectDocumentType(value: string): Promise<void> {
    await selectOptionWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.documentType), value);
  }

  async expectDocumentTypeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.documentType), timeoutMs, soft);
  }

  async clickSelectDocumentType(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.selectDocumentType));
  }

  async expectSelectDocumentTypeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.selectDocumentType), timeoutMs, soft);
  }

  async clickSelectDocumentTypeSelectDocumentType(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.selectDocumentTypeSelectDocumentType));
  }

  async expectSelectDocumentTypeSelectDocumentTypeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.selectDocumentTypeSelectDocumentType), timeoutMs, soft);
  }

  async selectFinancialYear(value: string): Promise<void> {
    await selectOptionWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.financialYear), value);
  }

  async expectFinancialYearVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.financialYear), timeoutMs, soft);
  }

  async clickSelectYear(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.selectYear));
  }

  async expectSelectYearVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.selectYear), timeoutMs, soft);
  }

  async clickSelectYearSelectYear(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.selectYearSelectYear));
  }

  async expectSelectYearSelectYearVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.selectYearSelectYear), timeoutMs, soft);
  }

  async selectMonth(value: string): Promise<void> {
    await selectOptionWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.month), value);
  }

  async expectMonthVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.month), timeoutMs, soft);
  }

  async clickSelectMonth(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.selectMonth));
  }

  async expectSelectMonthVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.selectMonth), timeoutMs, soft);
  }

  async clickSelectMonthSelectMonth(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.selectMonthSelectMonth));
  }

  async expectSelectMonthSelectMonthVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.selectMonthSelectMonth), timeoutMs, soft);
  }

  async clickSearch(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.search));
  }

  async doubleClickSearch(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.search));
  }

  async expectSearchVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.search), timeoutMs, soft);
  }

  async clickReset(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.reset));
  }

  async doubleClickReset(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.reset));
  }

  async expectResetVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.reset), timeoutMs, soft);
  }

  async clickPrevious(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.previous));
  }

  async expectPreviousVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.previous), timeoutMs, soft);
  }

  async clickNext(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.next));
  }

  async doubleClickNext(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.next));
  }

  async expectNextVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.next), timeoutMs, soft);
  }

  async clickBreezingMinds(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.breezingMinds));
  }

  async expectBreezingMindsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, DownloadDocumentsPage.L.breezingMinds), timeoutMs, soft);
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
    await expectPageTitle(this.page, 'Download Documents - BreezingMinds ESS', timeoutMs);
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
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.employeeSelfService));
  }

  async longPressEmployeeSelfService(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.employeeSelfService));
  }

  async expectEmployeeSelfServiceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.employeeSelfService), expected, timeoutMs);
  }

  async expectEmployeeSelfServiceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.employeeSelfService), substring, timeoutMs);
  }

  async expectEmployeeSelfServiceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.employeeSelfService), value, timeoutMs);
  }

  async expectEmployeeSelfServiceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.employeeSelfService), count, timeoutMs);
  }

  async scrollEmployeeSelfServiceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.employeeSelfService));
  }

  async doubleClickJagadeeshMLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.jagadeeshMLink));
  }

  async longPressJagadeeshMLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.jagadeeshMLink));
  }

  async expectJagadeeshMLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.jagadeeshMLink), expected, timeoutMs);
  }

  async expectJagadeeshMLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.jagadeeshMLink), substring, timeoutMs);
  }

  async expectJagadeeshMLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.jagadeeshMLink), value, timeoutMs);
  }

  async expectJagadeeshMLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.jagadeeshMLink), count, timeoutMs);
  }

  async scrollJagadeeshMLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.jagadeeshMLink));
  }

  async doubleClickCover(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.cover));
  }

  async longPressCover(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.cover));
  }

  async expectCoverHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.cover), timeoutMs);
  }

  async expectCoverText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.cover), expected, timeoutMs);
  }

  async expectCoverContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.cover), substring, timeoutMs);
  }

  async expectCoverValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.cover), value, timeoutMs);
  }

  async expectCoverEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.cover), timeoutMs);
  }

  async expectCoverDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.cover), timeoutMs);
  }

  async expectCoverChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.cover), timeoutMs);
  }

  async expectCoverUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.cover), timeoutMs);
  }

  async expectCoverFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.cover), timeoutMs);
  }

  async expectCoverCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.cover), count, timeoutMs);
  }

  async scrollCoverIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.cover));
  }

  async doubleClickDashboard(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.dashboard));
  }

  async longPressDashboard(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.dashboard));
  }

  async expectDashboardHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.dashboard), timeoutMs);
  }

  async expectDashboardText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.dashboard), expected, timeoutMs);
  }

  async expectDashboardContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.dashboard), substring, timeoutMs);
  }

  async expectDashboardValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.dashboard), value, timeoutMs);
  }

  async expectDashboardEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.dashboard), timeoutMs);
  }

  async expectDashboardDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.dashboard), timeoutMs);
  }

  async expectDashboardChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.dashboard), timeoutMs);
  }

  async expectDashboardUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.dashboard), timeoutMs);
  }

  async expectDashboardFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.dashboard), timeoutMs);
  }

  async expectDashboardCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.dashboard), count, timeoutMs);
  }

  async scrollDashboardIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.dashboard));
  }

  async doubleClickMyWorkspace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.myWorkspace));
  }

  async longPressMyWorkspace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.myWorkspace));
  }

  async expectMyWorkspaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.myWorkspace), expected, timeoutMs);
  }

  async expectMyWorkspaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.myWorkspace), substring, timeoutMs);
  }

  async expectMyWorkspaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.myWorkspace), value, timeoutMs);
  }

  async expectMyWorkspaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.myWorkspace), count, timeoutMs);
  }

  async scrollMyWorkspaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.myWorkspace));
  }

  async doubleClickAnnouncement(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.announcement));
  }

  async longPressAnnouncement(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.announcement));
  }

  async expectAnnouncementHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.announcement), expected, timeoutMs);
  }

  async expectAnnouncementContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.announcement), substring, timeoutMs);
  }

  async expectAnnouncementValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.announcement), value, timeoutMs);
  }

  async expectAnnouncementEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.announcement), count, timeoutMs);
  }

  async scrollAnnouncementIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.announcement));
  }

  async doubleClickApplyLeave(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.applyLeave));
  }

  async longPressApplyLeave(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.applyLeave));
  }

  async expectApplyLeaveHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.applyLeave), expected, timeoutMs);
  }

  async expectApplyLeaveContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.applyLeave), substring, timeoutMs);
  }

  async expectApplyLeaveValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.applyLeave), value, timeoutMs);
  }

  async expectApplyLeaveEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.applyLeave), count, timeoutMs);
  }

  async scrollApplyLeaveIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.applyLeave));
  }

  async doubleClickAttendanceTime(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.attendanceTime));
  }

  async longPressAttendanceTime(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.attendanceTime));
  }

  async expectAttendanceTimeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.attendanceTime), expected, timeoutMs);
  }

  async expectAttendanceTimeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.attendanceTime), substring, timeoutMs);
  }

  async expectAttendanceTimeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.attendanceTime), value, timeoutMs);
  }

  async expectAttendanceTimeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.attendanceTime), count, timeoutMs);
  }

  async scrollAttendanceTimeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.attendanceTime));
  }

  async doubleClickCompensationFinance(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.compensationFinance));
  }

  async longPressCompensationFinance(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.compensationFinance));
  }

  async expectCompensationFinanceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.compensationFinance), expected, timeoutMs);
  }

  async expectCompensationFinanceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.compensationFinance), substring, timeoutMs);
  }

  async expectCompensationFinanceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.compensationFinance), value, timeoutMs);
  }

  async expectCompensationFinanceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.compensationFinance), count, timeoutMs);
  }

  async scrollCompensationFinanceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.compensationFinance));
  }

  async doubleClickDownloadDocuments(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.downloadDocuments));
  }

  async longPressDownloadDocuments(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.downloadDocuments));
  }

  async expectDownloadDocumentsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.downloadDocuments), timeoutMs);
  }

  async expectDownloadDocumentsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.downloadDocuments), expected, timeoutMs);
  }

  async expectDownloadDocumentsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.downloadDocuments), substring, timeoutMs);
  }

  async expectDownloadDocumentsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.downloadDocuments), value, timeoutMs);
  }

  async expectDownloadDocumentsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.downloadDocuments), timeoutMs);
  }

  async expectDownloadDocumentsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.downloadDocuments), timeoutMs);
  }

  async expectDownloadDocumentsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.downloadDocuments), timeoutMs);
  }

  async expectDownloadDocumentsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.downloadDocuments), timeoutMs);
  }

  async expectDownloadDocumentsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.downloadDocuments), timeoutMs);
  }

  async expectDownloadDocumentsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.downloadDocuments), count, timeoutMs);
  }

  async scrollDownloadDocumentsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.downloadDocuments));
  }

  async doubleClickExpensesClaims(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.expensesClaims));
  }

  async longPressExpensesClaims(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.expensesClaims));
  }

  async expectExpensesClaimsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.expensesClaims), timeoutMs);
  }

  async expectExpensesClaimsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.expensesClaims), expected, timeoutMs);
  }

  async expectExpensesClaimsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.expensesClaims), substring, timeoutMs);
  }

  async expectExpensesClaimsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.expensesClaims), value, timeoutMs);
  }

  async expectExpensesClaimsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.expensesClaims), timeoutMs);
  }

  async expectExpensesClaimsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.expensesClaims), timeoutMs);
  }

  async expectExpensesClaimsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.expensesClaims), timeoutMs);
  }

  async expectExpensesClaimsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.expensesClaims), timeoutMs);
  }

  async expectExpensesClaimsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.expensesClaims), timeoutMs);
  }

  async expectExpensesClaimsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.expensesClaims), count, timeoutMs);
  }

  async scrollExpensesClaimsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.expensesClaims));
  }

  async doubleClickFlexiBenefitPlan(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.flexiBenefitPlan));
  }

  async longPressFlexiBenefitPlan(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.flexiBenefitPlan));
  }

  async expectFlexiBenefitPlanHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.flexiBenefitPlan), timeoutMs);
  }

  async expectFlexiBenefitPlanText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.flexiBenefitPlan), expected, timeoutMs);
  }

  async expectFlexiBenefitPlanContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.flexiBenefitPlan), substring, timeoutMs);
  }

  async expectFlexiBenefitPlanValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.flexiBenefitPlan), value, timeoutMs);
  }

  async expectFlexiBenefitPlanEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.flexiBenefitPlan), timeoutMs);
  }

  async expectFlexiBenefitPlanDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.flexiBenefitPlan), timeoutMs);
  }

  async expectFlexiBenefitPlanChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.flexiBenefitPlan), timeoutMs);
  }

  async expectFlexiBenefitPlanUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.flexiBenefitPlan), timeoutMs);
  }

  async expectFlexiBenefitPlanFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.flexiBenefitPlan), timeoutMs);
  }

  async expectFlexiBenefitPlanCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.flexiBenefitPlan), count, timeoutMs);
  }

  async scrollFlexiBenefitPlanIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.flexiBenefitPlan));
  }

  async doubleClickInvestmentDeclaration(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.investmentDeclaration));
  }

  async longPressInvestmentDeclaration(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.investmentDeclaration));
  }

  async expectInvestmentDeclarationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.investmentDeclaration), timeoutMs);
  }

  async expectInvestmentDeclarationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.investmentDeclaration), expected, timeoutMs);
  }

  async expectInvestmentDeclarationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.investmentDeclaration), substring, timeoutMs);
  }

  async expectInvestmentDeclarationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.investmentDeclaration), value, timeoutMs);
  }

  async expectInvestmentDeclarationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.investmentDeclaration), timeoutMs);
  }

  async expectInvestmentDeclarationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.investmentDeclaration), timeoutMs);
  }

  async expectInvestmentDeclarationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.investmentDeclaration), timeoutMs);
  }

  async expectInvestmentDeclarationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.investmentDeclaration), timeoutMs);
  }

  async expectInvestmentDeclarationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.investmentDeclaration), timeoutMs);
  }

  async expectInvestmentDeclarationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.investmentDeclaration), count, timeoutMs);
  }

  async scrollInvestmentDeclarationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.investmentDeclaration));
  }

  async doubleClickPerformanceReviews(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.performanceReviews));
  }

  async longPressPerformanceReviews(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.performanceReviews));
  }

  async expectPerformanceReviewsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.performanceReviews), expected, timeoutMs);
  }

  async expectPerformanceReviewsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.performanceReviews), substring, timeoutMs);
  }

  async expectPerformanceReviewsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.performanceReviews), value, timeoutMs);
  }

  async expectPerformanceReviewsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.performanceReviews), count, timeoutMs);
  }

  async scrollPerformanceReviewsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.performanceReviews));
  }

  async doubleClickResignation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.resignation));
  }

  async longPressResignation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.resignation));
  }

  async expectResignationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.resignation), timeoutMs);
  }

  async expectResignationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.resignation), expected, timeoutMs);
  }

  async expectResignationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.resignation), substring, timeoutMs);
  }

  async expectResignationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.resignation), value, timeoutMs);
  }

  async expectResignationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.resignation), timeoutMs);
  }

  async expectResignationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.resignation), timeoutMs);
  }

  async expectResignationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.resignation), timeoutMs);
  }

  async expectResignationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.resignation), timeoutMs);
  }

  async expectResignationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.resignation), timeoutMs);
  }

  async expectResignationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.resignation), count, timeoutMs);
  }

  async scrollResignationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.resignation));
  }

  async doubleClickTeamWorkspace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.teamWorkspace));
  }

  async longPressTeamWorkspace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.teamWorkspace));
  }

  async expectTeamWorkspaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.teamWorkspace), expected, timeoutMs);
  }

  async expectTeamWorkspaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.teamWorkspace), substring, timeoutMs);
  }

  async expectTeamWorkspaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.teamWorkspace), value, timeoutMs);
  }

  async expectTeamWorkspaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.teamWorkspace), count, timeoutMs);
  }

  async scrollTeamWorkspaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.teamWorkspace));
  }

  async doubleClickWorkPlace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.workPlace));
  }

  async longPressWorkPlace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.workPlace));
  }

  async expectWorkPlaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.workPlace), expected, timeoutMs);
  }

  async expectWorkPlaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.workPlace), substring, timeoutMs);
  }

  async expectWorkPlaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.workPlace), value, timeoutMs);
  }

  async expectWorkPlaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.workPlace), count, timeoutMs);
  }

  async scrollWorkPlaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.workPlace));
  }

  async doubleClickLogout(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.logout));
  }

  async longPressLogout(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.logout));
  }

  async expectLogoutHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.logout), timeoutMs);
  }

  async expectLogoutText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.logout), expected, timeoutMs);
  }

  async expectLogoutContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.logout), substring, timeoutMs);
  }

  async expectLogoutValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.logout), value, timeoutMs);
  }

  async expectLogoutEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.logout), timeoutMs);
  }

  async expectLogoutDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.logout), timeoutMs);
  }

  async expectLogoutChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.logout), timeoutMs);
  }

  async expectLogoutUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.logout), timeoutMs);
  }

  async expectLogoutFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.logout), timeoutMs);
  }

  async expectLogoutCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.logout), count, timeoutMs);
  }

  async scrollLogoutIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.logout));
  }

  async doubleClickHideNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.hideNavigation));
  }

  async longPressHideNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.hideNavigation));
  }

  async expectHideNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.hideNavigation), expected, timeoutMs);
  }

  async expectHideNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.hideNavigation), substring, timeoutMs);
  }

  async expectHideNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.hideNavigation), value, timeoutMs);
  }

  async expectHideNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.hideNavigation), count, timeoutMs);
  }

  async scrollHideNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.hideNavigation));
  }

  async doubleClickMinifyNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.minifyNavigation));
  }

  async longPressMinifyNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.minifyNavigation));
  }

  async expectMinifyNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.minifyNavigation), expected, timeoutMs);
  }

  async expectMinifyNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.minifyNavigation), substring, timeoutMs);
  }

  async expectMinifyNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.minifyNavigation), value, timeoutMs);
  }

  async expectMinifyNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.minifyNavigation), count, timeoutMs);
  }

  async scrollMinifyNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.minifyNavigation));
  }

  async doubleClickLockNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.lockNavigation));
  }

  async longPressLockNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.lockNavigation));
  }

  async expectLockNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.lockNavigation), expected, timeoutMs);
  }

  async expectLockNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.lockNavigation), substring, timeoutMs);
  }

  async expectLockNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.lockNavigation), value, timeoutMs);
  }

  async expectLockNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.lockNavigation), count, timeoutMs);
  }

  async scrollLockNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.lockNavigation));
  }

  async doubleClickYouGot0Unread(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.youGot0Unread));
  }

  async longPressYouGot0Unread(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.youGot0Unread));
  }

  async expectYouGot0UnreadHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.youGot0Unread), expected, timeoutMs);
  }

  async expectYouGot0UnreadContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.youGot0Unread), substring, timeoutMs);
  }

  async expectYouGot0UnreadValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.youGot0Unread), value, timeoutMs);
  }

  async expectYouGot0UnreadEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.youGot0Unread), count, timeoutMs);
  }

  async scrollYouGot0UnreadIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.youGot0Unread));
  }

  async doubleClickMyApps(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.myApps));
  }

  async longPressMyApps(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.myApps));
  }

  async expectMyAppsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.myApps), timeoutMs);
  }

  async expectMyAppsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.myApps), expected, timeoutMs);
  }

  async expectMyAppsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.myApps), substring, timeoutMs);
  }

  async expectMyAppsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.myApps), value, timeoutMs);
  }

  async expectMyAppsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.myApps), timeoutMs);
  }

  async expectMyAppsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.myApps), timeoutMs);
  }

  async expectMyAppsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.myApps), timeoutMs);
  }

  async expectMyAppsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.myApps), timeoutMs);
  }

  async expectMyAppsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.myApps), timeoutMs);
  }

  async expectMyAppsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.myApps), count, timeoutMs);
  }

  async scrollMyAppsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.myApps));
  }

  async doubleClickMyProfile(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.myProfile));
  }

  async longPressMyProfile(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.myProfile));
  }

  async expectMyProfileHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.myProfile), expected, timeoutMs);
  }

  async expectMyProfileContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.myProfile), substring, timeoutMs);
  }

  async expectMyProfileValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.myProfile), value, timeoutMs);
  }

  async expectMyProfileEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.myProfile), count, timeoutMs);
  }

  async scrollMyProfileIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.myProfile));
  }

  async doubleClickHome(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.home));
  }

  async longPressHome(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.home));
  }

  async expectHomeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.home), timeoutMs);
  }

  async expectHomeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.home), expected, timeoutMs);
  }

  async expectHomeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.home), substring, timeoutMs);
  }

  async expectHomeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.home), value, timeoutMs);
  }

  async expectHomeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.home), timeoutMs);
  }

  async expectHomeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.home), timeoutMs);
  }

  async expectHomeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.home), timeoutMs);
  }

  async expectHomeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.home), timeoutMs);
  }

  async expectHomeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.home), timeoutMs);
  }

  async expectHomeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.home), count, timeoutMs);
  }

  async scrollHomeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.home));
  }

  async doubleClickMyWorkspaceOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.myWorkspaceOption));
  }

  async longPressMyWorkspaceOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.myWorkspaceOption));
  }

  async expectMyWorkspaceOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.myWorkspaceOption), expected, timeoutMs);
  }

  async expectMyWorkspaceOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.myWorkspaceOption), substring, timeoutMs);
  }

  async expectMyWorkspaceOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.myWorkspaceOption), value, timeoutMs);
  }

  async expectMyWorkspaceOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.myWorkspaceOption), count, timeoutMs);
  }

  async scrollMyWorkspaceOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.myWorkspaceOption));
  }

  async doubleClickCompensationFinanceOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.compensationFinanceOption));
  }

  async longPressCompensationFinanceOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.compensationFinanceOption));
  }

  async expectCompensationFinanceOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.compensationFinanceOption), timeoutMs);
  }

  async expectCompensationFinanceOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.compensationFinanceOption), expected, timeoutMs);
  }

  async expectCompensationFinanceOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.compensationFinanceOption), substring, timeoutMs);
  }

  async expectCompensationFinanceOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.compensationFinanceOption), value, timeoutMs);
  }

  async expectCompensationFinanceOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.compensationFinanceOption), timeoutMs);
  }

  async expectCompensationFinanceOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.compensationFinanceOption), timeoutMs);
  }

  async expectCompensationFinanceOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.compensationFinanceOption), timeoutMs);
  }

  async expectCompensationFinanceOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.compensationFinanceOption), timeoutMs);
  }

  async expectCompensationFinanceOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.compensationFinanceOption), timeoutMs);
  }

  async expectCompensationFinanceOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.compensationFinanceOption), count, timeoutMs);
  }

  async scrollCompensationFinanceOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.compensationFinanceOption));
  }

  async doubleClickDownloadDocumentsOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.downloadDocumentsOption));
  }

  async longPressDownloadDocumentsOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.downloadDocumentsOption));
  }

  async expectDownloadDocumentsOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.downloadDocumentsOption), timeoutMs);
  }

  async expectDownloadDocumentsOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.downloadDocumentsOption), expected, timeoutMs);
  }

  async expectDownloadDocumentsOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.downloadDocumentsOption), substring, timeoutMs);
  }

  async expectDownloadDocumentsOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.downloadDocumentsOption), value, timeoutMs);
  }

  async expectDownloadDocumentsOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.downloadDocumentsOption), timeoutMs);
  }

  async expectDownloadDocumentsOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.downloadDocumentsOption), timeoutMs);
  }

  async expectDownloadDocumentsOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.downloadDocumentsOption), timeoutMs);
  }

  async expectDownloadDocumentsOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.downloadDocumentsOption), timeoutMs);
  }

  async expectDownloadDocumentsOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.downloadDocumentsOption), timeoutMs);
  }

  async expectDownloadDocumentsOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.downloadDocumentsOption), count, timeoutMs);
  }

  async scrollDownloadDocumentsOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.downloadDocumentsOption));
  }

  async longPressClose(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.close));
  }

  async expectCloseHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.close), timeoutMs);
  }

  async expectCloseText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.close), expected, timeoutMs);
  }

  async expectCloseContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.close), substring, timeoutMs);
  }

  async expectCloseValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.close), value, timeoutMs);
  }

  async expectCloseEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.close), timeoutMs);
  }

  async expectCloseDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.close), timeoutMs);
  }

  async expectCloseChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.close), timeoutMs);
  }

  async expectCloseUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.close), timeoutMs);
  }

  async expectCloseFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.close), timeoutMs);
  }

  async expectCloseCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.close), count, timeoutMs);
  }

  async scrollCloseIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.close));
  }

  async longPressCloseButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.closeButton));
  }

  async expectCloseButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.closeButton), expected, timeoutMs);
  }

  async expectCloseButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.closeButton), substring, timeoutMs);
  }

  async expectCloseButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.closeButton), value, timeoutMs);
  }

  async expectCloseButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.closeButton), count, timeoutMs);
  }

  async scrollCloseButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.closeButton));
  }

  async clickSearchFilter(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.searchFilter));
  }

  async doubleClickSearchFilter(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.searchFilter));
  }

  async longPressSearchFilter(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.searchFilter));
  }

  async expectSearchFilterHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.searchFilter), expected, timeoutMs);
  }

  async expectSearchFilterContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.searchFilter), substring, timeoutMs);
  }

  async expectSearchFilterValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.searchFilter), value, timeoutMs);
  }

  async expectSearchFilterEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.searchFilter), count, timeoutMs);
  }

  async scrollSearchFilterIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.searchFilter));
  }

  async expectDocumentTypeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.documentType), timeoutMs);
  }

  async expectDocumentTypeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.documentType), expected, timeoutMs);
  }

  async expectDocumentTypeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.documentType), substring, timeoutMs);
  }

  async expectDocumentTypeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.documentType), value, timeoutMs);
  }

  async expectDocumentTypeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.documentType), timeoutMs);
  }

  async expectDocumentTypeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.documentType), timeoutMs);
  }

  async expectDocumentTypeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.documentType), timeoutMs);
  }

  async expectDocumentTypeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.documentType), timeoutMs);
  }

  async expectDocumentTypeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.documentType), timeoutMs);
  }

  async expectDocumentTypeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.documentType), count, timeoutMs);
  }

  async scrollDocumentTypeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.documentType));
  }

  async doubleClickSelectDocumentType(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.selectDocumentType));
  }

  async longPressSelectDocumentType(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.selectDocumentType));
  }

  async expectSelectDocumentTypeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.selectDocumentType), timeoutMs);
  }

  async expectSelectDocumentTypeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.selectDocumentType), expected, timeoutMs);
  }

  async expectSelectDocumentTypeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.selectDocumentType), substring, timeoutMs);
  }

  async expectSelectDocumentTypeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.selectDocumentType), value, timeoutMs);
  }

  async expectSelectDocumentTypeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.selectDocumentType), timeoutMs);
  }

  async expectSelectDocumentTypeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.selectDocumentType), timeoutMs);
  }

  async expectSelectDocumentTypeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.selectDocumentType), timeoutMs);
  }

  async expectSelectDocumentTypeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.selectDocumentType), timeoutMs);
  }

  async expectSelectDocumentTypeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.selectDocumentType), timeoutMs);
  }

  async expectSelectDocumentTypeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.selectDocumentType), count, timeoutMs);
  }

  async scrollSelectDocumentTypeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.selectDocumentType));
  }

  async doubleClickSelectDocumentTypeSelectDocumentType(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.selectDocumentTypeSelectDocumentType));
  }

  async longPressSelectDocumentTypeSelectDocumentType(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.selectDocumentTypeSelectDocumentType));
  }

  async expectSelectDocumentTypeSelectDocumentTypeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.selectDocumentTypeSelectDocumentType), timeoutMs);
  }

  async expectSelectDocumentTypeSelectDocumentTypeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.selectDocumentTypeSelectDocumentType), expected, timeoutMs);
  }

  async expectSelectDocumentTypeSelectDocumentTypeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.selectDocumentTypeSelectDocumentType), substring, timeoutMs);
  }

  async expectSelectDocumentTypeSelectDocumentTypeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.selectDocumentTypeSelectDocumentType), value, timeoutMs);
  }

  async expectSelectDocumentTypeSelectDocumentTypeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.selectDocumentTypeSelectDocumentType), timeoutMs);
  }

  async expectSelectDocumentTypeSelectDocumentTypeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.selectDocumentTypeSelectDocumentType), timeoutMs);
  }

  async expectSelectDocumentTypeSelectDocumentTypeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.selectDocumentTypeSelectDocumentType), timeoutMs);
  }

  async expectSelectDocumentTypeSelectDocumentTypeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.selectDocumentTypeSelectDocumentType), timeoutMs);
  }

  async expectSelectDocumentTypeSelectDocumentTypeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.selectDocumentTypeSelectDocumentType), timeoutMs);
  }

  async expectSelectDocumentTypeSelectDocumentTypeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.selectDocumentTypeSelectDocumentType), count, timeoutMs);
  }

  async scrollSelectDocumentTypeSelectDocumentTypeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.selectDocumentTypeSelectDocumentType));
  }

  async expectFinancialYearHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.financialYear), timeoutMs);
  }

  async expectFinancialYearText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.financialYear), expected, timeoutMs);
  }

  async expectFinancialYearContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.financialYear), substring, timeoutMs);
  }

  async expectFinancialYearValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.financialYear), value, timeoutMs);
  }

  async expectFinancialYearEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.financialYear), timeoutMs);
  }

  async expectFinancialYearDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.financialYear), timeoutMs);
  }

  async expectFinancialYearChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.financialYear), timeoutMs);
  }

  async expectFinancialYearUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.financialYear), timeoutMs);
  }

  async expectFinancialYearFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.financialYear), timeoutMs);
  }

  async expectFinancialYearCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.financialYear), count, timeoutMs);
  }

  async scrollFinancialYearIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.financialYear));
  }

  async doubleClickSelectYear(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.selectYear));
  }

  async longPressSelectYear(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.selectYear));
  }

  async expectSelectYearHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.selectYear), timeoutMs);
  }

  async expectSelectYearText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.selectYear), expected, timeoutMs);
  }

  async expectSelectYearContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.selectYear), substring, timeoutMs);
  }

  async expectSelectYearValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.selectYear), value, timeoutMs);
  }

  async expectSelectYearEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.selectYear), timeoutMs);
  }

  async expectSelectYearDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.selectYear), timeoutMs);
  }

  async expectSelectYearChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.selectYear), timeoutMs);
  }

  async expectSelectYearUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.selectYear), timeoutMs);
  }

  async expectSelectYearFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.selectYear), timeoutMs);
  }

  async expectSelectYearCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.selectYear), count, timeoutMs);
  }

  async scrollSelectYearIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.selectYear));
  }

  async doubleClickSelectYearSelectYear(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.selectYearSelectYear));
  }

  async longPressSelectYearSelectYear(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.selectYearSelectYear));
  }

  async expectSelectYearSelectYearHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.selectYearSelectYear), timeoutMs);
  }

  async expectSelectYearSelectYearText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.selectYearSelectYear), expected, timeoutMs);
  }

  async expectSelectYearSelectYearContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.selectYearSelectYear), substring, timeoutMs);
  }

  async expectSelectYearSelectYearValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.selectYearSelectYear), value, timeoutMs);
  }

  async expectSelectYearSelectYearEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.selectYearSelectYear), timeoutMs);
  }

  async expectSelectYearSelectYearDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.selectYearSelectYear), timeoutMs);
  }

  async expectSelectYearSelectYearChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.selectYearSelectYear), timeoutMs);
  }

  async expectSelectYearSelectYearUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.selectYearSelectYear), timeoutMs);
  }

  async expectSelectYearSelectYearFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.selectYearSelectYear), timeoutMs);
  }

  async expectSelectYearSelectYearCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.selectYearSelectYear), count, timeoutMs);
  }

  async scrollSelectYearSelectYearIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.selectYearSelectYear));
  }

  async expectMonthHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.month), timeoutMs);
  }

  async expectMonthText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.month), expected, timeoutMs);
  }

  async expectMonthContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.month), substring, timeoutMs);
  }

  async expectMonthValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.month), value, timeoutMs);
  }

  async expectMonthEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.month), timeoutMs);
  }

  async expectMonthDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.month), timeoutMs);
  }

  async expectMonthChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.month), timeoutMs);
  }

  async expectMonthUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.month), timeoutMs);
  }

  async expectMonthFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.month), timeoutMs);
  }

  async expectMonthCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.month), count, timeoutMs);
  }

  async scrollMonthIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.month));
  }

  async doubleClickSelectMonth(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.selectMonth));
  }

  async longPressSelectMonth(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.selectMonth));
  }

  async expectSelectMonthHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.selectMonth), timeoutMs);
  }

  async expectSelectMonthText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.selectMonth), expected, timeoutMs);
  }

  async expectSelectMonthContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.selectMonth), substring, timeoutMs);
  }

  async expectSelectMonthValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.selectMonth), value, timeoutMs);
  }

  async expectSelectMonthEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.selectMonth), timeoutMs);
  }

  async expectSelectMonthDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.selectMonth), timeoutMs);
  }

  async expectSelectMonthChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.selectMonth), timeoutMs);
  }

  async expectSelectMonthUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.selectMonth), timeoutMs);
  }

  async expectSelectMonthFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.selectMonth), timeoutMs);
  }

  async expectSelectMonthCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.selectMonth), count, timeoutMs);
  }

  async scrollSelectMonthIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.selectMonth));
  }

  async doubleClickSelectMonthSelectMonth(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.selectMonthSelectMonth));
  }

  async longPressSelectMonthSelectMonth(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.selectMonthSelectMonth));
  }

  async expectSelectMonthSelectMonthHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.selectMonthSelectMonth), timeoutMs);
  }

  async expectSelectMonthSelectMonthText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.selectMonthSelectMonth), expected, timeoutMs);
  }

  async expectSelectMonthSelectMonthContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.selectMonthSelectMonth), substring, timeoutMs);
  }

  async expectSelectMonthSelectMonthValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.selectMonthSelectMonth), value, timeoutMs);
  }

  async expectSelectMonthSelectMonthEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.selectMonthSelectMonth), timeoutMs);
  }

  async expectSelectMonthSelectMonthDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.selectMonthSelectMonth), timeoutMs);
  }

  async expectSelectMonthSelectMonthChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.selectMonthSelectMonth), timeoutMs);
  }

  async expectSelectMonthSelectMonthUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.selectMonthSelectMonth), timeoutMs);
  }

  async expectSelectMonthSelectMonthFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.selectMonthSelectMonth), timeoutMs);
  }

  async expectSelectMonthSelectMonthCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.selectMonthSelectMonth), count, timeoutMs);
  }

  async scrollSelectMonthSelectMonthIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.selectMonthSelectMonth));
  }

  async longPressSearch(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.search));
  }

  async expectSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.search), timeoutMs);
  }

  async expectSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.search), expected, timeoutMs);
  }

  async expectSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.search), substring, timeoutMs);
  }

  async expectSearchValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.search), value, timeoutMs);
  }

  async expectSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.search), timeoutMs);
  }

  async expectSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.search), timeoutMs);
  }

  async expectSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.search), timeoutMs);
  }

  async expectSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.search), timeoutMs);
  }

  async expectSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.search), timeoutMs);
  }

  async expectSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.search), count, timeoutMs);
  }

  async scrollSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.search));
  }

  async longPressReset(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.reset));
  }

  async expectResetHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.reset), timeoutMs);
  }

  async expectResetText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.reset), expected, timeoutMs);
  }

  async expectResetContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.reset), substring, timeoutMs);
  }

  async expectResetValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.reset), value, timeoutMs);
  }

  async expectResetEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.reset), timeoutMs);
  }

  async expectResetDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.reset), timeoutMs);
  }

  async expectResetChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.reset), timeoutMs);
  }

  async expectResetUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.reset), timeoutMs);
  }

  async expectResetFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.reset), timeoutMs);
  }

  async expectResetCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.reset), count, timeoutMs);
  }

  async scrollResetIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.reset));
  }

  async doubleClickPrevious(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.previous));
  }

  async longPressPrevious(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.previous));
  }

  async expectPreviousHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.previous), timeoutMs);
  }

  async expectPreviousText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.previous), expected, timeoutMs);
  }

  async expectPreviousContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.previous), substring, timeoutMs);
  }

  async expectPreviousValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.previous), value, timeoutMs);
  }

  async expectPreviousEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.previous), timeoutMs);
  }

  async expectPreviousDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.previous), timeoutMs);
  }

  async expectPreviousChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.previous), timeoutMs);
  }

  async expectPreviousUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.previous), timeoutMs);
  }

  async expectPreviousFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.previous), timeoutMs);
  }

  async expectPreviousCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.previous), count, timeoutMs);
  }

  async scrollPreviousIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.previous));
  }

  async longPressNext(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.next));
  }

  async expectNextHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.next), timeoutMs);
  }

  async expectNextText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.next), expected, timeoutMs);
  }

  async expectNextContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.next), substring, timeoutMs);
  }

  async expectNextValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.next), value, timeoutMs);
  }

  async expectNextEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.next), timeoutMs);
  }

  async expectNextDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.next), timeoutMs);
  }

  async expectNextChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.next), timeoutMs);
  }

  async expectNextUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.next), timeoutMs);
  }

  async expectNextFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.next), timeoutMs);
  }

  async expectNextCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.next), count, timeoutMs);
  }

  async scrollNextIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.next));
  }

  async doubleClickBreezingMinds(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.breezingMinds));
  }

  async longPressBreezingMinds(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.breezingMinds));
  }

  async expectBreezingMindsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, DownloadDocumentsPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, DownloadDocumentsPage.L.breezingMinds), expected, timeoutMs);
  }

  async expectBreezingMindsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, DownloadDocumentsPage.L.breezingMinds), substring, timeoutMs);
  }

  async expectBreezingMindsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, DownloadDocumentsPage.L.breezingMinds), value, timeoutMs);
  }

  async expectBreezingMindsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, DownloadDocumentsPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, DownloadDocumentsPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, DownloadDocumentsPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, DownloadDocumentsPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, DownloadDocumentsPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, DownloadDocumentsPage.L.breezingMinds), count, timeoutMs);
  }

  async scrollBreezingMindsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, DownloadDocumentsPage.L.breezingMinds));
  }

}

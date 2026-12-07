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

export class TimesheetsPage {
  private static readonly L = {
    employeeSelfService: { strategy: 'role' as const, value: 'Employee Self Service', role: 'link', actionKind: 'link' as const },
    jagadeeshMLink: { strategy: 'text' as const, value: 'Jagadeesh M', role: 'generic', actionKind: 'link' as const },
    cover: { strategy: 'altText' as const, value: 'cover', role: 'img', actionKind: 'generic' as const },
    dashboard: { strategy: 'role' as const, value: 'Dashboard', role: 'link', actionKind: 'link' as const },
    myWorkspace: { strategy: 'title' as const, value: 'My Workspace', role: 'generic', actionKind: 'link' as const },
    announcement: { strategy: 'role' as const, value: 'Announcement', role: 'link', actionKind: 'link' as const },
    applyLeave: { strategy: 'role' as const, value: 'Apply Leave', role: 'link', actionKind: 'link' as const },
    attendanceTime: { strategy: 'title' as const, value: 'Attendance & Time', role: 'generic', scope: 'ul.active > li', scopeText: 'Attendance & Time', actionKind: 'link' as const },
    attendance: { strategy: 'role' as const, value: 'Attendance', role: 'link', actionKind: 'link' as const },
    timesheetsAttendanceTime: { strategy: 'role' as const, value: 'Timesheets', role: 'link', scope: 'ul.active > li', scopeText: 'Attendance & Time', actionKind: 'link' as const },
    timesheetUnlockRequests: { strategy: 'role' as const, value: 'Timesheet Unlock Requests', role: 'link', actionKind: 'link' as const },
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
    attendanceTimeOption: { strategy: 'role' as const, value: 'Attendance & Time', role: 'option', actionKind: 'generic' as const },
    timesheets: { strategy: 'role' as const, value: 'Timesheets', role: 'option', actionKind: 'generic' as const },
    fillTimesheet: { strategy: 'role' as const, value: 'Fill Timesheet', role: 'link', actionKind: 'link' as const },
    export: { strategy: 'role' as const, value: 'Export', role: 'button', actionKind: 'button' as const },
    close: { strategy: 'role' as const, value: '×', role: 'button', actionKind: 'button' as const },
    closeButton: { strategy: 'role' as const, value: '×', role: 'button', actionKind: 'button' as const },
    searchFilter: { strategy: 'role' as const, value: 'Search & Filter', role: 'heading', level: 2, actionKind: 'text' as const },
    projectId: { strategy: 'css' as const, value: '#projectId[name="projectId"]', role: 'combobox', actionKind: 'combobox' as const },
    selectProject: { strategy: 'role' as const, value: 'Select Project', role: 'combobox', actionKind: 'generic' as const },
    selectProjectSelectProject: { strategy: 'css' as const, value: '#select2-projectId-container', role: 'textbox', actionKind: 'generic' as const },
    fromDate: { strategy: 'css' as const, value: '#from_date[name="from_date"]', role: 'textbox', actionKind: 'textbox' as const },
    toDate: { strategy: 'css' as const, value: '#to_date[name="to_date"]', role: 'textbox', actionKind: 'textbox' as const },
    status: { strategy: 'css' as const, value: '#status[name="status"]', role: 'combobox', actionKind: 'combobox' as const },
    selectStatus: { strategy: 'role' as const, value: 'Select Status', role: 'combobox', actionKind: 'generic' as const },
    selectStatusSelectStatus: { strategy: 'css' as const, value: '#select2-status-container', role: 'textbox', actionKind: 'generic' as const },
    search: { strategy: 'css' as const, value: '#search-button', role: 'button', actionKind: 'button' as const },
    reset: { strategy: 'css' as const, value: '#reset-button', role: 'button', actionKind: 'button' as const },
    previous: { strategy: 'role' as const, value: '« Previous', role: 'option', actionKind: 'generic' as const },
    option: { strategy: 'role' as const, value: '...', role: 'option', actionKind: 'generic' as const },
    next: { strategy: 'role' as const, value: 'Next »', role: 'button', actionKind: 'button' as const },
    breezingMinds: { strategy: 'role' as const, value: 'ESS', role: 'link', actionKind: 'link' as const },
  } as const;

  readonly table1: WebTable; // columns: ["Project", "Date", "Category", "Task Detail", "Total Hour", "Status", "Action"]

  constructor(private readonly page: Page) {
    this.table1 = webTable(this.page, '#content table');
  }

  async clickEmployeeSelfService(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.employeeSelfService));
  }

  async expectEmployeeSelfServiceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.employeeSelfService), timeoutMs, soft);
  }

  async clickJagadeeshMLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.jagadeeshMLink));
  }

  async expectJagadeeshMLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.jagadeeshMLink), timeoutMs, soft);
  }

  async clickCover(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.cover));
  }

  async expectCoverVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.cover), timeoutMs, soft);
  }

  async clickDashboard(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.dashboard));
  }

  async expectDashboardVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.dashboard), timeoutMs, soft);
  }

  async clickMyWorkspace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.myWorkspace));
  }

  async expectMyWorkspaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.myWorkspace), timeoutMs, soft);
  }

  async clickAnnouncement(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.announcement));
  }

  async expectAnnouncementVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.announcement), timeoutMs, soft);
  }

  async clickApplyLeave(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.applyLeave));
  }

  async expectApplyLeaveVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.applyLeave), timeoutMs, soft);
  }

  async clickAttendanceTime(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.attendanceTime));
  }

  async expectAttendanceTimeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.attendanceTime), timeoutMs, soft);
  }

  async clickAttendance(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.attendance));
  }

  async expectAttendanceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.attendance), timeoutMs, soft);
  }

  async clickTimesheetsAttendanceTime(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.timesheetsAttendanceTime));
  }

  async expectTimesheetsAttendanceTimeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.timesheetsAttendanceTime), timeoutMs, soft);
  }

  async clickTimesheetUnlockRequests(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.timesheetUnlockRequests));
  }

  async expectTimesheetUnlockRequestsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.timesheetUnlockRequests), timeoutMs, soft);
  }

  async clickCompensationFinance(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.compensationFinance));
  }

  async expectCompensationFinanceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.compensationFinance), timeoutMs, soft);
  }

  async clickPerformanceReviews(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.performanceReviews));
  }

  async expectPerformanceReviewsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.performanceReviews), timeoutMs, soft);
  }

  async clickResignation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.resignation));
  }

  async expectResignationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.resignation), timeoutMs, soft);
  }

  async clickTeamWorkspace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.teamWorkspace));
  }

  async expectTeamWorkspaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.teamWorkspace), timeoutMs, soft);
  }

  async clickWorkPlace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.workPlace));
  }

  async expectWorkPlaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.workPlace), timeoutMs, soft);
  }

  async clickLogout(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.logout));
  }

  async expectLogoutVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.logout), timeoutMs, soft);
  }

  async clickHideNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.hideNavigation));
  }

  async expectHideNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.hideNavigation), timeoutMs, soft);
  }

  async clickMinifyNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.minifyNavigation));
  }

  async expectMinifyNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.minifyNavigation), timeoutMs, soft);
  }

  async clickLockNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.lockNavigation));
  }

  async expectLockNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.lockNavigation), timeoutMs, soft);
  }

  async clickYouGot0Unread(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.youGot0Unread));
  }

  async expectYouGot0UnreadVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.youGot0Unread), timeoutMs, soft);
  }

  async clickMyApps(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.myApps));
  }

  async expectMyAppsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.myApps), timeoutMs, soft);
  }

  async clickMyProfile(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.myProfile));
  }

  async expectMyProfileVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.myProfile), timeoutMs, soft);
  }

  async clickHome(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.home));
  }

  async expectHomeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.home), timeoutMs, soft);
  }

  async clickMyWorkspaceOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.myWorkspaceOption));
  }

  async expectMyWorkspaceOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.myWorkspaceOption), timeoutMs, soft);
  }

  async clickAttendanceTimeOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.attendanceTimeOption));
  }

  async expectAttendanceTimeOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.attendanceTimeOption), timeoutMs, soft);
  }

  async clickTimesheets(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.timesheets));
  }

  async expectTimesheetsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.timesheets), timeoutMs, soft);
  }

  async clickFillTimesheet(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.fillTimesheet));
  }

  async expectFillTimesheetVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.fillTimesheet), timeoutMs, soft);
  }

  async clickExport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.export));
  }

  async doubleClickExport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.export));
  }

  async expectExportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.export), timeoutMs, soft);
  }

  async clickClose(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.close));
  }

  async doubleClickClose(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.close));
  }

  async expectCloseVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.close), timeoutMs, soft);
  }

  async clickCloseButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.closeButton));
  }

  async doubleClickCloseButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.closeButton));
  }

  async expectCloseButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.closeButton), timeoutMs, soft);
  }

  async getInnerTextSearchFilter(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, TimesheetsPage.L.searchFilter));
  }

  async expectSearchFilterVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.searchFilter), timeoutMs, soft);
  }

  async selectProjectId(value: string): Promise<void> {
    await selectOptionWhenVisible(webLocator(this.page, TimesheetsPage.L.projectId), value);
  }

  async expectProjectIdVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.projectId), timeoutMs, soft);
  }

  async clickSelectProject(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.selectProject));
  }

  async expectSelectProjectVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.selectProject), timeoutMs, soft);
  }

  async clickSelectProjectSelectProject(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.selectProjectSelectProject));
  }

  async expectSelectProjectSelectProjectVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.selectProjectSelectProject), timeoutMs, soft);
  }

  async fillFromDate(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, TimesheetsPage.L.fromDate), value);
  }

  async clearFromDate(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, TimesheetsPage.L.fromDate));
  }

  async getFromDateValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, TimesheetsPage.L.fromDate));
  }

  async expectFromDateVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.fromDate), timeoutMs, soft);
  }

  async fillToDate(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, TimesheetsPage.L.toDate), value);
  }

  async clearToDate(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, TimesheetsPage.L.toDate));
  }

  async getToDateValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, TimesheetsPage.L.toDate));
  }

  async expectToDateVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.toDate), timeoutMs, soft);
  }

  async selectStatus(value: string): Promise<void> {
    await selectOptionWhenVisible(webLocator(this.page, TimesheetsPage.L.status), value);
  }

  async expectStatusVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.status), timeoutMs, soft);
  }

  async clickSelectStatus(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.selectStatus));
  }

  async expectSelectStatusVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.selectStatus), timeoutMs, soft);
  }

  async clickSelectStatusSelectStatus(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.selectStatusSelectStatus));
  }

  async expectSelectStatusSelectStatusVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.selectStatusSelectStatus), timeoutMs, soft);
  }

  async clickSearch(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.search));
  }

  async doubleClickSearch(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.search));
  }

  async expectSearchVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.search), timeoutMs, soft);
  }

  async clickReset(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.reset));
  }

  async doubleClickReset(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.reset));
  }

  async expectResetVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.reset), timeoutMs, soft);
  }

  async clickPrevious(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.previous));
  }

  async expectPreviousVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.previous), timeoutMs, soft);
  }

  async clickOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.option));
  }

  async expectOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.option), timeoutMs, soft);
  }

  async clickNext(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.next));
  }

  async doubleClickNext(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.next));
  }

  async expectNextVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.next), timeoutMs, soft);
  }

  async clickBreezingMinds(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.breezingMinds));
  }

  async expectBreezingMindsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetsPage.L.breezingMinds), timeoutMs, soft);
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
    await expectPageTitle(this.page, 'Timesheet - BreezingMinds ESS', timeoutMs);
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
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.employeeSelfService));
  }

  async longPressEmployeeSelfService(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.employeeSelfService));
  }

  async expectEmployeeSelfServiceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.employeeSelfService), expected, timeoutMs);
  }

  async expectEmployeeSelfServiceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.employeeSelfService), substring, timeoutMs);
  }

  async expectEmployeeSelfServiceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.employeeSelfService), value, timeoutMs);
  }

  async expectEmployeeSelfServiceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.employeeSelfService), count, timeoutMs);
  }

  async scrollEmployeeSelfServiceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.employeeSelfService));
  }

  async doubleClickJagadeeshMLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.jagadeeshMLink));
  }

  async longPressJagadeeshMLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.jagadeeshMLink));
  }

  async expectJagadeeshMLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.jagadeeshMLink), expected, timeoutMs);
  }

  async expectJagadeeshMLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.jagadeeshMLink), substring, timeoutMs);
  }

  async expectJagadeeshMLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.jagadeeshMLink), value, timeoutMs);
  }

  async expectJagadeeshMLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.jagadeeshMLink), count, timeoutMs);
  }

  async scrollJagadeeshMLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.jagadeeshMLink));
  }

  async doubleClickCover(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.cover));
  }

  async longPressCover(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.cover));
  }

  async expectCoverHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.cover), timeoutMs);
  }

  async expectCoverText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.cover), expected, timeoutMs);
  }

  async expectCoverContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.cover), substring, timeoutMs);
  }

  async expectCoverValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.cover), value, timeoutMs);
  }

  async expectCoverEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.cover), timeoutMs);
  }

  async expectCoverDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.cover), timeoutMs);
  }

  async expectCoverChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.cover), timeoutMs);
  }

  async expectCoverUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.cover), timeoutMs);
  }

  async expectCoverFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.cover), timeoutMs);
  }

  async expectCoverCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.cover), count, timeoutMs);
  }

  async scrollCoverIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.cover));
  }

  async doubleClickDashboard(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.dashboard));
  }

  async longPressDashboard(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.dashboard));
  }

  async expectDashboardHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.dashboard), timeoutMs);
  }

  async expectDashboardText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.dashboard), expected, timeoutMs);
  }

  async expectDashboardContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.dashboard), substring, timeoutMs);
  }

  async expectDashboardValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.dashboard), value, timeoutMs);
  }

  async expectDashboardEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.dashboard), timeoutMs);
  }

  async expectDashboardDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.dashboard), timeoutMs);
  }

  async expectDashboardChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.dashboard), timeoutMs);
  }

  async expectDashboardUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.dashboard), timeoutMs);
  }

  async expectDashboardFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.dashboard), timeoutMs);
  }

  async expectDashboardCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.dashboard), count, timeoutMs);
  }

  async scrollDashboardIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.dashboard));
  }

  async doubleClickMyWorkspace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.myWorkspace));
  }

  async longPressMyWorkspace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.myWorkspace));
  }

  async expectMyWorkspaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.myWorkspace), expected, timeoutMs);
  }

  async expectMyWorkspaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.myWorkspace), substring, timeoutMs);
  }

  async expectMyWorkspaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.myWorkspace), value, timeoutMs);
  }

  async expectMyWorkspaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.myWorkspace), count, timeoutMs);
  }

  async scrollMyWorkspaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.myWorkspace));
  }

  async doubleClickAnnouncement(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.announcement));
  }

  async longPressAnnouncement(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.announcement));
  }

  async expectAnnouncementHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.announcement), expected, timeoutMs);
  }

  async expectAnnouncementContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.announcement), substring, timeoutMs);
  }

  async expectAnnouncementValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.announcement), value, timeoutMs);
  }

  async expectAnnouncementEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.announcement), count, timeoutMs);
  }

  async scrollAnnouncementIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.announcement));
  }

  async doubleClickApplyLeave(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.applyLeave));
  }

  async longPressApplyLeave(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.applyLeave));
  }

  async expectApplyLeaveHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.applyLeave), expected, timeoutMs);
  }

  async expectApplyLeaveContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.applyLeave), substring, timeoutMs);
  }

  async expectApplyLeaveValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.applyLeave), value, timeoutMs);
  }

  async expectApplyLeaveEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.applyLeave), count, timeoutMs);
  }

  async scrollApplyLeaveIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.applyLeave));
  }

  async doubleClickAttendanceTime(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.attendanceTime));
  }

  async longPressAttendanceTime(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.attendanceTime));
  }

  async expectAttendanceTimeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.attendanceTime), expected, timeoutMs);
  }

  async expectAttendanceTimeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.attendanceTime), substring, timeoutMs);
  }

  async expectAttendanceTimeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.attendanceTime), value, timeoutMs);
  }

  async expectAttendanceTimeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.attendanceTime), count, timeoutMs);
  }

  async scrollAttendanceTimeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.attendanceTime));
  }

  async doubleClickAttendance(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.attendance));
  }

  async longPressAttendance(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.attendance));
  }

  async expectAttendanceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.attendance), timeoutMs);
  }

  async expectAttendanceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.attendance), expected, timeoutMs);
  }

  async expectAttendanceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.attendance), substring, timeoutMs);
  }

  async expectAttendanceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.attendance), value, timeoutMs);
  }

  async expectAttendanceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.attendance), timeoutMs);
  }

  async expectAttendanceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.attendance), timeoutMs);
  }

  async expectAttendanceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.attendance), timeoutMs);
  }

  async expectAttendanceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.attendance), timeoutMs);
  }

  async expectAttendanceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.attendance), timeoutMs);
  }

  async expectAttendanceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.attendance), count, timeoutMs);
  }

  async scrollAttendanceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.attendance));
  }

  async doubleClickTimesheetsAttendanceTime(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.timesheetsAttendanceTime));
  }

  async longPressTimesheetsAttendanceTime(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.timesheetsAttendanceTime));
  }

  async expectTimesheetsAttendanceTimeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.timesheetsAttendanceTime), timeoutMs);
  }

  async expectTimesheetsAttendanceTimeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.timesheetsAttendanceTime), expected, timeoutMs);
  }

  async expectTimesheetsAttendanceTimeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.timesheetsAttendanceTime), substring, timeoutMs);
  }

  async expectTimesheetsAttendanceTimeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.timesheetsAttendanceTime), value, timeoutMs);
  }

  async expectTimesheetsAttendanceTimeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.timesheetsAttendanceTime), timeoutMs);
  }

  async expectTimesheetsAttendanceTimeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.timesheetsAttendanceTime), timeoutMs);
  }

  async expectTimesheetsAttendanceTimeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.timesheetsAttendanceTime), timeoutMs);
  }

  async expectTimesheetsAttendanceTimeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.timesheetsAttendanceTime), timeoutMs);
  }

  async expectTimesheetsAttendanceTimeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.timesheetsAttendanceTime), timeoutMs);
  }

  async expectTimesheetsAttendanceTimeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.timesheetsAttendanceTime), count, timeoutMs);
  }

  async scrollTimesheetsAttendanceTimeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.timesheetsAttendanceTime));
  }

  async doubleClickTimesheetUnlockRequests(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.timesheetUnlockRequests));
  }

  async longPressTimesheetUnlockRequests(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.timesheetUnlockRequests));
  }

  async expectTimesheetUnlockRequestsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.timesheetUnlockRequests), timeoutMs);
  }

  async expectTimesheetUnlockRequestsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.timesheetUnlockRequests), expected, timeoutMs);
  }

  async expectTimesheetUnlockRequestsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.timesheetUnlockRequests), substring, timeoutMs);
  }

  async expectTimesheetUnlockRequestsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.timesheetUnlockRequests), value, timeoutMs);
  }

  async expectTimesheetUnlockRequestsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.timesheetUnlockRequests), timeoutMs);
  }

  async expectTimesheetUnlockRequestsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.timesheetUnlockRequests), timeoutMs);
  }

  async expectTimesheetUnlockRequestsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.timesheetUnlockRequests), timeoutMs);
  }

  async expectTimesheetUnlockRequestsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.timesheetUnlockRequests), timeoutMs);
  }

  async expectTimesheetUnlockRequestsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.timesheetUnlockRequests), timeoutMs);
  }

  async expectTimesheetUnlockRequestsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.timesheetUnlockRequests), count, timeoutMs);
  }

  async scrollTimesheetUnlockRequestsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.timesheetUnlockRequests));
  }

  async doubleClickCompensationFinance(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.compensationFinance));
  }

  async longPressCompensationFinance(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.compensationFinance));
  }

  async expectCompensationFinanceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.compensationFinance), expected, timeoutMs);
  }

  async expectCompensationFinanceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.compensationFinance), substring, timeoutMs);
  }

  async expectCompensationFinanceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.compensationFinance), value, timeoutMs);
  }

  async expectCompensationFinanceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.compensationFinance), count, timeoutMs);
  }

  async scrollCompensationFinanceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.compensationFinance));
  }

  async doubleClickPerformanceReviews(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.performanceReviews));
  }

  async longPressPerformanceReviews(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.performanceReviews));
  }

  async expectPerformanceReviewsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.performanceReviews), expected, timeoutMs);
  }

  async expectPerformanceReviewsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.performanceReviews), substring, timeoutMs);
  }

  async expectPerformanceReviewsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.performanceReviews), value, timeoutMs);
  }

  async expectPerformanceReviewsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.performanceReviews), count, timeoutMs);
  }

  async scrollPerformanceReviewsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.performanceReviews));
  }

  async doubleClickResignation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.resignation));
  }

  async longPressResignation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.resignation));
  }

  async expectResignationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.resignation), timeoutMs);
  }

  async expectResignationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.resignation), expected, timeoutMs);
  }

  async expectResignationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.resignation), substring, timeoutMs);
  }

  async expectResignationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.resignation), value, timeoutMs);
  }

  async expectResignationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.resignation), timeoutMs);
  }

  async expectResignationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.resignation), timeoutMs);
  }

  async expectResignationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.resignation), timeoutMs);
  }

  async expectResignationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.resignation), timeoutMs);
  }

  async expectResignationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.resignation), timeoutMs);
  }

  async expectResignationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.resignation), count, timeoutMs);
  }

  async scrollResignationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.resignation));
  }

  async doubleClickTeamWorkspace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.teamWorkspace));
  }

  async longPressTeamWorkspace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.teamWorkspace));
  }

  async expectTeamWorkspaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.teamWorkspace), expected, timeoutMs);
  }

  async expectTeamWorkspaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.teamWorkspace), substring, timeoutMs);
  }

  async expectTeamWorkspaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.teamWorkspace), value, timeoutMs);
  }

  async expectTeamWorkspaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.teamWorkspace), count, timeoutMs);
  }

  async scrollTeamWorkspaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.teamWorkspace));
  }

  async doubleClickWorkPlace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.workPlace));
  }

  async longPressWorkPlace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.workPlace));
  }

  async expectWorkPlaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.workPlace), expected, timeoutMs);
  }

  async expectWorkPlaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.workPlace), substring, timeoutMs);
  }

  async expectWorkPlaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.workPlace), value, timeoutMs);
  }

  async expectWorkPlaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.workPlace), count, timeoutMs);
  }

  async scrollWorkPlaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.workPlace));
  }

  async doubleClickLogout(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.logout));
  }

  async longPressLogout(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.logout));
  }

  async expectLogoutHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.logout), timeoutMs);
  }

  async expectLogoutText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.logout), expected, timeoutMs);
  }

  async expectLogoutContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.logout), substring, timeoutMs);
  }

  async expectLogoutValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.logout), value, timeoutMs);
  }

  async expectLogoutEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.logout), timeoutMs);
  }

  async expectLogoutDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.logout), timeoutMs);
  }

  async expectLogoutChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.logout), timeoutMs);
  }

  async expectLogoutUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.logout), timeoutMs);
  }

  async expectLogoutFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.logout), timeoutMs);
  }

  async expectLogoutCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.logout), count, timeoutMs);
  }

  async scrollLogoutIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.logout));
  }

  async doubleClickHideNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.hideNavigation));
  }

  async longPressHideNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.hideNavigation));
  }

  async expectHideNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.hideNavigation), expected, timeoutMs);
  }

  async expectHideNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.hideNavigation), substring, timeoutMs);
  }

  async expectHideNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.hideNavigation), value, timeoutMs);
  }

  async expectHideNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.hideNavigation), count, timeoutMs);
  }

  async scrollHideNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.hideNavigation));
  }

  async doubleClickMinifyNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.minifyNavigation));
  }

  async longPressMinifyNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.minifyNavigation));
  }

  async expectMinifyNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.minifyNavigation), expected, timeoutMs);
  }

  async expectMinifyNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.minifyNavigation), substring, timeoutMs);
  }

  async expectMinifyNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.minifyNavigation), value, timeoutMs);
  }

  async expectMinifyNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.minifyNavigation), count, timeoutMs);
  }

  async scrollMinifyNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.minifyNavigation));
  }

  async doubleClickLockNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.lockNavigation));
  }

  async longPressLockNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.lockNavigation));
  }

  async expectLockNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.lockNavigation), expected, timeoutMs);
  }

  async expectLockNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.lockNavigation), substring, timeoutMs);
  }

  async expectLockNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.lockNavigation), value, timeoutMs);
  }

  async expectLockNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.lockNavigation), count, timeoutMs);
  }

  async scrollLockNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.lockNavigation));
  }

  async doubleClickYouGot0Unread(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.youGot0Unread));
  }

  async longPressYouGot0Unread(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.youGot0Unread));
  }

  async expectYouGot0UnreadHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.youGot0Unread), expected, timeoutMs);
  }

  async expectYouGot0UnreadContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.youGot0Unread), substring, timeoutMs);
  }

  async expectYouGot0UnreadValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.youGot0Unread), value, timeoutMs);
  }

  async expectYouGot0UnreadEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.youGot0Unread), count, timeoutMs);
  }

  async scrollYouGot0UnreadIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.youGot0Unread));
  }

  async doubleClickMyApps(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.myApps));
  }

  async longPressMyApps(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.myApps));
  }

  async expectMyAppsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.myApps), timeoutMs);
  }

  async expectMyAppsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.myApps), expected, timeoutMs);
  }

  async expectMyAppsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.myApps), substring, timeoutMs);
  }

  async expectMyAppsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.myApps), value, timeoutMs);
  }

  async expectMyAppsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.myApps), timeoutMs);
  }

  async expectMyAppsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.myApps), timeoutMs);
  }

  async expectMyAppsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.myApps), timeoutMs);
  }

  async expectMyAppsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.myApps), timeoutMs);
  }

  async expectMyAppsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.myApps), timeoutMs);
  }

  async expectMyAppsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.myApps), count, timeoutMs);
  }

  async scrollMyAppsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.myApps));
  }

  async doubleClickMyProfile(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.myProfile));
  }

  async longPressMyProfile(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.myProfile));
  }

  async expectMyProfileHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.myProfile), expected, timeoutMs);
  }

  async expectMyProfileContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.myProfile), substring, timeoutMs);
  }

  async expectMyProfileValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.myProfile), value, timeoutMs);
  }

  async expectMyProfileEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.myProfile), count, timeoutMs);
  }

  async scrollMyProfileIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.myProfile));
  }

  async doubleClickHome(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.home));
  }

  async longPressHome(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.home));
  }

  async expectHomeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.home), timeoutMs);
  }

  async expectHomeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.home), expected, timeoutMs);
  }

  async expectHomeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.home), substring, timeoutMs);
  }

  async expectHomeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.home), value, timeoutMs);
  }

  async expectHomeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.home), timeoutMs);
  }

  async expectHomeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.home), timeoutMs);
  }

  async expectHomeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.home), timeoutMs);
  }

  async expectHomeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.home), timeoutMs);
  }

  async expectHomeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.home), timeoutMs);
  }

  async expectHomeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.home), count, timeoutMs);
  }

  async scrollHomeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.home));
  }

  async doubleClickMyWorkspaceOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.myWorkspaceOption));
  }

  async longPressMyWorkspaceOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.myWorkspaceOption));
  }

  async expectMyWorkspaceOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.myWorkspaceOption), expected, timeoutMs);
  }

  async expectMyWorkspaceOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.myWorkspaceOption), substring, timeoutMs);
  }

  async expectMyWorkspaceOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.myWorkspaceOption), value, timeoutMs);
  }

  async expectMyWorkspaceOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.myWorkspaceOption), count, timeoutMs);
  }

  async scrollMyWorkspaceOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.myWorkspaceOption));
  }

  async doubleClickAttendanceTimeOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.attendanceTimeOption));
  }

  async longPressAttendanceTimeOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.attendanceTimeOption));
  }

  async expectAttendanceTimeOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.attendanceTimeOption), timeoutMs);
  }

  async expectAttendanceTimeOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.attendanceTimeOption), expected, timeoutMs);
  }

  async expectAttendanceTimeOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.attendanceTimeOption), substring, timeoutMs);
  }

  async expectAttendanceTimeOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.attendanceTimeOption), value, timeoutMs);
  }

  async expectAttendanceTimeOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.attendanceTimeOption), timeoutMs);
  }

  async expectAttendanceTimeOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.attendanceTimeOption), timeoutMs);
  }

  async expectAttendanceTimeOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.attendanceTimeOption), timeoutMs);
  }

  async expectAttendanceTimeOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.attendanceTimeOption), timeoutMs);
  }

  async expectAttendanceTimeOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.attendanceTimeOption), timeoutMs);
  }

  async expectAttendanceTimeOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.attendanceTimeOption), count, timeoutMs);
  }

  async scrollAttendanceTimeOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.attendanceTimeOption));
  }

  async doubleClickTimesheets(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.timesheets));
  }

  async longPressTimesheets(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.timesheets));
  }

  async expectTimesheetsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.timesheets), timeoutMs);
  }

  async expectTimesheetsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.timesheets), expected, timeoutMs);
  }

  async expectTimesheetsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.timesheets), substring, timeoutMs);
  }

  async expectTimesheetsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.timesheets), value, timeoutMs);
  }

  async expectTimesheetsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.timesheets), timeoutMs);
  }

  async expectTimesheetsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.timesheets), timeoutMs);
  }

  async expectTimesheetsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.timesheets), timeoutMs);
  }

  async expectTimesheetsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.timesheets), timeoutMs);
  }

  async expectTimesheetsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.timesheets), timeoutMs);
  }

  async expectTimesheetsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.timesheets), count, timeoutMs);
  }

  async scrollTimesheetsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.timesheets));
  }

  async doubleClickFillTimesheet(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.fillTimesheet));
  }

  async longPressFillTimesheet(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.fillTimesheet));
  }

  async expectFillTimesheetHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.fillTimesheet), timeoutMs);
  }

  async expectFillTimesheetText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.fillTimesheet), expected, timeoutMs);
  }

  async expectFillTimesheetContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.fillTimesheet), substring, timeoutMs);
  }

  async expectFillTimesheetValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.fillTimesheet), value, timeoutMs);
  }

  async expectFillTimesheetEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.fillTimesheet), timeoutMs);
  }

  async expectFillTimesheetDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.fillTimesheet), timeoutMs);
  }

  async expectFillTimesheetChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.fillTimesheet), timeoutMs);
  }

  async expectFillTimesheetUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.fillTimesheet), timeoutMs);
  }

  async expectFillTimesheetFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.fillTimesheet), timeoutMs);
  }

  async expectFillTimesheetCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.fillTimesheet), count, timeoutMs);
  }

  async scrollFillTimesheetIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.fillTimesheet));
  }

  async longPressExport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.export));
  }

  async expectExportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.export), timeoutMs);
  }

  async expectExportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.export), expected, timeoutMs);
  }

  async expectExportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.export), substring, timeoutMs);
  }

  async expectExportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.export), value, timeoutMs);
  }

  async expectExportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.export), timeoutMs);
  }

  async expectExportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.export), timeoutMs);
  }

  async expectExportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.export), timeoutMs);
  }

  async expectExportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.export), timeoutMs);
  }

  async expectExportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.export), timeoutMs);
  }

  async expectExportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.export), count, timeoutMs);
  }

  async scrollExportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.export));
  }

  async longPressClose(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.close));
  }

  async expectCloseHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.close), timeoutMs);
  }

  async expectCloseText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.close), expected, timeoutMs);
  }

  async expectCloseContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.close), substring, timeoutMs);
  }

  async expectCloseValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.close), value, timeoutMs);
  }

  async expectCloseEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.close), timeoutMs);
  }

  async expectCloseDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.close), timeoutMs);
  }

  async expectCloseChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.close), timeoutMs);
  }

  async expectCloseUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.close), timeoutMs);
  }

  async expectCloseFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.close), timeoutMs);
  }

  async expectCloseCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.close), count, timeoutMs);
  }

  async scrollCloseIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.close));
  }

  async longPressCloseButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.closeButton));
  }

  async expectCloseButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.closeButton), expected, timeoutMs);
  }

  async expectCloseButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.closeButton), substring, timeoutMs);
  }

  async expectCloseButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.closeButton), value, timeoutMs);
  }

  async expectCloseButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.closeButton), count, timeoutMs);
  }

  async scrollCloseButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.closeButton));
  }

  async clickSearchFilter(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetsPage.L.searchFilter));
  }

  async doubleClickSearchFilter(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.searchFilter));
  }

  async longPressSearchFilter(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.searchFilter));
  }

  async expectSearchFilterHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.searchFilter), expected, timeoutMs);
  }

  async expectSearchFilterContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.searchFilter), substring, timeoutMs);
  }

  async expectSearchFilterValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.searchFilter), value, timeoutMs);
  }

  async expectSearchFilterEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.searchFilter), count, timeoutMs);
  }

  async scrollSearchFilterIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.searchFilter));
  }

  async expectProjectIdHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.projectId), timeoutMs);
  }

  async expectProjectIdText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.projectId), expected, timeoutMs);
  }

  async expectProjectIdContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.projectId), substring, timeoutMs);
  }

  async expectProjectIdValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.projectId), value, timeoutMs);
  }

  async expectProjectIdEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.projectId), timeoutMs);
  }

  async expectProjectIdDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.projectId), timeoutMs);
  }

  async expectProjectIdChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.projectId), timeoutMs);
  }

  async expectProjectIdUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.projectId), timeoutMs);
  }

  async expectProjectIdFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.projectId), timeoutMs);
  }

  async expectProjectIdCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.projectId), count, timeoutMs);
  }

  async scrollProjectIdIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.projectId));
  }

  async doubleClickSelectProject(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.selectProject));
  }

  async longPressSelectProject(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.selectProject));
  }

  async expectSelectProjectHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.selectProject), timeoutMs);
  }

  async expectSelectProjectText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.selectProject), expected, timeoutMs);
  }

  async expectSelectProjectContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.selectProject), substring, timeoutMs);
  }

  async expectSelectProjectValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.selectProject), value, timeoutMs);
  }

  async expectSelectProjectEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.selectProject), timeoutMs);
  }

  async expectSelectProjectDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.selectProject), timeoutMs);
  }

  async expectSelectProjectChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.selectProject), timeoutMs);
  }

  async expectSelectProjectUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.selectProject), timeoutMs);
  }

  async expectSelectProjectFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.selectProject), timeoutMs);
  }

  async expectSelectProjectCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.selectProject), count, timeoutMs);
  }

  async scrollSelectProjectIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.selectProject));
  }

  async doubleClickSelectProjectSelectProject(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.selectProjectSelectProject));
  }

  async longPressSelectProjectSelectProject(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.selectProjectSelectProject));
  }

  async expectSelectProjectSelectProjectHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.selectProjectSelectProject), timeoutMs);
  }

  async expectSelectProjectSelectProjectText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.selectProjectSelectProject), expected, timeoutMs);
  }

  async expectSelectProjectSelectProjectContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.selectProjectSelectProject), substring, timeoutMs);
  }

  async expectSelectProjectSelectProjectValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.selectProjectSelectProject), value, timeoutMs);
  }

  async expectSelectProjectSelectProjectEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.selectProjectSelectProject), timeoutMs);
  }

  async expectSelectProjectSelectProjectDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.selectProjectSelectProject), timeoutMs);
  }

  async expectSelectProjectSelectProjectChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.selectProjectSelectProject), timeoutMs);
  }

  async expectSelectProjectSelectProjectUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.selectProjectSelectProject), timeoutMs);
  }

  async expectSelectProjectSelectProjectFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.selectProjectSelectProject), timeoutMs);
  }

  async expectSelectProjectSelectProjectCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.selectProjectSelectProject), count, timeoutMs);
  }

  async scrollSelectProjectSelectProjectIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.selectProjectSelectProject));
  }

  async typeTextFromDate(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, TimesheetsPage.L.fromDate), value);
  }

  async expectFromDateHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.fromDate), timeoutMs);
  }

  async expectFromDateText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.fromDate), expected, timeoutMs);
  }

  async expectFromDateContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.fromDate), substring, timeoutMs);
  }

  async expectFromDateValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.fromDate), value, timeoutMs);
  }

  async expectFromDateEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.fromDate), timeoutMs);
  }

  async expectFromDateDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.fromDate), timeoutMs);
  }

  async expectFromDateChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.fromDate), timeoutMs);
  }

  async expectFromDateUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.fromDate), timeoutMs);
  }

  async expectFromDateFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.fromDate), timeoutMs);
  }

  async expectFromDateCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.fromDate), count, timeoutMs);
  }

  async scrollFromDateIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.fromDate));
  }

  async typeTextToDate(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, TimesheetsPage.L.toDate), value);
  }

  async expectToDateHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.toDate), timeoutMs);
  }

  async expectToDateText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.toDate), expected, timeoutMs);
  }

  async expectToDateContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.toDate), substring, timeoutMs);
  }

  async expectToDateValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.toDate), value, timeoutMs);
  }

  async expectToDateEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.toDate), timeoutMs);
  }

  async expectToDateDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.toDate), timeoutMs);
  }

  async expectToDateChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.toDate), timeoutMs);
  }

  async expectToDateUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.toDate), timeoutMs);
  }

  async expectToDateFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.toDate), timeoutMs);
  }

  async expectToDateCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.toDate), count, timeoutMs);
  }

  async scrollToDateIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.toDate));
  }

  async expectStatusHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.status), timeoutMs);
  }

  async expectStatusText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.status), expected, timeoutMs);
  }

  async expectStatusContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.status), substring, timeoutMs);
  }

  async expectStatusValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.status), value, timeoutMs);
  }

  async expectStatusEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.status), timeoutMs);
  }

  async expectStatusDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.status), timeoutMs);
  }

  async expectStatusChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.status), timeoutMs);
  }

  async expectStatusUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.status), timeoutMs);
  }

  async expectStatusFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.status), timeoutMs);
  }

  async expectStatusCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.status), count, timeoutMs);
  }

  async scrollStatusIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.status));
  }

  async doubleClickSelectStatus(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.selectStatus));
  }

  async longPressSelectStatus(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.selectStatus));
  }

  async expectSelectStatusHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.selectStatus), timeoutMs);
  }

  async expectSelectStatusText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.selectStatus), expected, timeoutMs);
  }

  async expectSelectStatusContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.selectStatus), substring, timeoutMs);
  }

  async expectSelectStatusValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.selectStatus), value, timeoutMs);
  }

  async expectSelectStatusEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.selectStatus), timeoutMs);
  }

  async expectSelectStatusDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.selectStatus), timeoutMs);
  }

  async expectSelectStatusChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.selectStatus), timeoutMs);
  }

  async expectSelectStatusUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.selectStatus), timeoutMs);
  }

  async expectSelectStatusFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.selectStatus), timeoutMs);
  }

  async expectSelectStatusCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.selectStatus), count, timeoutMs);
  }

  async scrollSelectStatusIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.selectStatus));
  }

  async doubleClickSelectStatusSelectStatus(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.selectStatusSelectStatus));
  }

  async longPressSelectStatusSelectStatus(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.selectStatusSelectStatus));
  }

  async expectSelectStatusSelectStatusHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.selectStatusSelectStatus), timeoutMs);
  }

  async expectSelectStatusSelectStatusText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.selectStatusSelectStatus), expected, timeoutMs);
  }

  async expectSelectStatusSelectStatusContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.selectStatusSelectStatus), substring, timeoutMs);
  }

  async expectSelectStatusSelectStatusValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.selectStatusSelectStatus), value, timeoutMs);
  }

  async expectSelectStatusSelectStatusEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.selectStatusSelectStatus), timeoutMs);
  }

  async expectSelectStatusSelectStatusDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.selectStatusSelectStatus), timeoutMs);
  }

  async expectSelectStatusSelectStatusChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.selectStatusSelectStatus), timeoutMs);
  }

  async expectSelectStatusSelectStatusUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.selectStatusSelectStatus), timeoutMs);
  }

  async expectSelectStatusSelectStatusFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.selectStatusSelectStatus), timeoutMs);
  }

  async expectSelectStatusSelectStatusCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.selectStatusSelectStatus), count, timeoutMs);
  }

  async scrollSelectStatusSelectStatusIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.selectStatusSelectStatus));
  }

  async longPressSearch(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.search));
  }

  async expectSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.search), timeoutMs);
  }

  async expectSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.search), expected, timeoutMs);
  }

  async expectSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.search), substring, timeoutMs);
  }

  async expectSearchValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.search), value, timeoutMs);
  }

  async expectSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.search), timeoutMs);
  }

  async expectSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.search), timeoutMs);
  }

  async expectSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.search), timeoutMs);
  }

  async expectSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.search), timeoutMs);
  }

  async expectSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.search), timeoutMs);
  }

  async expectSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.search), count, timeoutMs);
  }

  async scrollSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.search));
  }

  async longPressReset(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.reset));
  }

  async expectResetHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.reset), timeoutMs);
  }

  async expectResetText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.reset), expected, timeoutMs);
  }

  async expectResetContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.reset), substring, timeoutMs);
  }

  async expectResetValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.reset), value, timeoutMs);
  }

  async expectResetEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.reset), timeoutMs);
  }

  async expectResetDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.reset), timeoutMs);
  }

  async expectResetChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.reset), timeoutMs);
  }

  async expectResetUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.reset), timeoutMs);
  }

  async expectResetFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.reset), timeoutMs);
  }

  async expectResetCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.reset), count, timeoutMs);
  }

  async scrollResetIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.reset));
  }

  async doubleClickPrevious(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.previous));
  }

  async longPressPrevious(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.previous));
  }

  async expectPreviousHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.previous), timeoutMs);
  }

  async expectPreviousText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.previous), expected, timeoutMs);
  }

  async expectPreviousContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.previous), substring, timeoutMs);
  }

  async expectPreviousValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.previous), value, timeoutMs);
  }

  async expectPreviousEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.previous), timeoutMs);
  }

  async expectPreviousDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.previous), timeoutMs);
  }

  async expectPreviousChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.previous), timeoutMs);
  }

  async expectPreviousUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.previous), timeoutMs);
  }

  async expectPreviousFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.previous), timeoutMs);
  }

  async expectPreviousCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.previous), count, timeoutMs);
  }

  async scrollPreviousIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.previous));
  }

  async doubleClickOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.option));
  }

  async longPressOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.option));
  }

  async expectOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.option), timeoutMs);
  }

  async expectOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.option), expected, timeoutMs);
  }

  async expectOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.option), substring, timeoutMs);
  }

  async expectOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.option), value, timeoutMs);
  }

  async expectOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.option), timeoutMs);
  }

  async expectOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.option), timeoutMs);
  }

  async expectOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.option), timeoutMs);
  }

  async expectOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.option), timeoutMs);
  }

  async expectOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.option), timeoutMs);
  }

  async expectOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.option), count, timeoutMs);
  }

  async scrollOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.option));
  }

  async longPressNext(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.next));
  }

  async expectNextHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.next), timeoutMs);
  }

  async expectNextText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.next), expected, timeoutMs);
  }

  async expectNextContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.next), substring, timeoutMs);
  }

  async expectNextValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.next), value, timeoutMs);
  }

  async expectNextEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.next), timeoutMs);
  }

  async expectNextDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.next), timeoutMs);
  }

  async expectNextChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.next), timeoutMs);
  }

  async expectNextUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.next), timeoutMs);
  }

  async expectNextFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.next), timeoutMs);
  }

  async expectNextCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.next), count, timeoutMs);
  }

  async scrollNextIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.next));
  }

  async doubleClickBreezingMinds(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetsPage.L.breezingMinds));
  }

  async longPressBreezingMinds(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetsPage.L.breezingMinds));
  }

  async expectBreezingMindsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetsPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetsPage.L.breezingMinds), expected, timeoutMs);
  }

  async expectBreezingMindsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetsPage.L.breezingMinds), substring, timeoutMs);
  }

  async expectBreezingMindsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetsPage.L.breezingMinds), value, timeoutMs);
  }

  async expectBreezingMindsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetsPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetsPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetsPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetsPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetsPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetsPage.L.breezingMinds), count, timeoutMs);
  }

  async scrollBreezingMindsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetsPage.L.breezingMinds));
  }

}

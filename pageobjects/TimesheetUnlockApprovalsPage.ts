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

export class TimesheetUnlockApprovalsPage {
  private static readonly L = {
    employeeSelfService: { strategy: 'role' as const, value: 'Employee Self Service', role: 'link', actionKind: 'link' as const },
    jagadeeshMLink: { strategy: 'text' as const, value: 'Jagadeesh M', role: 'generic', actionKind: 'link' as const },
    cover: { strategy: 'altText' as const, value: 'cover', role: 'img', actionKind: 'generic' as const },
    dashboard: { strategy: 'role' as const, value: 'Dashboard', role: 'link', actionKind: 'link' as const },
    myWorkspace: { strategy: 'title' as const, value: 'My Workspace', role: 'generic', actionKind: 'link' as const },
    teamWorkspace: { strategy: 'title' as const, value: 'Team Workspace', role: 'generic', actionKind: 'link' as const },
    attendanceTime: { strategy: 'title' as const, value: 'Attendance & Time', role: 'generic', actionKind: 'link' as const },
    leaveApprovals: { strategy: 'role' as const, value: 'Leave Approvals', role: 'link', actionKind: 'link' as const },
    teamAttendance: { strategy: 'role' as const, value: 'Team Attendance', role: 'link', actionKind: 'link' as const },
    timesheetUnlockApprovals: { strategy: 'role' as const, value: 'Timesheet Unlock Approvals', role: 'link', actionKind: 'link' as const },
    finance: { strategy: 'title' as const, value: 'Finance', role: 'generic', actionKind: 'link' as const },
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
    attendanceTimeOption: { strategy: 'role' as const, value: 'Attendance & Time', role: 'option', actionKind: 'generic' as const },
    timesheetUnlockApprovalsOption: { strategy: 'role' as const, value: 'Timesheet Unlock Approvals', role: 'option', actionKind: 'generic' as const },
    bulkUnlock: { strategy: 'css' as const, value: '#timesheet_unlock', role: 'button', actionKind: 'button' as const },
    reject: { strategy: 'css' as const, value: '#timesheet_lock', role: 'button', actionKind: 'button' as const },
    close: { strategy: 'role' as const, value: '×', role: 'button', actionKind: 'button' as const },
    closeButton: { strategy: 'role' as const, value: '×', role: 'button', actionKind: 'button' as const },
    searchFilter: { strategy: 'role' as const, value: 'Search & Filter', role: 'heading', level: 2, actionKind: 'text' as const },
    projectId: { strategy: 'css' as const, value: '#projectId[name="projectId"]', role: 'combobox', actionKind: 'combobox' as const },
    select2SearchField: { strategy: 'placeholder' as const, value: 'Select Project', role: 'searchbox', actionKind: 'textbox' as const },
    employeeId: { strategy: 'css' as const, value: '#employeeId[name="employeeId[]"]', role: 'combobox', actionKind: 'combobox' as const },
    select2SearchFieldInput: { strategy: 'placeholder' as const, value: 'Select Employee', role: 'searchbox', actionKind: 'textbox' as const },
    month: { strategy: 'css' as const, value: '#from_date[name="month"]', role: 'textbox', actionKind: 'textbox' as const },
    monthInput: { strategy: 'css' as const, value: '#to_date[name="month"]', role: 'textbox', actionKind: 'textbox' as const },
    status: { strategy: 'css' as const, value: '#status[name="status"]', role: 'combobox', actionKind: 'combobox' as const },
    select2SearchFieldInput2: { strategy: 'placeholder' as const, value: 'Select Status', role: 'searchbox', actionKind: 'textbox' as const },
    search: { strategy: 'css' as const, value: '#search-button', role: 'button', actionKind: 'button' as const },
    reset: { strategy: 'css' as const, value: '#reset-button', role: 'button', actionKind: 'button' as const },
    previous: { strategy: 'role' as const, value: '« Previous', role: 'option', actionKind: 'generic' as const },
    next: { strategy: 'role' as const, value: 'Next »', role: 'button', actionKind: 'button' as const },
    breezingMinds: { strategy: 'role' as const, value: 'ESS', role: 'link', actionKind: 'link' as const },
  } as const;

  readonly table1: WebTable; // columns: ["on", "Project Name", "Employee Name", "Reason", "Start Date", "End Date", "Total No. of Days", "Approver", "Requested Date", "Status", "Comment", "Action"]

  constructor(private readonly page: Page) {
    this.table1 = webTable(this.page, '#content table');
  }

  async clickEmployeeSelfService(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.employeeSelfService));
  }

  async expectEmployeeSelfServiceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.employeeSelfService), timeoutMs, soft);
  }

  async clickJagadeeshMLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.jagadeeshMLink));
  }

  async expectJagadeeshMLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.jagadeeshMLink), timeoutMs, soft);
  }

  async clickCover(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.cover));
  }

  async expectCoverVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.cover), timeoutMs, soft);
  }

  async clickDashboard(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.dashboard));
  }

  async expectDashboardVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.dashboard), timeoutMs, soft);
  }

  async clickMyWorkspace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myWorkspace));
  }

  async expectMyWorkspaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myWorkspace), timeoutMs, soft);
  }

  async clickTeamWorkspace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamWorkspace));
  }

  async expectTeamWorkspaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamWorkspace), timeoutMs, soft);
  }

  async clickAttendanceTime(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.attendanceTime));
  }

  async expectAttendanceTimeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.attendanceTime), timeoutMs, soft);
  }

  async clickLeaveApprovals(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.leaveApprovals));
  }

  async expectLeaveApprovalsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.leaveApprovals), timeoutMs, soft);
  }

  async clickTeamAttendance(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamAttendance));
  }

  async expectTeamAttendanceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamAttendance), timeoutMs, soft);
  }

  async clickTimesheetUnlockApprovals(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.timesheetUnlockApprovals));
  }

  async expectTimesheetUnlockApprovalsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.timesheetUnlockApprovals), timeoutMs, soft);
  }

  async clickFinance(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.finance));
  }

  async expectFinanceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.finance), timeoutMs, soft);
  }

  async clickPerformance(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.performance));
  }

  async expectPerformanceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.performance), timeoutMs, soft);
  }

  async clickTeamResignation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamResignation));
  }

  async expectTeamResignationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamResignation), timeoutMs, soft);
  }

  async clickWorkPlace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.workPlace));
  }

  async expectWorkPlaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.workPlace), timeoutMs, soft);
  }

  async clickLogout(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.logout));
  }

  async expectLogoutVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.logout), timeoutMs, soft);
  }

  async clickHideNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.hideNavigation));
  }

  async expectHideNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.hideNavigation), timeoutMs, soft);
  }

  async clickMinifyNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.minifyNavigation));
  }

  async expectMinifyNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.minifyNavigation), timeoutMs, soft);
  }

  async clickLockNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.lockNavigation));
  }

  async expectLockNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.lockNavigation), timeoutMs, soft);
  }

  async clickYouGot0Unread(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.youGot0Unread));
  }

  async expectYouGot0UnreadVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.youGot0Unread), timeoutMs, soft);
  }

  async clickMyApps(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myApps));
  }

  async expectMyAppsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myApps), timeoutMs, soft);
  }

  async clickMyProfile(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myProfile));
  }

  async expectMyProfileVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myProfile), timeoutMs, soft);
  }

  async clickHome(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.home));
  }

  async expectHomeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.home), timeoutMs, soft);
  }

  async clickTeamWorkspaceOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamWorkspaceOption));
  }

  async expectTeamWorkspaceOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamWorkspaceOption), timeoutMs, soft);
  }

  async clickAttendanceTimeOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.attendanceTimeOption));
  }

  async expectAttendanceTimeOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.attendanceTimeOption), timeoutMs, soft);
  }

  async clickTimesheetUnlockApprovalsOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.timesheetUnlockApprovalsOption));
  }

  async expectTimesheetUnlockApprovalsOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.timesheetUnlockApprovalsOption), timeoutMs, soft);
  }

  async clickBulkUnlock(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.bulkUnlock));
  }

  async doubleClickBulkUnlock(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.bulkUnlock));
  }

  async expectBulkUnlockVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.bulkUnlock), timeoutMs, soft);
  }

  async clickReject(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.reject));
  }

  async doubleClickReject(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.reject));
  }

  async expectRejectVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.reject), timeoutMs, soft);
  }

  async clickClose(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.close));
  }

  async doubleClickClose(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.close));
  }

  async expectCloseVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.close), timeoutMs, soft);
  }

  async clickCloseButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.closeButton));
  }

  async doubleClickCloseButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.closeButton));
  }

  async expectCloseButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.closeButton), timeoutMs, soft);
  }

  async getInnerTextSearchFilter(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.searchFilter));
  }

  async expectSearchFilterVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.searchFilter), timeoutMs, soft);
  }

  async selectProjectId(value: string): Promise<void> {
    await selectOptionWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.projectId), value);
  }

  async expectProjectIdVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.projectId), timeoutMs, soft);
  }

  async fillSelect2SearchField(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchField), value);
  }

  async clearSelect2SearchField(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchField));
  }

  async getSelect2SearchFieldValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchField));
  }

  async expectSelect2SearchFieldVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchField), timeoutMs, soft);
  }

  async selectEmployeeId(value: string): Promise<void> {
    await selectOptionWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.employeeId), value);
  }

  async expectEmployeeIdVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.employeeId), timeoutMs, soft);
  }

  async fillSelect2SearchFieldInput(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchFieldInput), value);
  }

  async clearSelect2SearchFieldInput(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchFieldInput));
  }

  async getSelect2SearchFieldInputValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchFieldInput));
  }

  async expectSelect2SearchFieldInputVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchFieldInput), timeoutMs, soft);
  }

  async fillMonth(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.month), value);
  }

  async clearMonth(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.month));
  }

  async getMonthValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.month));
  }

  async expectMonthVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.month), timeoutMs, soft);
  }

  async fillMonthInput(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.monthInput), value);
  }

  async clearMonthInput(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.monthInput));
  }

  async getMonthInputValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.monthInput));
  }

  async expectMonthInputVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.monthInput), timeoutMs, soft);
  }

  async selectStatus(value: string): Promise<void> {
    await selectOptionWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.status), value);
  }

  async expectStatusVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.status), timeoutMs, soft);
  }

  async fillSelect2SearchFieldInput2(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchFieldInput2), value);
  }

  async clearSelect2SearchFieldInput2(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchFieldInput2));
  }

  async getSelect2SearchFieldInput2Value(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchFieldInput2));
  }

  async expectSelect2SearchFieldInput2Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchFieldInput2), timeoutMs, soft);
  }

  async clickSearch(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.search));
  }

  async doubleClickSearch(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.search));
  }

  async expectSearchVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.search), timeoutMs, soft);
  }

  async clickReset(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.reset));
  }

  async doubleClickReset(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.reset));
  }

  async expectResetVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.reset), timeoutMs, soft);
  }

  async clickPrevious(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.previous));
  }

  async expectPreviousVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.previous), timeoutMs, soft);
  }

  async clickNext(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.next));
  }

  async doubleClickNext(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.next));
  }

  async expectNextVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.next), timeoutMs, soft);
  }

  async clickBreezingMinds(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.breezingMinds));
  }

  async expectBreezingMindsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.breezingMinds), timeoutMs, soft);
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
    await expectPageTitle(this.page, 'Timesheet Unlock Request - BreezingMinds ESS', timeoutMs);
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
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.employeeSelfService));
  }

  async longPressEmployeeSelfService(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.employeeSelfService));
  }

  async expectEmployeeSelfServiceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.employeeSelfService), expected, timeoutMs);
  }

  async expectEmployeeSelfServiceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.employeeSelfService), substring, timeoutMs);
  }

  async expectEmployeeSelfServiceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.employeeSelfService), value, timeoutMs);
  }

  async expectEmployeeSelfServiceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.employeeSelfService), count, timeoutMs);
  }

  async scrollEmployeeSelfServiceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.employeeSelfService));
  }

  async doubleClickJagadeeshMLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.jagadeeshMLink));
  }

  async longPressJagadeeshMLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.jagadeeshMLink));
  }

  async expectJagadeeshMLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.jagadeeshMLink), expected, timeoutMs);
  }

  async expectJagadeeshMLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.jagadeeshMLink), substring, timeoutMs);
  }

  async expectJagadeeshMLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.jagadeeshMLink), value, timeoutMs);
  }

  async expectJagadeeshMLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.jagadeeshMLink), count, timeoutMs);
  }

  async scrollJagadeeshMLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.jagadeeshMLink));
  }

  async doubleClickCover(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.cover));
  }

  async longPressCover(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.cover));
  }

  async expectCoverHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.cover), timeoutMs);
  }

  async expectCoverText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.cover), expected, timeoutMs);
  }

  async expectCoverContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.cover), substring, timeoutMs);
  }

  async expectCoverValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.cover), value, timeoutMs);
  }

  async expectCoverEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.cover), timeoutMs);
  }

  async expectCoverDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.cover), timeoutMs);
  }

  async expectCoverChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.cover), timeoutMs);
  }

  async expectCoverUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.cover), timeoutMs);
  }

  async expectCoverFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.cover), timeoutMs);
  }

  async expectCoverCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.cover), count, timeoutMs);
  }

  async scrollCoverIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.cover));
  }

  async doubleClickDashboard(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.dashboard));
  }

  async longPressDashboard(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.dashboard));
  }

  async expectDashboardHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.dashboard), timeoutMs);
  }

  async expectDashboardText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.dashboard), expected, timeoutMs);
  }

  async expectDashboardContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.dashboard), substring, timeoutMs);
  }

  async expectDashboardValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.dashboard), value, timeoutMs);
  }

  async expectDashboardEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.dashboard), timeoutMs);
  }

  async expectDashboardDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.dashboard), timeoutMs);
  }

  async expectDashboardChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.dashboard), timeoutMs);
  }

  async expectDashboardUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.dashboard), timeoutMs);
  }

  async expectDashboardFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.dashboard), timeoutMs);
  }

  async expectDashboardCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.dashboard), count, timeoutMs);
  }

  async scrollDashboardIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.dashboard));
  }

  async doubleClickMyWorkspace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myWorkspace));
  }

  async longPressMyWorkspace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myWorkspace));
  }

  async expectMyWorkspaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myWorkspace), expected, timeoutMs);
  }

  async expectMyWorkspaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myWorkspace), substring, timeoutMs);
  }

  async expectMyWorkspaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myWorkspace), value, timeoutMs);
  }

  async expectMyWorkspaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myWorkspace), count, timeoutMs);
  }

  async scrollMyWorkspaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myWorkspace));
  }

  async doubleClickTeamWorkspace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamWorkspace));
  }

  async longPressTeamWorkspace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamWorkspace));
  }

  async expectTeamWorkspaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamWorkspace), expected, timeoutMs);
  }

  async expectTeamWorkspaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamWorkspace), substring, timeoutMs);
  }

  async expectTeamWorkspaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamWorkspace), value, timeoutMs);
  }

  async expectTeamWorkspaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamWorkspace), count, timeoutMs);
  }

  async scrollTeamWorkspaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamWorkspace));
  }

  async doubleClickAttendanceTime(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.attendanceTime));
  }

  async longPressAttendanceTime(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.attendanceTime));
  }

  async expectAttendanceTimeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.attendanceTime), expected, timeoutMs);
  }

  async expectAttendanceTimeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.attendanceTime), substring, timeoutMs);
  }

  async expectAttendanceTimeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.attendanceTime), value, timeoutMs);
  }

  async expectAttendanceTimeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.attendanceTime), count, timeoutMs);
  }

  async scrollAttendanceTimeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.attendanceTime));
  }

  async doubleClickLeaveApprovals(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.leaveApprovals));
  }

  async longPressLeaveApprovals(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.leaveApprovals));
  }

  async expectLeaveApprovalsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.leaveApprovals), timeoutMs);
  }

  async expectLeaveApprovalsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.leaveApprovals), expected, timeoutMs);
  }

  async expectLeaveApprovalsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.leaveApprovals), substring, timeoutMs);
  }

  async expectLeaveApprovalsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.leaveApprovals), value, timeoutMs);
  }

  async expectLeaveApprovalsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.leaveApprovals), timeoutMs);
  }

  async expectLeaveApprovalsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.leaveApprovals), timeoutMs);
  }

  async expectLeaveApprovalsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.leaveApprovals), timeoutMs);
  }

  async expectLeaveApprovalsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.leaveApprovals), timeoutMs);
  }

  async expectLeaveApprovalsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.leaveApprovals), timeoutMs);
  }

  async expectLeaveApprovalsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.leaveApprovals), count, timeoutMs);
  }

  async scrollLeaveApprovalsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.leaveApprovals));
  }

  async doubleClickTeamAttendance(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamAttendance));
  }

  async longPressTeamAttendance(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamAttendance));
  }

  async expectTeamAttendanceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamAttendance), timeoutMs);
  }

  async expectTeamAttendanceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamAttendance), expected, timeoutMs);
  }

  async expectTeamAttendanceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamAttendance), substring, timeoutMs);
  }

  async expectTeamAttendanceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamAttendance), value, timeoutMs);
  }

  async expectTeamAttendanceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamAttendance), timeoutMs);
  }

  async expectTeamAttendanceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamAttendance), timeoutMs);
  }

  async expectTeamAttendanceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamAttendance), timeoutMs);
  }

  async expectTeamAttendanceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamAttendance), timeoutMs);
  }

  async expectTeamAttendanceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamAttendance), timeoutMs);
  }

  async expectTeamAttendanceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamAttendance), count, timeoutMs);
  }

  async scrollTeamAttendanceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamAttendance));
  }

  async doubleClickTimesheetUnlockApprovals(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.timesheetUnlockApprovals));
  }

  async longPressTimesheetUnlockApprovals(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.timesheetUnlockApprovals));
  }

  async expectTimesheetUnlockApprovalsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.timesheetUnlockApprovals), timeoutMs);
  }

  async expectTimesheetUnlockApprovalsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.timesheetUnlockApprovals), expected, timeoutMs);
  }

  async expectTimesheetUnlockApprovalsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.timesheetUnlockApprovals), substring, timeoutMs);
  }

  async expectTimesheetUnlockApprovalsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.timesheetUnlockApprovals), value, timeoutMs);
  }

  async expectTimesheetUnlockApprovalsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.timesheetUnlockApprovals), timeoutMs);
  }

  async expectTimesheetUnlockApprovalsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.timesheetUnlockApprovals), timeoutMs);
  }

  async expectTimesheetUnlockApprovalsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.timesheetUnlockApprovals), timeoutMs);
  }

  async expectTimesheetUnlockApprovalsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.timesheetUnlockApprovals), timeoutMs);
  }

  async expectTimesheetUnlockApprovalsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.timesheetUnlockApprovals), timeoutMs);
  }

  async expectTimesheetUnlockApprovalsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.timesheetUnlockApprovals), count, timeoutMs);
  }

  async scrollTimesheetUnlockApprovalsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.timesheetUnlockApprovals));
  }

  async doubleClickFinance(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.finance));
  }

  async longPressFinance(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.finance));
  }

  async expectFinanceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.finance), timeoutMs);
  }

  async expectFinanceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.finance), expected, timeoutMs);
  }

  async expectFinanceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.finance), substring, timeoutMs);
  }

  async expectFinanceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.finance), value, timeoutMs);
  }

  async expectFinanceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.finance), timeoutMs);
  }

  async expectFinanceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.finance), timeoutMs);
  }

  async expectFinanceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.finance), timeoutMs);
  }

  async expectFinanceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.finance), timeoutMs);
  }

  async expectFinanceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.finance), timeoutMs);
  }

  async expectFinanceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.finance), count, timeoutMs);
  }

  async scrollFinanceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.finance));
  }

  async doubleClickPerformance(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.performance));
  }

  async longPressPerformance(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.performance));
  }

  async expectPerformanceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.performance), timeoutMs);
  }

  async expectPerformanceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.performance), expected, timeoutMs);
  }

  async expectPerformanceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.performance), substring, timeoutMs);
  }

  async expectPerformanceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.performance), value, timeoutMs);
  }

  async expectPerformanceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.performance), timeoutMs);
  }

  async expectPerformanceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.performance), timeoutMs);
  }

  async expectPerformanceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.performance), timeoutMs);
  }

  async expectPerformanceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.performance), timeoutMs);
  }

  async expectPerformanceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.performance), timeoutMs);
  }

  async expectPerformanceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.performance), count, timeoutMs);
  }

  async scrollPerformanceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.performance));
  }

  async doubleClickTeamResignation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamResignation));
  }

  async longPressTeamResignation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamResignation));
  }

  async expectTeamResignationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamResignation), timeoutMs);
  }

  async expectTeamResignationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamResignation), expected, timeoutMs);
  }

  async expectTeamResignationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamResignation), substring, timeoutMs);
  }

  async expectTeamResignationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamResignation), value, timeoutMs);
  }

  async expectTeamResignationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamResignation), timeoutMs);
  }

  async expectTeamResignationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamResignation), timeoutMs);
  }

  async expectTeamResignationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamResignation), timeoutMs);
  }

  async expectTeamResignationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamResignation), timeoutMs);
  }

  async expectTeamResignationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamResignation), timeoutMs);
  }

  async expectTeamResignationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamResignation), count, timeoutMs);
  }

  async scrollTeamResignationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamResignation));
  }

  async doubleClickWorkPlace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.workPlace));
  }

  async longPressWorkPlace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.workPlace));
  }

  async expectWorkPlaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.workPlace), expected, timeoutMs);
  }

  async expectWorkPlaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.workPlace), substring, timeoutMs);
  }

  async expectWorkPlaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.workPlace), value, timeoutMs);
  }

  async expectWorkPlaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.workPlace), count, timeoutMs);
  }

  async scrollWorkPlaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.workPlace));
  }

  async doubleClickLogout(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.logout));
  }

  async longPressLogout(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.logout));
  }

  async expectLogoutHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.logout), timeoutMs);
  }

  async expectLogoutText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.logout), expected, timeoutMs);
  }

  async expectLogoutContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.logout), substring, timeoutMs);
  }

  async expectLogoutValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.logout), value, timeoutMs);
  }

  async expectLogoutEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.logout), timeoutMs);
  }

  async expectLogoutDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.logout), timeoutMs);
  }

  async expectLogoutChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.logout), timeoutMs);
  }

  async expectLogoutUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.logout), timeoutMs);
  }

  async expectLogoutFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.logout), timeoutMs);
  }

  async expectLogoutCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.logout), count, timeoutMs);
  }

  async scrollLogoutIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.logout));
  }

  async doubleClickHideNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.hideNavigation));
  }

  async longPressHideNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.hideNavigation));
  }

  async expectHideNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.hideNavigation), expected, timeoutMs);
  }

  async expectHideNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.hideNavigation), substring, timeoutMs);
  }

  async expectHideNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.hideNavigation), value, timeoutMs);
  }

  async expectHideNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.hideNavigation), count, timeoutMs);
  }

  async scrollHideNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.hideNavigation));
  }

  async doubleClickMinifyNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.minifyNavigation));
  }

  async longPressMinifyNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.minifyNavigation));
  }

  async expectMinifyNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.minifyNavigation), expected, timeoutMs);
  }

  async expectMinifyNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.minifyNavigation), substring, timeoutMs);
  }

  async expectMinifyNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.minifyNavigation), value, timeoutMs);
  }

  async expectMinifyNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.minifyNavigation), count, timeoutMs);
  }

  async scrollMinifyNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.minifyNavigation));
  }

  async doubleClickLockNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.lockNavigation));
  }

  async longPressLockNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.lockNavigation));
  }

  async expectLockNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.lockNavigation), expected, timeoutMs);
  }

  async expectLockNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.lockNavigation), substring, timeoutMs);
  }

  async expectLockNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.lockNavigation), value, timeoutMs);
  }

  async expectLockNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.lockNavigation), count, timeoutMs);
  }

  async scrollLockNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.lockNavigation));
  }

  async doubleClickYouGot0Unread(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.youGot0Unread));
  }

  async longPressYouGot0Unread(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.youGot0Unread));
  }

  async expectYouGot0UnreadHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.youGot0Unread), expected, timeoutMs);
  }

  async expectYouGot0UnreadContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.youGot0Unread), substring, timeoutMs);
  }

  async expectYouGot0UnreadValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.youGot0Unread), value, timeoutMs);
  }

  async expectYouGot0UnreadEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.youGot0Unread), count, timeoutMs);
  }

  async scrollYouGot0UnreadIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.youGot0Unread));
  }

  async doubleClickMyApps(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myApps));
  }

  async longPressMyApps(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myApps));
  }

  async expectMyAppsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myApps), timeoutMs);
  }

  async expectMyAppsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myApps), expected, timeoutMs);
  }

  async expectMyAppsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myApps), substring, timeoutMs);
  }

  async expectMyAppsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myApps), value, timeoutMs);
  }

  async expectMyAppsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myApps), timeoutMs);
  }

  async expectMyAppsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myApps), timeoutMs);
  }

  async expectMyAppsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myApps), timeoutMs);
  }

  async expectMyAppsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myApps), timeoutMs);
  }

  async expectMyAppsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myApps), timeoutMs);
  }

  async expectMyAppsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myApps), count, timeoutMs);
  }

  async scrollMyAppsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myApps));
  }

  async doubleClickMyProfile(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myProfile));
  }

  async longPressMyProfile(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myProfile));
  }

  async expectMyProfileHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myProfile), expected, timeoutMs);
  }

  async expectMyProfileContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myProfile), substring, timeoutMs);
  }

  async expectMyProfileValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myProfile), value, timeoutMs);
  }

  async expectMyProfileEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myProfile), count, timeoutMs);
  }

  async scrollMyProfileIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.myProfile));
  }

  async doubleClickHome(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.home));
  }

  async longPressHome(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.home));
  }

  async expectHomeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.home), timeoutMs);
  }

  async expectHomeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.home), expected, timeoutMs);
  }

  async expectHomeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.home), substring, timeoutMs);
  }

  async expectHomeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.home), value, timeoutMs);
  }

  async expectHomeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.home), timeoutMs);
  }

  async expectHomeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.home), timeoutMs);
  }

  async expectHomeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.home), timeoutMs);
  }

  async expectHomeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.home), timeoutMs);
  }

  async expectHomeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.home), timeoutMs);
  }

  async expectHomeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.home), count, timeoutMs);
  }

  async scrollHomeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.home));
  }

  async doubleClickTeamWorkspaceOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamWorkspaceOption));
  }

  async longPressTeamWorkspaceOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamWorkspaceOption));
  }

  async expectTeamWorkspaceOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamWorkspaceOption), timeoutMs);
  }

  async expectTeamWorkspaceOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamWorkspaceOption), expected, timeoutMs);
  }

  async expectTeamWorkspaceOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamWorkspaceOption), substring, timeoutMs);
  }

  async expectTeamWorkspaceOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamWorkspaceOption), value, timeoutMs);
  }

  async expectTeamWorkspaceOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamWorkspaceOption), timeoutMs);
  }

  async expectTeamWorkspaceOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamWorkspaceOption), timeoutMs);
  }

  async expectTeamWorkspaceOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamWorkspaceOption), timeoutMs);
  }

  async expectTeamWorkspaceOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamWorkspaceOption), timeoutMs);
  }

  async expectTeamWorkspaceOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamWorkspaceOption), timeoutMs);
  }

  async expectTeamWorkspaceOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamWorkspaceOption), count, timeoutMs);
  }

  async scrollTeamWorkspaceOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.teamWorkspaceOption));
  }

  async doubleClickAttendanceTimeOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.attendanceTimeOption));
  }

  async longPressAttendanceTimeOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.attendanceTimeOption));
  }

  async expectAttendanceTimeOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.attendanceTimeOption), timeoutMs);
  }

  async expectAttendanceTimeOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.attendanceTimeOption), expected, timeoutMs);
  }

  async expectAttendanceTimeOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.attendanceTimeOption), substring, timeoutMs);
  }

  async expectAttendanceTimeOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.attendanceTimeOption), value, timeoutMs);
  }

  async expectAttendanceTimeOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.attendanceTimeOption), timeoutMs);
  }

  async expectAttendanceTimeOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.attendanceTimeOption), timeoutMs);
  }

  async expectAttendanceTimeOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.attendanceTimeOption), timeoutMs);
  }

  async expectAttendanceTimeOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.attendanceTimeOption), timeoutMs);
  }

  async expectAttendanceTimeOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.attendanceTimeOption), timeoutMs);
  }

  async expectAttendanceTimeOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.attendanceTimeOption), count, timeoutMs);
  }

  async scrollAttendanceTimeOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.attendanceTimeOption));
  }

  async doubleClickTimesheetUnlockApprovalsOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.timesheetUnlockApprovalsOption));
  }

  async longPressTimesheetUnlockApprovalsOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.timesheetUnlockApprovalsOption));
  }

  async expectTimesheetUnlockApprovalsOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.timesheetUnlockApprovalsOption), timeoutMs);
  }

  async expectTimesheetUnlockApprovalsOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.timesheetUnlockApprovalsOption), expected, timeoutMs);
  }

  async expectTimesheetUnlockApprovalsOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.timesheetUnlockApprovalsOption), substring, timeoutMs);
  }

  async expectTimesheetUnlockApprovalsOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.timesheetUnlockApprovalsOption), value, timeoutMs);
  }

  async expectTimesheetUnlockApprovalsOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.timesheetUnlockApprovalsOption), timeoutMs);
  }

  async expectTimesheetUnlockApprovalsOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.timesheetUnlockApprovalsOption), timeoutMs);
  }

  async expectTimesheetUnlockApprovalsOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.timesheetUnlockApprovalsOption), timeoutMs);
  }

  async expectTimesheetUnlockApprovalsOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.timesheetUnlockApprovalsOption), timeoutMs);
  }

  async expectTimesheetUnlockApprovalsOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.timesheetUnlockApprovalsOption), timeoutMs);
  }

  async expectTimesheetUnlockApprovalsOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.timesheetUnlockApprovalsOption), count, timeoutMs);
  }

  async scrollTimesheetUnlockApprovalsOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.timesheetUnlockApprovalsOption));
  }

  async longPressBulkUnlock(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.bulkUnlock));
  }

  async expectBulkUnlockHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.bulkUnlock), timeoutMs);
  }

  async expectBulkUnlockText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.bulkUnlock), expected, timeoutMs);
  }

  async expectBulkUnlockContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.bulkUnlock), substring, timeoutMs);
  }

  async expectBulkUnlockValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.bulkUnlock), value, timeoutMs);
  }

  async expectBulkUnlockEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.bulkUnlock), timeoutMs);
  }

  async expectBulkUnlockDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.bulkUnlock), timeoutMs);
  }

  async expectBulkUnlockChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.bulkUnlock), timeoutMs);
  }

  async expectBulkUnlockUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.bulkUnlock), timeoutMs);
  }

  async expectBulkUnlockFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.bulkUnlock), timeoutMs);
  }

  async expectBulkUnlockCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.bulkUnlock), count, timeoutMs);
  }

  async scrollBulkUnlockIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.bulkUnlock));
  }

  async longPressReject(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.reject));
  }

  async expectRejectHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.reject), timeoutMs);
  }

  async expectRejectText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.reject), expected, timeoutMs);
  }

  async expectRejectContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.reject), substring, timeoutMs);
  }

  async expectRejectValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.reject), value, timeoutMs);
  }

  async expectRejectEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.reject), timeoutMs);
  }

  async expectRejectDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.reject), timeoutMs);
  }

  async expectRejectChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.reject), timeoutMs);
  }

  async expectRejectUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.reject), timeoutMs);
  }

  async expectRejectFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.reject), timeoutMs);
  }

  async expectRejectCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.reject), count, timeoutMs);
  }

  async scrollRejectIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.reject));
  }

  async longPressClose(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.close));
  }

  async expectCloseHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.close), timeoutMs);
  }

  async expectCloseText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.close), expected, timeoutMs);
  }

  async expectCloseContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.close), substring, timeoutMs);
  }

  async expectCloseValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.close), value, timeoutMs);
  }

  async expectCloseEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.close), timeoutMs);
  }

  async expectCloseDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.close), timeoutMs);
  }

  async expectCloseChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.close), timeoutMs);
  }

  async expectCloseUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.close), timeoutMs);
  }

  async expectCloseFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.close), timeoutMs);
  }

  async expectCloseCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.close), count, timeoutMs);
  }

  async scrollCloseIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.close));
  }

  async longPressCloseButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.closeButton));
  }

  async expectCloseButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.closeButton), expected, timeoutMs);
  }

  async expectCloseButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.closeButton), substring, timeoutMs);
  }

  async expectCloseButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.closeButton), value, timeoutMs);
  }

  async expectCloseButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.closeButton), count, timeoutMs);
  }

  async scrollCloseButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.closeButton));
  }

  async clickSearchFilter(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.searchFilter));
  }

  async doubleClickSearchFilter(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.searchFilter));
  }

  async longPressSearchFilter(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.searchFilter));
  }

  async expectSearchFilterHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.searchFilter), expected, timeoutMs);
  }

  async expectSearchFilterContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.searchFilter), substring, timeoutMs);
  }

  async expectSearchFilterValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.searchFilter), value, timeoutMs);
  }

  async expectSearchFilterEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.searchFilter), count, timeoutMs);
  }

  async scrollSearchFilterIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.searchFilter));
  }

  async expectProjectIdHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.projectId), timeoutMs);
  }

  async expectProjectIdText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.projectId), expected, timeoutMs);
  }

  async expectProjectIdContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.projectId), substring, timeoutMs);
  }

  async expectProjectIdValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.projectId), value, timeoutMs);
  }

  async expectProjectIdEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.projectId), timeoutMs);
  }

  async expectProjectIdDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.projectId), timeoutMs);
  }

  async expectProjectIdChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.projectId), timeoutMs);
  }

  async expectProjectIdUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.projectId), timeoutMs);
  }

  async expectProjectIdFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.projectId), timeoutMs);
  }

  async expectProjectIdCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.projectId), count, timeoutMs);
  }

  async scrollProjectIdIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.projectId));
  }

  async typeTextSelect2SearchField(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchField), value);
  }

  async expectSelect2SearchFieldHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchField), timeoutMs);
  }

  async expectSelect2SearchFieldText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchField), expected, timeoutMs);
  }

  async expectSelect2SearchFieldContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchField), substring, timeoutMs);
  }

  async expectSelect2SearchFieldValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchField), value, timeoutMs);
  }

  async expectSelect2SearchFieldEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchField), timeoutMs);
  }

  async expectSelect2SearchFieldDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchField), timeoutMs);
  }

  async expectSelect2SearchFieldChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchField), timeoutMs);
  }

  async expectSelect2SearchFieldUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchField), timeoutMs);
  }

  async expectSelect2SearchFieldFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchField), timeoutMs);
  }

  async expectSelect2SearchFieldCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchField), count, timeoutMs);
  }

  async scrollSelect2SearchFieldIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchField));
  }

  async expectEmployeeIdHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.employeeId), timeoutMs);
  }

  async expectEmployeeIdText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.employeeId), expected, timeoutMs);
  }

  async expectEmployeeIdContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.employeeId), substring, timeoutMs);
  }

  async expectEmployeeIdValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.employeeId), value, timeoutMs);
  }

  async expectEmployeeIdEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.employeeId), timeoutMs);
  }

  async expectEmployeeIdDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.employeeId), timeoutMs);
  }

  async expectEmployeeIdChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.employeeId), timeoutMs);
  }

  async expectEmployeeIdUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.employeeId), timeoutMs);
  }

  async expectEmployeeIdFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.employeeId), timeoutMs);
  }

  async expectEmployeeIdCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.employeeId), count, timeoutMs);
  }

  async scrollEmployeeIdIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.employeeId));
  }

  async typeTextSelect2SearchFieldInput(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchFieldInput), value);
  }

  async expectSelect2SearchFieldInputHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchFieldInput), timeoutMs);
  }

  async expectSelect2SearchFieldInputText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchFieldInput), expected, timeoutMs);
  }

  async expectSelect2SearchFieldInputContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchFieldInput), substring, timeoutMs);
  }

  async expectSelect2SearchFieldInputValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchFieldInput), value, timeoutMs);
  }

  async expectSelect2SearchFieldInputEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchFieldInput), timeoutMs);
  }

  async expectSelect2SearchFieldInputDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchFieldInput), timeoutMs);
  }

  async expectSelect2SearchFieldInputChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchFieldInput), timeoutMs);
  }

  async expectSelect2SearchFieldInputUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchFieldInput), timeoutMs);
  }

  async expectSelect2SearchFieldInputFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchFieldInput), timeoutMs);
  }

  async expectSelect2SearchFieldInputCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchFieldInput), count, timeoutMs);
  }

  async scrollSelect2SearchFieldInputIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchFieldInput));
  }

  async typeTextMonth(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.month), value);
  }

  async expectMonthHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.month), timeoutMs);
  }

  async expectMonthText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.month), expected, timeoutMs);
  }

  async expectMonthContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.month), substring, timeoutMs);
  }

  async expectMonthValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.month), value, timeoutMs);
  }

  async expectMonthEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.month), timeoutMs);
  }

  async expectMonthDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.month), timeoutMs);
  }

  async expectMonthChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.month), timeoutMs);
  }

  async expectMonthUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.month), timeoutMs);
  }

  async expectMonthFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.month), timeoutMs);
  }

  async expectMonthCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.month), count, timeoutMs);
  }

  async scrollMonthIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.month));
  }

  async typeTextMonthInput(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.monthInput), value);
  }

  async expectMonthInputHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.monthInput), timeoutMs);
  }

  async expectMonthInputText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.monthInput), expected, timeoutMs);
  }

  async expectMonthInputContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.monthInput), substring, timeoutMs);
  }

  async expectMonthInputValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.monthInput), value, timeoutMs);
  }

  async expectMonthInputEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.monthInput), timeoutMs);
  }

  async expectMonthInputDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.monthInput), timeoutMs);
  }

  async expectMonthInputChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.monthInput), timeoutMs);
  }

  async expectMonthInputUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.monthInput), timeoutMs);
  }

  async expectMonthInputFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.monthInput), timeoutMs);
  }

  async expectMonthInputCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.monthInput), count, timeoutMs);
  }

  async scrollMonthInputIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.monthInput));
  }

  async expectStatusHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.status), timeoutMs);
  }

  async expectStatusText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.status), expected, timeoutMs);
  }

  async expectStatusContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.status), substring, timeoutMs);
  }

  async expectStatusValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.status), value, timeoutMs);
  }

  async expectStatusEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.status), timeoutMs);
  }

  async expectStatusDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.status), timeoutMs);
  }

  async expectStatusChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.status), timeoutMs);
  }

  async expectStatusUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.status), timeoutMs);
  }

  async expectStatusFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.status), timeoutMs);
  }

  async expectStatusCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.status), count, timeoutMs);
  }

  async scrollStatusIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.status));
  }

  async typeTextSelect2SearchFieldInput2(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchFieldInput2), value);
  }

  async expectSelect2SearchFieldInput2Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchFieldInput2), timeoutMs);
  }

  async expectSelect2SearchFieldInput2Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchFieldInput2), expected, timeoutMs);
  }

  async expectSelect2SearchFieldInput2ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchFieldInput2), substring, timeoutMs);
  }

  async expectSelect2SearchFieldInput2Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchFieldInput2), value, timeoutMs);
  }

  async expectSelect2SearchFieldInput2Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchFieldInput2), timeoutMs);
  }

  async expectSelect2SearchFieldInput2Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchFieldInput2), timeoutMs);
  }

  async expectSelect2SearchFieldInput2Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchFieldInput2), timeoutMs);
  }

  async expectSelect2SearchFieldInput2Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchFieldInput2), timeoutMs);
  }

  async expectSelect2SearchFieldInput2Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchFieldInput2), timeoutMs);
  }

  async expectSelect2SearchFieldInput2Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchFieldInput2), count, timeoutMs);
  }

  async scrollSelect2SearchFieldInput2IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.select2SearchFieldInput2));
  }

  async longPressSearch(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.search));
  }

  async expectSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.search), timeoutMs);
  }

  async expectSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.search), expected, timeoutMs);
  }

  async expectSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.search), substring, timeoutMs);
  }

  async expectSearchValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.search), value, timeoutMs);
  }

  async expectSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.search), timeoutMs);
  }

  async expectSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.search), timeoutMs);
  }

  async expectSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.search), timeoutMs);
  }

  async expectSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.search), timeoutMs);
  }

  async expectSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.search), timeoutMs);
  }

  async expectSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.search), count, timeoutMs);
  }

  async scrollSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.search));
  }

  async longPressReset(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.reset));
  }

  async expectResetHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.reset), timeoutMs);
  }

  async expectResetText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.reset), expected, timeoutMs);
  }

  async expectResetContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.reset), substring, timeoutMs);
  }

  async expectResetValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.reset), value, timeoutMs);
  }

  async expectResetEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.reset), timeoutMs);
  }

  async expectResetDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.reset), timeoutMs);
  }

  async expectResetChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.reset), timeoutMs);
  }

  async expectResetUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.reset), timeoutMs);
  }

  async expectResetFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.reset), timeoutMs);
  }

  async expectResetCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.reset), count, timeoutMs);
  }

  async scrollResetIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.reset));
  }

  async doubleClickPrevious(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.previous));
  }

  async longPressPrevious(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.previous));
  }

  async expectPreviousHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.previous), timeoutMs);
  }

  async expectPreviousText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.previous), expected, timeoutMs);
  }

  async expectPreviousContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.previous), substring, timeoutMs);
  }

  async expectPreviousValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.previous), value, timeoutMs);
  }

  async expectPreviousEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.previous), timeoutMs);
  }

  async expectPreviousDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.previous), timeoutMs);
  }

  async expectPreviousChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.previous), timeoutMs);
  }

  async expectPreviousUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.previous), timeoutMs);
  }

  async expectPreviousFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.previous), timeoutMs);
  }

  async expectPreviousCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.previous), count, timeoutMs);
  }

  async scrollPreviousIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.previous));
  }

  async longPressNext(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.next));
  }

  async expectNextHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.next), timeoutMs);
  }

  async expectNextText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.next), expected, timeoutMs);
  }

  async expectNextContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.next), substring, timeoutMs);
  }

  async expectNextValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.next), value, timeoutMs);
  }

  async expectNextEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.next), timeoutMs);
  }

  async expectNextDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.next), timeoutMs);
  }

  async expectNextChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.next), timeoutMs);
  }

  async expectNextUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.next), timeoutMs);
  }

  async expectNextFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.next), timeoutMs);
  }

  async expectNextCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.next), count, timeoutMs);
  }

  async scrollNextIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.next));
  }

  async doubleClickBreezingMinds(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.breezingMinds));
  }

  async longPressBreezingMinds(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.breezingMinds));
  }

  async expectBreezingMindsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetUnlockApprovalsPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.breezingMinds), expected, timeoutMs);
  }

  async expectBreezingMindsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetUnlockApprovalsPage.L.breezingMinds), substring, timeoutMs);
  }

  async expectBreezingMindsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetUnlockApprovalsPage.L.breezingMinds), value, timeoutMs);
  }

  async expectBreezingMindsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetUnlockApprovalsPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetUnlockApprovalsPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetUnlockApprovalsPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetUnlockApprovalsPage.L.breezingMinds), count, timeoutMs);
  }

  async scrollBreezingMindsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetUnlockApprovalsPage.L.breezingMinds));
  }

}

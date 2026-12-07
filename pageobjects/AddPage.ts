import type { Page } from "@playwright/test";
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

export class AddPage {
  private static readonly L = {
    employeeSelfService: { strategy: 'role' as const, value: 'Employee Self Service', role: 'link', actionKind: 'link' as const },
    jagadeeshMLink: { strategy: 'text' as const, value: 'Jagadeesh M', role: 'generic', actionKind: 'link' as const },
    cover: { strategy: 'altText' as const, value: 'cover', role: 'img', actionKind: 'generic' as const },
    dashboard: { strategy: 'role' as const, value: 'Dashboard', role: 'link', actionKind: 'link' as const },
    myWorkspace: { strategy: 'title' as const, value: 'My Workspace', role: 'generic', actionKind: 'link' as const },
    announcement: { strategy: 'role' as const, value: 'Announcement', role: 'link', actionKind: 'link' as const },
    applyLeave: { strategy: 'role' as const, value: 'Apply Leave', role: 'link', actionKind: 'link' as const },
    attendanceTime: { strategy: 'title' as const, value: 'Attendance & Time', role: 'generic', scope: 'ul > li', scopeText: 'Attendance & Time', actionKind: 'link' as const },
    attendance: { strategy: 'role' as const, value: 'Attendance', role: 'link', actionKind: 'link' as const },
    timesheetsAttendanceTime: { strategy: 'role' as const, value: 'Timesheets', role: 'link', scope: 'ul > li', scopeText: 'Attendance & Time', actionKind: 'link' as const },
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
    fillTimesheet: { strategy: 'role' as const, value: 'Fill Timesheet', role: 'option', actionKind: 'generic' as const },
    requestToUnlock: { strategy: 'css' as const, value: '#openTimesheetUnlockRequest', role: 'button', actionKind: 'button' as const },
    close: { strategy: 'role' as const, value: '×', role: 'button', actionKind: 'button' as const },
    projectId: { strategy: 'css' as const, value: '#projectId[name="projectId"]', role: 'combobox', actionKind: 'combobox' as const },
    selectProject: { strategy: 'role' as const, value: 'Select Project', role: 'combobox', actionKind: 'generic' as const },
    selectProjectSelectProject: { strategy: 'css' as const, value: '#select2-projectId-container', role: 'textbox', actionKind: 'generic' as const },
    date: { strategy: 'css' as const, value: '#date[name="date"]', role: 'textbox', actionKind: 'textbox' as const },
    timesheet1CategoryId: { strategy: 'css' as const, value: '#categoryId[name="timesheet[1][categoryId]"]', role: 'combobox', actionKind: 'combobox' as const },
    selectCategory: { strategy: 'role' as const, value: 'Select Category', role: 'combobox', actionKind: 'generic' as const },
    selectCategorySelectCategory: { strategy: 'css' as const, value: '#select2-categoryId-container', role: 'textbox', actionKind: 'generic' as const },
    timesheet1TotalHours: { strategy: 'css' as const, value: '#total_hours[name="timesheet[1][total_hours]"]', role: 'textbox', actionKind: 'textbox' as const },
    timesheet1TaskDetail: { strategy: 'css' as const, value: '#task_detail[name="timesheet[1][task_detail]"]', role: 'textbox', actionKind: 'textbox' as const },
    addmoretimesheet: { strategy: 'css' as const, value: '#addMoreTimesheetBtn', role: 'button', actionKind: 'button' as const },
    submit: { strategy: 'css' as const, value: '#bntSaveOfficialInfo', role: 'button', actionKind: 'button' as const },
    breezingMinds: { strategy: 'role' as const, value: 'ESS', role: 'link', actionKind: 'link' as const },
  } as const;

  constructor(private readonly page: Page) {}

  async clickEmployeeSelfService(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.employeeSelfService));
  }

  async expectEmployeeSelfServiceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.employeeSelfService), timeoutMs, soft);
  }

  async clickJagadeeshMLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.jagadeeshMLink));
  }

  async expectJagadeeshMLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.jagadeeshMLink), timeoutMs, soft);
  }

  async clickCover(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.cover));
  }

  async expectCoverVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.cover), timeoutMs, soft);
  }

  async clickDashboard(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.dashboard));
  }

  async expectDashboardVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.dashboard), timeoutMs, soft);
  }

  async clickMyWorkspace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.myWorkspace));
  }

  async expectMyWorkspaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.myWorkspace), timeoutMs, soft);
  }

  async clickAnnouncement(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.announcement));
  }

  async expectAnnouncementVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.announcement), timeoutMs, soft);
  }

  async clickApplyLeave(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.applyLeave));
  }

  async expectApplyLeaveVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.applyLeave), timeoutMs, soft);
  }

  async clickAttendanceTime(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.attendanceTime));
  }

  async expectAttendanceTimeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.attendanceTime), timeoutMs, soft);
  }

  async clickAttendance(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.attendance));
  }

  async expectAttendanceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.attendance), timeoutMs, soft);
  }

  async clickTimesheetsAttendanceTime(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.timesheetsAttendanceTime));
  }

  async expectTimesheetsAttendanceTimeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.timesheetsAttendanceTime), timeoutMs, soft);
  }

  async clickTimesheetUnlockRequests(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.timesheetUnlockRequests));
  }

  async expectTimesheetUnlockRequestsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.timesheetUnlockRequests), timeoutMs, soft);
  }

  async clickCompensationFinance(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.compensationFinance));
  }

  async expectCompensationFinanceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.compensationFinance), timeoutMs, soft);
  }

  async clickPerformanceReviews(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.performanceReviews));
  }

  async expectPerformanceReviewsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.performanceReviews), timeoutMs, soft);
  }

  async clickResignation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.resignation));
  }

  async expectResignationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.resignation), timeoutMs, soft);
  }

  async clickTeamWorkspace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.teamWorkspace));
  }

  async expectTeamWorkspaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.teamWorkspace), timeoutMs, soft);
  }

  async clickWorkPlace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.workPlace));
  }

  async expectWorkPlaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.workPlace), timeoutMs, soft);
  }

  async clickLogout(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.logout));
  }

  async expectLogoutVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.logout), timeoutMs, soft);
  }

  async clickHideNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.hideNavigation));
  }

  async expectHideNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.hideNavigation), timeoutMs, soft);
  }

  async clickMinifyNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.minifyNavigation));
  }

  async expectMinifyNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.minifyNavigation), timeoutMs, soft);
  }

  async clickLockNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.lockNavigation));
  }

  async expectLockNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.lockNavigation), timeoutMs, soft);
  }

  async clickYouGot0Unread(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.youGot0Unread));
  }

  async expectYouGot0UnreadVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.youGot0Unread), timeoutMs, soft);
  }

  async clickMyApps(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.myApps));
  }

  async expectMyAppsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.myApps), timeoutMs, soft);
  }

  async clickMyProfile(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.myProfile));
  }

  async expectMyProfileVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.myProfile), timeoutMs, soft);
  }

  async clickHome(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.home));
  }

  async expectHomeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.home), timeoutMs, soft);
  }

  async clickMyWorkspaceOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.myWorkspaceOption));
  }

  async expectMyWorkspaceOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.myWorkspaceOption), timeoutMs, soft);
  }

  async clickAttendanceTimeOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.attendanceTimeOption));
  }

  async expectAttendanceTimeOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.attendanceTimeOption), timeoutMs, soft);
  }

  async clickFillTimesheet(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.fillTimesheet));
  }

  async expectFillTimesheetVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.fillTimesheet), timeoutMs, soft);
  }

  async clickRequestToUnlock(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.requestToUnlock));
  }

  async doubleClickRequestToUnlock(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.requestToUnlock));
  }

  async expectRequestToUnlockVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.requestToUnlock), timeoutMs, soft);
  }

  async clickClose(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.close));
  }

  async doubleClickClose(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.close));
  }

  async expectCloseVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.close), timeoutMs, soft);
  }

  async selectProjectId(value: string): Promise<void> {
    await selectOptionWhenVisible(webLocator(this.page, AddPage.L.projectId), value);
  }

  async expectProjectIdVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.projectId), timeoutMs, soft);
  }

  async clickSelectProject(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.selectProject));
  }

  async expectSelectProjectVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.selectProject), timeoutMs, soft);
  }

  async clickSelectProjectSelectProject(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.selectProjectSelectProject));
  }

  async expectSelectProjectSelectProjectVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.selectProjectSelectProject), timeoutMs, soft);
  }

  async fillDate(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, AddPage.L.date), value);
  }

  async clearDate(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, AddPage.L.date));
  }

  async getDateValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AddPage.L.date));
  }

  async expectDateVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.date), timeoutMs, soft);
  }

  async selectTimesheet1CategoryId(value: string): Promise<void> {
    await selectOptionWhenVisible(webLocator(this.page, AddPage.L.timesheet1CategoryId), value);
  }

  async expectTimesheet1CategoryIdVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.timesheet1CategoryId), timeoutMs, soft);
  }

  async clickSelectCategory(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.selectCategory));
  }

  async expectSelectCategoryVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.selectCategory), timeoutMs, soft);
  }

  async clickSelectCategorySelectCategory(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.selectCategorySelectCategory));
  }

  async expectSelectCategorySelectCategoryVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.selectCategorySelectCategory), timeoutMs, soft);
  }

  async fillTimesheet1TotalHours(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, AddPage.L.timesheet1TotalHours), value);
  }

  async clearTimesheet1TotalHours(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, AddPage.L.timesheet1TotalHours));
  }

  async getTimesheet1TotalHoursValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AddPage.L.timesheet1TotalHours));
  }

  async expectTimesheet1TotalHoursVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.timesheet1TotalHours), timeoutMs, soft);
  }

  async fillTimesheet1TaskDetail(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, AddPage.L.timesheet1TaskDetail), value);
  }

  async clearTimesheet1TaskDetail(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, AddPage.L.timesheet1TaskDetail));
  }

  async getTimesheet1TaskDetailValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AddPage.L.timesheet1TaskDetail));
  }

  async expectTimesheet1TaskDetailVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.timesheet1TaskDetail), timeoutMs, soft);
  }

  async clickAddmoretimesheet(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.addmoretimesheet));
  }

  async doubleClickAddmoretimesheet(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.addmoretimesheet));
  }

  async expectAddmoretimesheetVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.addmoretimesheet), timeoutMs, soft);
  }

  async clickSubmit(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.submit));
  }

  async doubleClickSubmit(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.submit));
  }

  async expectSubmitVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.submit), timeoutMs, soft);
  }

  async clickBreezingMinds(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AddPage.L.breezingMinds));
  }

  async expectBreezingMindsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AddPage.L.breezingMinds), timeoutMs, soft);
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


  async doubleClickEmployeeSelfService(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.employeeSelfService));
  }

  async longPressEmployeeSelfService(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.employeeSelfService));
  }

  async expectEmployeeSelfServiceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.employeeSelfService), expected, timeoutMs);
  }

  async expectEmployeeSelfServiceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.employeeSelfService), substring, timeoutMs);
  }

  async expectEmployeeSelfServiceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.employeeSelfService), value, timeoutMs);
  }

  async expectEmployeeSelfServiceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.employeeSelfService), count, timeoutMs);
  }

  async scrollEmployeeSelfServiceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.employeeSelfService));
  }

  async doubleClickJagadeeshMLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.jagadeeshMLink));
  }

  async longPressJagadeeshMLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.jagadeeshMLink));
  }

  async expectJagadeeshMLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.jagadeeshMLink), expected, timeoutMs);
  }

  async expectJagadeeshMLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.jagadeeshMLink), substring, timeoutMs);
  }

  async expectJagadeeshMLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.jagadeeshMLink), value, timeoutMs);
  }

  async expectJagadeeshMLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.jagadeeshMLink), count, timeoutMs);
  }

  async scrollJagadeeshMLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.jagadeeshMLink));
  }

  async doubleClickCover(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.cover));
  }

  async longPressCover(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.cover));
  }

  async expectCoverHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.cover), timeoutMs);
  }

  async expectCoverText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.cover), expected, timeoutMs);
  }

  async expectCoverContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.cover), substring, timeoutMs);
  }

  async expectCoverValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.cover), value, timeoutMs);
  }

  async expectCoverEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.cover), timeoutMs);
  }

  async expectCoverDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.cover), timeoutMs);
  }

  async expectCoverChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.cover), timeoutMs);
  }

  async expectCoverUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.cover), timeoutMs);
  }

  async expectCoverFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.cover), timeoutMs);
  }

  async expectCoverCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.cover), count, timeoutMs);
  }

  async scrollCoverIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.cover));
  }

  async doubleClickDashboard(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.dashboard));
  }

  async longPressDashboard(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.dashboard));
  }

  async expectDashboardHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.dashboard), timeoutMs);
  }

  async expectDashboardText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.dashboard), expected, timeoutMs);
  }

  async expectDashboardContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.dashboard), substring, timeoutMs);
  }

  async expectDashboardValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.dashboard), value, timeoutMs);
  }

  async expectDashboardEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.dashboard), timeoutMs);
  }

  async expectDashboardDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.dashboard), timeoutMs);
  }

  async expectDashboardChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.dashboard), timeoutMs);
  }

  async expectDashboardUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.dashboard), timeoutMs);
  }

  async expectDashboardFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.dashboard), timeoutMs);
  }

  async expectDashboardCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.dashboard), count, timeoutMs);
  }

  async scrollDashboardIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.dashboard));
  }

  async doubleClickMyWorkspace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.myWorkspace));
  }

  async longPressMyWorkspace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.myWorkspace));
  }

  async expectMyWorkspaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.myWorkspace), expected, timeoutMs);
  }

  async expectMyWorkspaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.myWorkspace), substring, timeoutMs);
  }

  async expectMyWorkspaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.myWorkspace), value, timeoutMs);
  }

  async expectMyWorkspaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.myWorkspace), count, timeoutMs);
  }

  async scrollMyWorkspaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.myWorkspace));
  }

  async doubleClickAnnouncement(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.announcement));
  }

  async longPressAnnouncement(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.announcement));
  }

  async expectAnnouncementHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.announcement), expected, timeoutMs);
  }

  async expectAnnouncementContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.announcement), substring, timeoutMs);
  }

  async expectAnnouncementValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.announcement), value, timeoutMs);
  }

  async expectAnnouncementEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.announcement), count, timeoutMs);
  }

  async scrollAnnouncementIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.announcement));
  }

  async doubleClickApplyLeave(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.applyLeave));
  }

  async longPressApplyLeave(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.applyLeave));
  }

  async expectApplyLeaveHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.applyLeave), expected, timeoutMs);
  }

  async expectApplyLeaveContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.applyLeave), substring, timeoutMs);
  }

  async expectApplyLeaveValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.applyLeave), value, timeoutMs);
  }

  async expectApplyLeaveEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.applyLeave), count, timeoutMs);
  }

  async scrollApplyLeaveIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.applyLeave));
  }

  async doubleClickAttendanceTime(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.attendanceTime));
  }

  async longPressAttendanceTime(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.attendanceTime));
  }

  async expectAttendanceTimeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.attendanceTime), expected, timeoutMs);
  }

  async expectAttendanceTimeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.attendanceTime), substring, timeoutMs);
  }

  async expectAttendanceTimeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.attendanceTime), value, timeoutMs);
  }

  async expectAttendanceTimeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.attendanceTime), count, timeoutMs);
  }

  async scrollAttendanceTimeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.attendanceTime));
  }

  async doubleClickAttendance(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.attendance));
  }

  async longPressAttendance(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.attendance));
  }

  async expectAttendanceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.attendance), timeoutMs);
  }

  async expectAttendanceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.attendance), expected, timeoutMs);
  }

  async expectAttendanceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.attendance), substring, timeoutMs);
  }

  async expectAttendanceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.attendance), value, timeoutMs);
  }

  async expectAttendanceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.attendance), timeoutMs);
  }

  async expectAttendanceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.attendance), timeoutMs);
  }

  async expectAttendanceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.attendance), timeoutMs);
  }

  async expectAttendanceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.attendance), timeoutMs);
  }

  async expectAttendanceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.attendance), timeoutMs);
  }

  async expectAttendanceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.attendance), count, timeoutMs);
  }

  async scrollAttendanceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.attendance));
  }

  async doubleClickTimesheetsAttendanceTime(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.timesheetsAttendanceTime));
  }

  async longPressTimesheetsAttendanceTime(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.timesheetsAttendanceTime));
  }

  async expectTimesheetsAttendanceTimeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.timesheetsAttendanceTime), timeoutMs);
  }

  async expectTimesheetsAttendanceTimeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.timesheetsAttendanceTime), expected, timeoutMs);
  }

  async expectTimesheetsAttendanceTimeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.timesheetsAttendanceTime), substring, timeoutMs);
  }

  async expectTimesheetsAttendanceTimeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.timesheetsAttendanceTime), value, timeoutMs);
  }

  async expectTimesheetsAttendanceTimeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.timesheetsAttendanceTime), timeoutMs);
  }

  async expectTimesheetsAttendanceTimeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.timesheetsAttendanceTime), timeoutMs);
  }

  async expectTimesheetsAttendanceTimeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.timesheetsAttendanceTime), timeoutMs);
  }

  async expectTimesheetsAttendanceTimeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.timesheetsAttendanceTime), timeoutMs);
  }

  async expectTimesheetsAttendanceTimeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.timesheetsAttendanceTime), timeoutMs);
  }

  async expectTimesheetsAttendanceTimeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.timesheetsAttendanceTime), count, timeoutMs);
  }

  async scrollTimesheetsAttendanceTimeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.timesheetsAttendanceTime));
  }

  async doubleClickTimesheetUnlockRequests(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.timesheetUnlockRequests));
  }

  async longPressTimesheetUnlockRequests(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.timesheetUnlockRequests));
  }

  async expectTimesheetUnlockRequestsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.timesheetUnlockRequests), timeoutMs);
  }

  async expectTimesheetUnlockRequestsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.timesheetUnlockRequests), expected, timeoutMs);
  }

  async expectTimesheetUnlockRequestsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.timesheetUnlockRequests), substring, timeoutMs);
  }

  async expectTimesheetUnlockRequestsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.timesheetUnlockRequests), value, timeoutMs);
  }

  async expectTimesheetUnlockRequestsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.timesheetUnlockRequests), timeoutMs);
  }

  async expectTimesheetUnlockRequestsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.timesheetUnlockRequests), timeoutMs);
  }

  async expectTimesheetUnlockRequestsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.timesheetUnlockRequests), timeoutMs);
  }

  async expectTimesheetUnlockRequestsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.timesheetUnlockRequests), timeoutMs);
  }

  async expectTimesheetUnlockRequestsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.timesheetUnlockRequests), timeoutMs);
  }

  async expectTimesheetUnlockRequestsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.timesheetUnlockRequests), count, timeoutMs);
  }

  async scrollTimesheetUnlockRequestsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.timesheetUnlockRequests));
  }

  async doubleClickCompensationFinance(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.compensationFinance));
  }

  async longPressCompensationFinance(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.compensationFinance));
  }

  async expectCompensationFinanceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.compensationFinance), expected, timeoutMs);
  }

  async expectCompensationFinanceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.compensationFinance), substring, timeoutMs);
  }

  async expectCompensationFinanceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.compensationFinance), value, timeoutMs);
  }

  async expectCompensationFinanceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.compensationFinance), count, timeoutMs);
  }

  async scrollCompensationFinanceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.compensationFinance));
  }

  async doubleClickPerformanceReviews(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.performanceReviews));
  }

  async longPressPerformanceReviews(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.performanceReviews));
  }

  async expectPerformanceReviewsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.performanceReviews), expected, timeoutMs);
  }

  async expectPerformanceReviewsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.performanceReviews), substring, timeoutMs);
  }

  async expectPerformanceReviewsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.performanceReviews), value, timeoutMs);
  }

  async expectPerformanceReviewsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.performanceReviews), count, timeoutMs);
  }

  async scrollPerformanceReviewsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.performanceReviews));
  }

  async doubleClickResignation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.resignation));
  }

  async longPressResignation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.resignation));
  }

  async expectResignationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.resignation), timeoutMs);
  }

  async expectResignationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.resignation), expected, timeoutMs);
  }

  async expectResignationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.resignation), substring, timeoutMs);
  }

  async expectResignationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.resignation), value, timeoutMs);
  }

  async expectResignationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.resignation), timeoutMs);
  }

  async expectResignationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.resignation), timeoutMs);
  }

  async expectResignationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.resignation), timeoutMs);
  }

  async expectResignationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.resignation), timeoutMs);
  }

  async expectResignationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.resignation), timeoutMs);
  }

  async expectResignationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.resignation), count, timeoutMs);
  }

  async scrollResignationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.resignation));
  }

  async doubleClickTeamWorkspace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.teamWorkspace));
  }

  async longPressTeamWorkspace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.teamWorkspace));
  }

  async expectTeamWorkspaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.teamWorkspace), expected, timeoutMs);
  }

  async expectTeamWorkspaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.teamWorkspace), substring, timeoutMs);
  }

  async expectTeamWorkspaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.teamWorkspace), value, timeoutMs);
  }

  async expectTeamWorkspaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.teamWorkspace), count, timeoutMs);
  }

  async scrollTeamWorkspaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.teamWorkspace));
  }

  async doubleClickWorkPlace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.workPlace));
  }

  async longPressWorkPlace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.workPlace));
  }

  async expectWorkPlaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.workPlace), expected, timeoutMs);
  }

  async expectWorkPlaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.workPlace), substring, timeoutMs);
  }

  async expectWorkPlaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.workPlace), value, timeoutMs);
  }

  async expectWorkPlaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.workPlace), count, timeoutMs);
  }

  async scrollWorkPlaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.workPlace));
  }

  async doubleClickLogout(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.logout));
  }

  async longPressLogout(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.logout));
  }

  async expectLogoutHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.logout), timeoutMs);
  }

  async expectLogoutText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.logout), expected, timeoutMs);
  }

  async expectLogoutContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.logout), substring, timeoutMs);
  }

  async expectLogoutValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.logout), value, timeoutMs);
  }

  async expectLogoutEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.logout), timeoutMs);
  }

  async expectLogoutDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.logout), timeoutMs);
  }

  async expectLogoutChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.logout), timeoutMs);
  }

  async expectLogoutUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.logout), timeoutMs);
  }

  async expectLogoutFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.logout), timeoutMs);
  }

  async expectLogoutCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.logout), count, timeoutMs);
  }

  async scrollLogoutIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.logout));
  }

  async doubleClickHideNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.hideNavigation));
  }

  async longPressHideNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.hideNavigation));
  }

  async expectHideNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.hideNavigation), expected, timeoutMs);
  }

  async expectHideNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.hideNavigation), substring, timeoutMs);
  }

  async expectHideNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.hideNavigation), value, timeoutMs);
  }

  async expectHideNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.hideNavigation), count, timeoutMs);
  }

  async scrollHideNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.hideNavigation));
  }

  async doubleClickMinifyNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.minifyNavigation));
  }

  async longPressMinifyNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.minifyNavigation));
  }

  async expectMinifyNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.minifyNavigation), expected, timeoutMs);
  }

  async expectMinifyNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.minifyNavigation), substring, timeoutMs);
  }

  async expectMinifyNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.minifyNavigation), value, timeoutMs);
  }

  async expectMinifyNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.minifyNavigation), count, timeoutMs);
  }

  async scrollMinifyNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.minifyNavigation));
  }

  async doubleClickLockNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.lockNavigation));
  }

  async longPressLockNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.lockNavigation));
  }

  async expectLockNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.lockNavigation), expected, timeoutMs);
  }

  async expectLockNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.lockNavigation), substring, timeoutMs);
  }

  async expectLockNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.lockNavigation), value, timeoutMs);
  }

  async expectLockNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.lockNavigation), count, timeoutMs);
  }

  async scrollLockNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.lockNavigation));
  }

  async doubleClickYouGot0Unread(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.youGot0Unread));
  }

  async longPressYouGot0Unread(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.youGot0Unread));
  }

  async expectYouGot0UnreadHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.youGot0Unread), expected, timeoutMs);
  }

  async expectYouGot0UnreadContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.youGot0Unread), substring, timeoutMs);
  }

  async expectYouGot0UnreadValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.youGot0Unread), value, timeoutMs);
  }

  async expectYouGot0UnreadEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.youGot0Unread), count, timeoutMs);
  }

  async scrollYouGot0UnreadIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.youGot0Unread));
  }

  async doubleClickMyApps(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.myApps));
  }

  async longPressMyApps(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.myApps));
  }

  async expectMyAppsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.myApps), timeoutMs);
  }

  async expectMyAppsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.myApps), expected, timeoutMs);
  }

  async expectMyAppsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.myApps), substring, timeoutMs);
  }

  async expectMyAppsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.myApps), value, timeoutMs);
  }

  async expectMyAppsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.myApps), timeoutMs);
  }

  async expectMyAppsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.myApps), timeoutMs);
  }

  async expectMyAppsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.myApps), timeoutMs);
  }

  async expectMyAppsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.myApps), timeoutMs);
  }

  async expectMyAppsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.myApps), timeoutMs);
  }

  async expectMyAppsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.myApps), count, timeoutMs);
  }

  async scrollMyAppsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.myApps));
  }

  async doubleClickMyProfile(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.myProfile));
  }

  async longPressMyProfile(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.myProfile));
  }

  async expectMyProfileHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.myProfile), expected, timeoutMs);
  }

  async expectMyProfileContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.myProfile), substring, timeoutMs);
  }

  async expectMyProfileValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.myProfile), value, timeoutMs);
  }

  async expectMyProfileEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.myProfile), count, timeoutMs);
  }

  async scrollMyProfileIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.myProfile));
  }

  async doubleClickHome(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.home));
  }

  async longPressHome(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.home));
  }

  async expectHomeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.home), timeoutMs);
  }

  async expectHomeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.home), expected, timeoutMs);
  }

  async expectHomeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.home), substring, timeoutMs);
  }

  async expectHomeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.home), value, timeoutMs);
  }

  async expectHomeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.home), timeoutMs);
  }

  async expectHomeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.home), timeoutMs);
  }

  async expectHomeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.home), timeoutMs);
  }

  async expectHomeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.home), timeoutMs);
  }

  async expectHomeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.home), timeoutMs);
  }

  async expectHomeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.home), count, timeoutMs);
  }

  async scrollHomeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.home));
  }

  async doubleClickMyWorkspaceOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.myWorkspaceOption));
  }

  async longPressMyWorkspaceOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.myWorkspaceOption));
  }

  async expectMyWorkspaceOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.myWorkspaceOption), expected, timeoutMs);
  }

  async expectMyWorkspaceOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.myWorkspaceOption), substring, timeoutMs);
  }

  async expectMyWorkspaceOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.myWorkspaceOption), value, timeoutMs);
  }

  async expectMyWorkspaceOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.myWorkspaceOption), count, timeoutMs);
  }

  async scrollMyWorkspaceOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.myWorkspaceOption));
  }

  async doubleClickAttendanceTimeOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.attendanceTimeOption));
  }

  async longPressAttendanceTimeOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.attendanceTimeOption));
  }

  async expectAttendanceTimeOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.attendanceTimeOption), timeoutMs);
  }

  async expectAttendanceTimeOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.attendanceTimeOption), expected, timeoutMs);
  }

  async expectAttendanceTimeOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.attendanceTimeOption), substring, timeoutMs);
  }

  async expectAttendanceTimeOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.attendanceTimeOption), value, timeoutMs);
  }

  async expectAttendanceTimeOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.attendanceTimeOption), timeoutMs);
  }

  async expectAttendanceTimeOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.attendanceTimeOption), timeoutMs);
  }

  async expectAttendanceTimeOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.attendanceTimeOption), timeoutMs);
  }

  async expectAttendanceTimeOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.attendanceTimeOption), timeoutMs);
  }

  async expectAttendanceTimeOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.attendanceTimeOption), timeoutMs);
  }

  async expectAttendanceTimeOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.attendanceTimeOption), count, timeoutMs);
  }

  async scrollAttendanceTimeOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.attendanceTimeOption));
  }

  async doubleClickFillTimesheet(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.fillTimesheet));
  }

  async longPressFillTimesheet(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.fillTimesheet));
  }

  async expectFillTimesheetHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.fillTimesheet), timeoutMs);
  }

  async expectFillTimesheetText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.fillTimesheet), expected, timeoutMs);
  }

  async expectFillTimesheetContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.fillTimesheet), substring, timeoutMs);
  }

  async expectFillTimesheetValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.fillTimesheet), value, timeoutMs);
  }

  async expectFillTimesheetEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.fillTimesheet), timeoutMs);
  }

  async expectFillTimesheetDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.fillTimesheet), timeoutMs);
  }

  async expectFillTimesheetChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.fillTimesheet), timeoutMs);
  }

  async expectFillTimesheetUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.fillTimesheet), timeoutMs);
  }

  async expectFillTimesheetFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.fillTimesheet), timeoutMs);
  }

  async expectFillTimesheetCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.fillTimesheet), count, timeoutMs);
  }

  async scrollFillTimesheetIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.fillTimesheet));
  }

  async longPressRequestToUnlock(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.requestToUnlock));
  }

  async expectRequestToUnlockHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.requestToUnlock), timeoutMs);
  }

  async expectRequestToUnlockText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.requestToUnlock), expected, timeoutMs);
  }

  async expectRequestToUnlockContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.requestToUnlock), substring, timeoutMs);
  }

  async expectRequestToUnlockValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.requestToUnlock), value, timeoutMs);
  }

  async expectRequestToUnlockEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.requestToUnlock), timeoutMs);
  }

  async expectRequestToUnlockDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.requestToUnlock), timeoutMs);
  }

  async expectRequestToUnlockChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.requestToUnlock), timeoutMs);
  }

  async expectRequestToUnlockUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.requestToUnlock), timeoutMs);
  }

  async expectRequestToUnlockFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.requestToUnlock), timeoutMs);
  }

  async expectRequestToUnlockCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.requestToUnlock), count, timeoutMs);
  }

  async scrollRequestToUnlockIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.requestToUnlock));
  }

  async longPressClose(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.close));
  }

  async expectCloseHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.close), timeoutMs);
  }

  async expectCloseText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.close), expected, timeoutMs);
  }

  async expectCloseContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.close), substring, timeoutMs);
  }

  async expectCloseValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.close), value, timeoutMs);
  }

  async expectCloseEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.close), timeoutMs);
  }

  async expectCloseDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.close), timeoutMs);
  }

  async expectCloseChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.close), timeoutMs);
  }

  async expectCloseUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.close), timeoutMs);
  }

  async expectCloseFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.close), timeoutMs);
  }

  async expectCloseCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.close), count, timeoutMs);
  }

  async scrollCloseIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.close));
  }

  async expectProjectIdHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.projectId), timeoutMs);
  }

  async expectProjectIdText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.projectId), expected, timeoutMs);
  }

  async expectProjectIdContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.projectId), substring, timeoutMs);
  }

  async expectProjectIdValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.projectId), value, timeoutMs);
  }

  async expectProjectIdEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.projectId), timeoutMs);
  }

  async expectProjectIdDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.projectId), timeoutMs);
  }

  async expectProjectIdChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.projectId), timeoutMs);
  }

  async expectProjectIdUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.projectId), timeoutMs);
  }

  async expectProjectIdFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.projectId), timeoutMs);
  }

  async expectProjectIdCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.projectId), count, timeoutMs);
  }

  async scrollProjectIdIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.projectId));
  }

  async doubleClickSelectProject(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.selectProject));
  }

  async longPressSelectProject(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.selectProject));
  }

  async expectSelectProjectHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.selectProject), timeoutMs);
  }

  async expectSelectProjectText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.selectProject), expected, timeoutMs);
  }

  async expectSelectProjectContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.selectProject), substring, timeoutMs);
  }

  async expectSelectProjectValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.selectProject), value, timeoutMs);
  }

  async expectSelectProjectEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.selectProject), timeoutMs);
  }

  async expectSelectProjectDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.selectProject), timeoutMs);
  }

  async expectSelectProjectChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.selectProject), timeoutMs);
  }

  async expectSelectProjectUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.selectProject), timeoutMs);
  }

  async expectSelectProjectFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.selectProject), timeoutMs);
  }

  async expectSelectProjectCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.selectProject), count, timeoutMs);
  }

  async scrollSelectProjectIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.selectProject));
  }

  async doubleClickSelectProjectSelectProject(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.selectProjectSelectProject));
  }

  async longPressSelectProjectSelectProject(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.selectProjectSelectProject));
  }

  async expectSelectProjectSelectProjectHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.selectProjectSelectProject), timeoutMs);
  }

  async expectSelectProjectSelectProjectText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.selectProjectSelectProject), expected, timeoutMs);
  }

  async expectSelectProjectSelectProjectContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.selectProjectSelectProject), substring, timeoutMs);
  }

  async expectSelectProjectSelectProjectValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.selectProjectSelectProject), value, timeoutMs);
  }

  async expectSelectProjectSelectProjectEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.selectProjectSelectProject), timeoutMs);
  }

  async expectSelectProjectSelectProjectDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.selectProjectSelectProject), timeoutMs);
  }

  async expectSelectProjectSelectProjectChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.selectProjectSelectProject), timeoutMs);
  }

  async expectSelectProjectSelectProjectUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.selectProjectSelectProject), timeoutMs);
  }

  async expectSelectProjectSelectProjectFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.selectProjectSelectProject), timeoutMs);
  }

  async expectSelectProjectSelectProjectCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.selectProjectSelectProject), count, timeoutMs);
  }

  async scrollSelectProjectSelectProjectIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.selectProjectSelectProject));
  }

  async typeTextDate(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, AddPage.L.date), value);
  }

  async expectDateHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.date), timeoutMs);
  }

  async expectDateText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.date), expected, timeoutMs);
  }

  async expectDateContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.date), substring, timeoutMs);
  }

  async expectDateValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.date), value, timeoutMs);
  }

  async expectDateEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.date), timeoutMs);
  }

  async expectDateDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.date), timeoutMs);
  }

  async expectDateChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.date), timeoutMs);
  }

  async expectDateUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.date), timeoutMs);
  }

  async expectDateFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.date), timeoutMs);
  }

  async expectDateCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.date), count, timeoutMs);
  }

  async scrollDateIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.date));
  }

  async expectTimesheet1CategoryIdHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.timesheet1CategoryId), timeoutMs);
  }

  async expectTimesheet1CategoryIdText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.timesheet1CategoryId), expected, timeoutMs);
  }

  async expectTimesheet1CategoryIdContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.timesheet1CategoryId), substring, timeoutMs);
  }

  async expectTimesheet1CategoryIdValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.timesheet1CategoryId), value, timeoutMs);
  }

  async expectTimesheet1CategoryIdEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.timesheet1CategoryId), timeoutMs);
  }

  async expectTimesheet1CategoryIdDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.timesheet1CategoryId), timeoutMs);
  }

  async expectTimesheet1CategoryIdChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.timesheet1CategoryId), timeoutMs);
  }

  async expectTimesheet1CategoryIdUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.timesheet1CategoryId), timeoutMs);
  }

  async expectTimesheet1CategoryIdFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.timesheet1CategoryId), timeoutMs);
  }

  async expectTimesheet1CategoryIdCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.timesheet1CategoryId), count, timeoutMs);
  }

  async scrollTimesheet1CategoryIdIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.timesheet1CategoryId));
  }

  async doubleClickSelectCategory(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.selectCategory));
  }

  async longPressSelectCategory(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.selectCategory));
  }

  async expectSelectCategoryHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.selectCategory), timeoutMs);
  }

  async expectSelectCategoryText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.selectCategory), expected, timeoutMs);
  }

  async expectSelectCategoryContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.selectCategory), substring, timeoutMs);
  }

  async expectSelectCategoryValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.selectCategory), value, timeoutMs);
  }

  async expectSelectCategoryEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.selectCategory), timeoutMs);
  }

  async expectSelectCategoryDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.selectCategory), timeoutMs);
  }

  async expectSelectCategoryChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.selectCategory), timeoutMs);
  }

  async expectSelectCategoryUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.selectCategory), timeoutMs);
  }

  async expectSelectCategoryFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.selectCategory), timeoutMs);
  }

  async expectSelectCategoryCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.selectCategory), count, timeoutMs);
  }

  async scrollSelectCategoryIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.selectCategory));
  }

  async doubleClickSelectCategorySelectCategory(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.selectCategorySelectCategory));
  }

  async longPressSelectCategorySelectCategory(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.selectCategorySelectCategory));
  }

  async expectSelectCategorySelectCategoryHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.selectCategorySelectCategory), timeoutMs);
  }

  async expectSelectCategorySelectCategoryText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.selectCategorySelectCategory), expected, timeoutMs);
  }

  async expectSelectCategorySelectCategoryContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.selectCategorySelectCategory), substring, timeoutMs);
  }

  async expectSelectCategorySelectCategoryValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.selectCategorySelectCategory), value, timeoutMs);
  }

  async expectSelectCategorySelectCategoryEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.selectCategorySelectCategory), timeoutMs);
  }

  async expectSelectCategorySelectCategoryDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.selectCategorySelectCategory), timeoutMs);
  }

  async expectSelectCategorySelectCategoryChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.selectCategorySelectCategory), timeoutMs);
  }

  async expectSelectCategorySelectCategoryUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.selectCategorySelectCategory), timeoutMs);
  }

  async expectSelectCategorySelectCategoryFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.selectCategorySelectCategory), timeoutMs);
  }

  async expectSelectCategorySelectCategoryCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.selectCategorySelectCategory), count, timeoutMs);
  }

  async scrollSelectCategorySelectCategoryIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.selectCategorySelectCategory));
  }

  async typeTextTimesheet1TotalHours(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, AddPage.L.timesheet1TotalHours), value);
  }

  async expectTimesheet1TotalHoursHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.timesheet1TotalHours), timeoutMs);
  }

  async expectTimesheet1TotalHoursText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.timesheet1TotalHours), expected, timeoutMs);
  }

  async expectTimesheet1TotalHoursContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.timesheet1TotalHours), substring, timeoutMs);
  }

  async expectTimesheet1TotalHoursValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.timesheet1TotalHours), value, timeoutMs);
  }

  async expectTimesheet1TotalHoursEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.timesheet1TotalHours), timeoutMs);
  }

  async expectTimesheet1TotalHoursDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.timesheet1TotalHours), timeoutMs);
  }

  async expectTimesheet1TotalHoursChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.timesheet1TotalHours), timeoutMs);
  }

  async expectTimesheet1TotalHoursUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.timesheet1TotalHours), timeoutMs);
  }

  async expectTimesheet1TotalHoursFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.timesheet1TotalHours), timeoutMs);
  }

  async expectTimesheet1TotalHoursCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.timesheet1TotalHours), count, timeoutMs);
  }

  async scrollTimesheet1TotalHoursIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.timesheet1TotalHours));
  }

  async typeTextTimesheet1TaskDetail(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, AddPage.L.timesheet1TaskDetail), value);
  }

  async expectTimesheet1TaskDetailHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.timesheet1TaskDetail), timeoutMs);
  }

  async expectTimesheet1TaskDetailText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.timesheet1TaskDetail), expected, timeoutMs);
  }

  async expectTimesheet1TaskDetailContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.timesheet1TaskDetail), substring, timeoutMs);
  }

  async expectTimesheet1TaskDetailValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.timesheet1TaskDetail), value, timeoutMs);
  }

  async expectTimesheet1TaskDetailEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.timesheet1TaskDetail), timeoutMs);
  }

  async expectTimesheet1TaskDetailDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.timesheet1TaskDetail), timeoutMs);
  }

  async expectTimesheet1TaskDetailChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.timesheet1TaskDetail), timeoutMs);
  }

  async expectTimesheet1TaskDetailUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.timesheet1TaskDetail), timeoutMs);
  }

  async expectTimesheet1TaskDetailFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.timesheet1TaskDetail), timeoutMs);
  }

  async expectTimesheet1TaskDetailCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.timesheet1TaskDetail), count, timeoutMs);
  }

  async scrollTimesheet1TaskDetailIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.timesheet1TaskDetail));
  }

  async longPressAddmoretimesheet(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.addmoretimesheet));
  }

  async expectAddmoretimesheetHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.addmoretimesheet), timeoutMs);
  }

  async expectAddmoretimesheetText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.addmoretimesheet), expected, timeoutMs);
  }

  async expectAddmoretimesheetContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.addmoretimesheet), substring, timeoutMs);
  }

  async expectAddmoretimesheetValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.addmoretimesheet), value, timeoutMs);
  }

  async expectAddmoretimesheetEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.addmoretimesheet), timeoutMs);
  }

  async expectAddmoretimesheetDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.addmoretimesheet), timeoutMs);
  }

  async expectAddmoretimesheetChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.addmoretimesheet), timeoutMs);
  }

  async expectAddmoretimesheetUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.addmoretimesheet), timeoutMs);
  }

  async expectAddmoretimesheetFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.addmoretimesheet), timeoutMs);
  }

  async expectAddmoretimesheetCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.addmoretimesheet), count, timeoutMs);
  }

  async scrollAddmoretimesheetIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.addmoretimesheet));
  }

  async longPressSubmit(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.submit));
  }

  async expectSubmitHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.submit), timeoutMs);
  }

  async expectSubmitText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.submit), expected, timeoutMs);
  }

  async expectSubmitContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.submit), substring, timeoutMs);
  }

  async expectSubmitValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.submit), value, timeoutMs);
  }

  async expectSubmitEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.submit), timeoutMs);
  }

  async expectSubmitDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.submit), timeoutMs);
  }

  async expectSubmitChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.submit), timeoutMs);
  }

  async expectSubmitUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.submit), timeoutMs);
  }

  async expectSubmitFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.submit), timeoutMs);
  }

  async expectSubmitCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.submit), count, timeoutMs);
  }

  async scrollSubmitIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.submit));
  }

  async doubleClickBreezingMinds(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AddPage.L.breezingMinds));
  }

  async longPressBreezingMinds(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AddPage.L.breezingMinds));
  }

  async expectBreezingMindsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AddPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AddPage.L.breezingMinds), expected, timeoutMs);
  }

  async expectBreezingMindsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AddPage.L.breezingMinds), substring, timeoutMs);
  }

  async expectBreezingMindsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AddPage.L.breezingMinds), value, timeoutMs);
  }

  async expectBreezingMindsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AddPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AddPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AddPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AddPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AddPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AddPage.L.breezingMinds), count, timeoutMs);
  }

  async scrollBreezingMindsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AddPage.L.breezingMinds));
  }

}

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

export class ResignationFormPage {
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
    resignationOption: { strategy: 'role' as const, value: 'Resignation', role: 'option', actionKind: 'generic' as const },
    close: { strategy: 'role' as const, value: '×', role: 'button', actionKind: 'button' as const },
    closeButton: { strategy: 'role' as const, value: '×', role: 'button', actionKind: 'button' as const },
    resignReason: { strategy: 'css' as const, value: '#resign_reason[name="resign_reason"]', role: 'combobox', actionKind: 'combobox' as const },
    selectTypeOfReason: { strategy: 'role' as const, value: 'Select Type Of Reason', role: 'combobox', actionKind: 'generic' as const },
    selectTypeOfReasonSelectTypeOfReason: { strategy: 'css' as const, value: '#select2-resign_reason-container', role: 'textbox', actionKind: 'generic' as const },
    lastWorkingDate: { strategy: 'css' as const, value: '#last_working_date[name="last_working_date"]', role: 'textbox', actionKind: 'textbox' as const },
    attachment: { strategy: 'css' as const, value: '#upload_file[name="upload_file"]', role: 'textbox', actionKind: 'generic' as const },
    reason: { strategy: 'css' as const, value: '#reason[name="reason"]', role: 'textbox', actionKind: 'textbox' as const },
    resignationPolicy: { strategy: 'role' as const, value: 'Resignation Policy', role: 'link', actionKind: 'link' as const },
    cancel: { strategy: 'css' as const, value: '#btnCancel', role: 'button', actionKind: 'button' as const },
    submit: { strategy: 'css' as const, value: '#btnSubmitResignation', role: 'button', actionKind: 'button' as const },
    breezingMinds: { strategy: 'role' as const, value: 'ESS', role: 'link', actionKind: 'link' as const },
  } as const;

  constructor(private readonly page: Page) {}

  async clickEmployeeSelfService(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ResignationFormPage.L.employeeSelfService));
  }

  async expectEmployeeSelfServiceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.employeeSelfService), timeoutMs, soft);
  }

  async clickJagadeeshMLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ResignationFormPage.L.jagadeeshMLink));
  }

  async expectJagadeeshMLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.jagadeeshMLink), timeoutMs, soft);
  }

  async clickCover(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ResignationFormPage.L.cover));
  }

  async expectCoverVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.cover), timeoutMs, soft);
  }

  async clickDashboard(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ResignationFormPage.L.dashboard));
  }

  async expectDashboardVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.dashboard), timeoutMs, soft);
  }

  async clickMyWorkspace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ResignationFormPage.L.myWorkspace));
  }

  async expectMyWorkspaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.myWorkspace), timeoutMs, soft);
  }

  async clickAnnouncement(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ResignationFormPage.L.announcement));
  }

  async expectAnnouncementVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.announcement), timeoutMs, soft);
  }

  async clickApplyLeave(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ResignationFormPage.L.applyLeave));
  }

  async expectApplyLeaveVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.applyLeave), timeoutMs, soft);
  }

  async clickAttendanceTime(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ResignationFormPage.L.attendanceTime));
  }

  async expectAttendanceTimeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.attendanceTime), timeoutMs, soft);
  }

  async clickCompensationFinance(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ResignationFormPage.L.compensationFinance));
  }

  async expectCompensationFinanceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.compensationFinance), timeoutMs, soft);
  }

  async clickPerformanceReviews(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ResignationFormPage.L.performanceReviews));
  }

  async expectPerformanceReviewsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.performanceReviews), timeoutMs, soft);
  }

  async clickResignation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ResignationFormPage.L.resignation));
  }

  async expectResignationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.resignation), timeoutMs, soft);
  }

  async clickTeamWorkspace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ResignationFormPage.L.teamWorkspace));
  }

  async expectTeamWorkspaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.teamWorkspace), timeoutMs, soft);
  }

  async clickWorkPlace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ResignationFormPage.L.workPlace));
  }

  async expectWorkPlaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.workPlace), timeoutMs, soft);
  }

  async clickLogout(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ResignationFormPage.L.logout));
  }

  async expectLogoutVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.logout), timeoutMs, soft);
  }

  async clickHideNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ResignationFormPage.L.hideNavigation));
  }

  async expectHideNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.hideNavigation), timeoutMs, soft);
  }

  async clickMinifyNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ResignationFormPage.L.minifyNavigation));
  }

  async expectMinifyNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.minifyNavigation), timeoutMs, soft);
  }

  async clickLockNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ResignationFormPage.L.lockNavigation));
  }

  async expectLockNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.lockNavigation), timeoutMs, soft);
  }

  async clickYouGot0Unread(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ResignationFormPage.L.youGot0Unread));
  }

  async expectYouGot0UnreadVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.youGot0Unread), timeoutMs, soft);
  }

  async clickMyApps(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ResignationFormPage.L.myApps));
  }

  async expectMyAppsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.myApps), timeoutMs, soft);
  }

  async clickMyProfile(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ResignationFormPage.L.myProfile));
  }

  async expectMyProfileVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.myProfile), timeoutMs, soft);
  }

  async clickHome(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ResignationFormPage.L.home));
  }

  async expectHomeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.home), timeoutMs, soft);
  }

  async clickMyWorkspaceOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ResignationFormPage.L.myWorkspaceOption));
  }

  async expectMyWorkspaceOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.myWorkspaceOption), timeoutMs, soft);
  }

  async clickResignationOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ResignationFormPage.L.resignationOption));
  }

  async expectResignationOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.resignationOption), timeoutMs, soft);
  }

  async clickClose(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ResignationFormPage.L.close));
  }

  async doubleClickClose(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ResignationFormPage.L.close));
  }

  async expectCloseVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.close), timeoutMs, soft);
  }

  async clickCloseButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ResignationFormPage.L.closeButton));
  }

  async doubleClickCloseButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ResignationFormPage.L.closeButton));
  }

  async expectCloseButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.closeButton), timeoutMs, soft);
  }

  async selectResignReason(value: string): Promise<void> {
    await selectOptionWhenVisible(webLocator(this.page, ResignationFormPage.L.resignReason), value);
  }

  async expectResignReasonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.resignReason), timeoutMs, soft);
  }

  async clickSelectTypeOfReason(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ResignationFormPage.L.selectTypeOfReason));
  }

  async expectSelectTypeOfReasonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.selectTypeOfReason), timeoutMs, soft);
  }

  async clickSelectTypeOfReasonSelectTypeOfReason(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ResignationFormPage.L.selectTypeOfReasonSelectTypeOfReason));
  }

  async expectSelectTypeOfReasonSelectTypeOfReasonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.selectTypeOfReasonSelectTypeOfReason), timeoutMs, soft);
  }

  async fillLastWorkingDate(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, ResignationFormPage.L.lastWorkingDate), value);
  }

  async clearLastWorkingDate(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, ResignationFormPage.L.lastWorkingDate));
  }

  async getLastWorkingDateValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ResignationFormPage.L.lastWorkingDate));
  }

  async expectLastWorkingDateVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.lastWorkingDate), timeoutMs, soft);
  }

  async clickAttachment(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ResignationFormPage.L.attachment));
  }

  async expectAttachmentVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.attachment), timeoutMs, soft);
  }

  async fillReason(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, ResignationFormPage.L.reason), value);
  }

  async clearReason(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, ResignationFormPage.L.reason));
  }

  async getReasonValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, ResignationFormPage.L.reason));
  }

  async expectReasonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.reason), timeoutMs, soft);
  }

  async clickResignationPolicy(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ResignationFormPage.L.resignationPolicy));
  }

  async expectResignationPolicyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.resignationPolicy), timeoutMs, soft);
  }

  async clickCancel(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ResignationFormPage.L.cancel));
  }

  async doubleClickCancel(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ResignationFormPage.L.cancel));
  }

  async expectCancelVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.cancel), timeoutMs, soft);
  }

  async clickSubmit(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ResignationFormPage.L.submit));
  }

  async doubleClickSubmit(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ResignationFormPage.L.submit));
  }

  async expectSubmitVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.submit), timeoutMs, soft);
  }

  async clickBreezingMinds(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, ResignationFormPage.L.breezingMinds));
  }

  async expectBreezingMindsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, ResignationFormPage.L.breezingMinds), timeoutMs, soft);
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
    await expectPageTitle(this.page, 'My Resignation - BreezingMinds ESS', timeoutMs);
  }

  async performLogout(): Promise<void> {
    await this.clickLogout();
  }


  async doubleClickEmployeeSelfService(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ResignationFormPage.L.employeeSelfService));
  }

  async longPressEmployeeSelfService(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ResignationFormPage.L.employeeSelfService));
  }

  async expectEmployeeSelfServiceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.employeeSelfService), expected, timeoutMs);
  }

  async expectEmployeeSelfServiceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.employeeSelfService), substring, timeoutMs);
  }

  async expectEmployeeSelfServiceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.employeeSelfService), value, timeoutMs);
  }

  async expectEmployeeSelfServiceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.employeeSelfService), count, timeoutMs);
  }

  async scrollEmployeeSelfServiceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.employeeSelfService));
  }

  async doubleClickJagadeeshMLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ResignationFormPage.L.jagadeeshMLink));
  }

  async longPressJagadeeshMLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ResignationFormPage.L.jagadeeshMLink));
  }

  async expectJagadeeshMLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.jagadeeshMLink), expected, timeoutMs);
  }

  async expectJagadeeshMLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.jagadeeshMLink), substring, timeoutMs);
  }

  async expectJagadeeshMLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.jagadeeshMLink), value, timeoutMs);
  }

  async expectJagadeeshMLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.jagadeeshMLink), count, timeoutMs);
  }

  async scrollJagadeeshMLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.jagadeeshMLink));
  }

  async doubleClickCover(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ResignationFormPage.L.cover));
  }

  async longPressCover(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ResignationFormPage.L.cover));
  }

  async expectCoverHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.cover), timeoutMs);
  }

  async expectCoverText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.cover), expected, timeoutMs);
  }

  async expectCoverContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.cover), substring, timeoutMs);
  }

  async expectCoverValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.cover), value, timeoutMs);
  }

  async expectCoverEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.cover), timeoutMs);
  }

  async expectCoverDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.cover), timeoutMs);
  }

  async expectCoverChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.cover), timeoutMs);
  }

  async expectCoverUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.cover), timeoutMs);
  }

  async expectCoverFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.cover), timeoutMs);
  }

  async expectCoverCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.cover), count, timeoutMs);
  }

  async scrollCoverIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.cover));
  }

  async doubleClickDashboard(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ResignationFormPage.L.dashboard));
  }

  async longPressDashboard(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ResignationFormPage.L.dashboard));
  }

  async expectDashboardHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.dashboard), timeoutMs);
  }

  async expectDashboardText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.dashboard), expected, timeoutMs);
  }

  async expectDashboardContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.dashboard), substring, timeoutMs);
  }

  async expectDashboardValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.dashboard), value, timeoutMs);
  }

  async expectDashboardEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.dashboard), timeoutMs);
  }

  async expectDashboardDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.dashboard), timeoutMs);
  }

  async expectDashboardChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.dashboard), timeoutMs);
  }

  async expectDashboardUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.dashboard), timeoutMs);
  }

  async expectDashboardFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.dashboard), timeoutMs);
  }

  async expectDashboardCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.dashboard), count, timeoutMs);
  }

  async scrollDashboardIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.dashboard));
  }

  async doubleClickMyWorkspace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ResignationFormPage.L.myWorkspace));
  }

  async longPressMyWorkspace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ResignationFormPage.L.myWorkspace));
  }

  async expectMyWorkspaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.myWorkspace), expected, timeoutMs);
  }

  async expectMyWorkspaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.myWorkspace), substring, timeoutMs);
  }

  async expectMyWorkspaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.myWorkspace), value, timeoutMs);
  }

  async expectMyWorkspaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.myWorkspace), count, timeoutMs);
  }

  async scrollMyWorkspaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.myWorkspace));
  }

  async doubleClickAnnouncement(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ResignationFormPage.L.announcement));
  }

  async longPressAnnouncement(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ResignationFormPage.L.announcement));
  }

  async expectAnnouncementHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.announcement), expected, timeoutMs);
  }

  async expectAnnouncementContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.announcement), substring, timeoutMs);
  }

  async expectAnnouncementValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.announcement), value, timeoutMs);
  }

  async expectAnnouncementEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.announcement), count, timeoutMs);
  }

  async scrollAnnouncementIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.announcement));
  }

  async doubleClickApplyLeave(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ResignationFormPage.L.applyLeave));
  }

  async longPressApplyLeave(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ResignationFormPage.L.applyLeave));
  }

  async expectApplyLeaveHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.applyLeave), expected, timeoutMs);
  }

  async expectApplyLeaveContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.applyLeave), substring, timeoutMs);
  }

  async expectApplyLeaveValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.applyLeave), value, timeoutMs);
  }

  async expectApplyLeaveEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.applyLeave), count, timeoutMs);
  }

  async scrollApplyLeaveIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.applyLeave));
  }

  async doubleClickAttendanceTime(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ResignationFormPage.L.attendanceTime));
  }

  async longPressAttendanceTime(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ResignationFormPage.L.attendanceTime));
  }

  async expectAttendanceTimeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.attendanceTime), expected, timeoutMs);
  }

  async expectAttendanceTimeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.attendanceTime), substring, timeoutMs);
  }

  async expectAttendanceTimeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.attendanceTime), value, timeoutMs);
  }

  async expectAttendanceTimeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.attendanceTime), count, timeoutMs);
  }

  async scrollAttendanceTimeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.attendanceTime));
  }

  async doubleClickCompensationFinance(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ResignationFormPage.L.compensationFinance));
  }

  async longPressCompensationFinance(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ResignationFormPage.L.compensationFinance));
  }

  async expectCompensationFinanceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.compensationFinance), expected, timeoutMs);
  }

  async expectCompensationFinanceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.compensationFinance), substring, timeoutMs);
  }

  async expectCompensationFinanceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.compensationFinance), value, timeoutMs);
  }

  async expectCompensationFinanceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.compensationFinance), count, timeoutMs);
  }

  async scrollCompensationFinanceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.compensationFinance));
  }

  async doubleClickPerformanceReviews(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ResignationFormPage.L.performanceReviews));
  }

  async longPressPerformanceReviews(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ResignationFormPage.L.performanceReviews));
  }

  async expectPerformanceReviewsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.performanceReviews), expected, timeoutMs);
  }

  async expectPerformanceReviewsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.performanceReviews), substring, timeoutMs);
  }

  async expectPerformanceReviewsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.performanceReviews), value, timeoutMs);
  }

  async expectPerformanceReviewsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.performanceReviews), count, timeoutMs);
  }

  async scrollPerformanceReviewsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.performanceReviews));
  }

  async doubleClickResignation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ResignationFormPage.L.resignation));
  }

  async longPressResignation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ResignationFormPage.L.resignation));
  }

  async expectResignationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.resignation), timeoutMs);
  }

  async expectResignationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.resignation), expected, timeoutMs);
  }

  async expectResignationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.resignation), substring, timeoutMs);
  }

  async expectResignationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.resignation), value, timeoutMs);
  }

  async expectResignationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.resignation), timeoutMs);
  }

  async expectResignationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.resignation), timeoutMs);
  }

  async expectResignationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.resignation), timeoutMs);
  }

  async expectResignationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.resignation), timeoutMs);
  }

  async expectResignationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.resignation), timeoutMs);
  }

  async expectResignationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.resignation), count, timeoutMs);
  }

  async scrollResignationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.resignation));
  }

  async doubleClickTeamWorkspace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ResignationFormPage.L.teamWorkspace));
  }

  async longPressTeamWorkspace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ResignationFormPage.L.teamWorkspace));
  }

  async expectTeamWorkspaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.teamWorkspace), expected, timeoutMs);
  }

  async expectTeamWorkspaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.teamWorkspace), substring, timeoutMs);
  }

  async expectTeamWorkspaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.teamWorkspace), value, timeoutMs);
  }

  async expectTeamWorkspaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.teamWorkspace), count, timeoutMs);
  }

  async scrollTeamWorkspaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.teamWorkspace));
  }

  async doubleClickWorkPlace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ResignationFormPage.L.workPlace));
  }

  async longPressWorkPlace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ResignationFormPage.L.workPlace));
  }

  async expectWorkPlaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.workPlace), expected, timeoutMs);
  }

  async expectWorkPlaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.workPlace), substring, timeoutMs);
  }

  async expectWorkPlaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.workPlace), value, timeoutMs);
  }

  async expectWorkPlaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.workPlace), count, timeoutMs);
  }

  async scrollWorkPlaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.workPlace));
  }

  async doubleClickLogout(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ResignationFormPage.L.logout));
  }

  async longPressLogout(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ResignationFormPage.L.logout));
  }

  async expectLogoutHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.logout), timeoutMs);
  }

  async expectLogoutText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.logout), expected, timeoutMs);
  }

  async expectLogoutContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.logout), substring, timeoutMs);
  }

  async expectLogoutValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.logout), value, timeoutMs);
  }

  async expectLogoutEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.logout), timeoutMs);
  }

  async expectLogoutDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.logout), timeoutMs);
  }

  async expectLogoutChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.logout), timeoutMs);
  }

  async expectLogoutUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.logout), timeoutMs);
  }

  async expectLogoutFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.logout), timeoutMs);
  }

  async expectLogoutCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.logout), count, timeoutMs);
  }

  async scrollLogoutIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.logout));
  }

  async doubleClickHideNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ResignationFormPage.L.hideNavigation));
  }

  async longPressHideNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ResignationFormPage.L.hideNavigation));
  }

  async expectHideNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.hideNavigation), expected, timeoutMs);
  }

  async expectHideNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.hideNavigation), substring, timeoutMs);
  }

  async expectHideNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.hideNavigation), value, timeoutMs);
  }

  async expectHideNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.hideNavigation), count, timeoutMs);
  }

  async scrollHideNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.hideNavigation));
  }

  async doubleClickMinifyNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ResignationFormPage.L.minifyNavigation));
  }

  async longPressMinifyNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ResignationFormPage.L.minifyNavigation));
  }

  async expectMinifyNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.minifyNavigation), expected, timeoutMs);
  }

  async expectMinifyNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.minifyNavigation), substring, timeoutMs);
  }

  async expectMinifyNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.minifyNavigation), value, timeoutMs);
  }

  async expectMinifyNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.minifyNavigation), count, timeoutMs);
  }

  async scrollMinifyNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.minifyNavigation));
  }

  async doubleClickLockNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ResignationFormPage.L.lockNavigation));
  }

  async longPressLockNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ResignationFormPage.L.lockNavigation));
  }

  async expectLockNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.lockNavigation), expected, timeoutMs);
  }

  async expectLockNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.lockNavigation), substring, timeoutMs);
  }

  async expectLockNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.lockNavigation), value, timeoutMs);
  }

  async expectLockNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.lockNavigation), count, timeoutMs);
  }

  async scrollLockNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.lockNavigation));
  }

  async doubleClickYouGot0Unread(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ResignationFormPage.L.youGot0Unread));
  }

  async longPressYouGot0Unread(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ResignationFormPage.L.youGot0Unread));
  }

  async expectYouGot0UnreadHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.youGot0Unread), expected, timeoutMs);
  }

  async expectYouGot0UnreadContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.youGot0Unread), substring, timeoutMs);
  }

  async expectYouGot0UnreadValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.youGot0Unread), value, timeoutMs);
  }

  async expectYouGot0UnreadEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.youGot0Unread), count, timeoutMs);
  }

  async scrollYouGot0UnreadIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.youGot0Unread));
  }

  async doubleClickMyApps(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ResignationFormPage.L.myApps));
  }

  async longPressMyApps(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ResignationFormPage.L.myApps));
  }

  async expectMyAppsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.myApps), timeoutMs);
  }

  async expectMyAppsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.myApps), expected, timeoutMs);
  }

  async expectMyAppsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.myApps), substring, timeoutMs);
  }

  async expectMyAppsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.myApps), value, timeoutMs);
  }

  async expectMyAppsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.myApps), timeoutMs);
  }

  async expectMyAppsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.myApps), timeoutMs);
  }

  async expectMyAppsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.myApps), timeoutMs);
  }

  async expectMyAppsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.myApps), timeoutMs);
  }

  async expectMyAppsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.myApps), timeoutMs);
  }

  async expectMyAppsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.myApps), count, timeoutMs);
  }

  async scrollMyAppsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.myApps));
  }

  async doubleClickMyProfile(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ResignationFormPage.L.myProfile));
  }

  async longPressMyProfile(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ResignationFormPage.L.myProfile));
  }

  async expectMyProfileHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.myProfile), expected, timeoutMs);
  }

  async expectMyProfileContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.myProfile), substring, timeoutMs);
  }

  async expectMyProfileValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.myProfile), value, timeoutMs);
  }

  async expectMyProfileEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.myProfile), count, timeoutMs);
  }

  async scrollMyProfileIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.myProfile));
  }

  async doubleClickHome(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ResignationFormPage.L.home));
  }

  async longPressHome(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ResignationFormPage.L.home));
  }

  async expectHomeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.home), timeoutMs);
  }

  async expectHomeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.home), expected, timeoutMs);
  }

  async expectHomeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.home), substring, timeoutMs);
  }

  async expectHomeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.home), value, timeoutMs);
  }

  async expectHomeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.home), timeoutMs);
  }

  async expectHomeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.home), timeoutMs);
  }

  async expectHomeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.home), timeoutMs);
  }

  async expectHomeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.home), timeoutMs);
  }

  async expectHomeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.home), timeoutMs);
  }

  async expectHomeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.home), count, timeoutMs);
  }

  async scrollHomeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.home));
  }

  async doubleClickMyWorkspaceOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ResignationFormPage.L.myWorkspaceOption));
  }

  async longPressMyWorkspaceOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ResignationFormPage.L.myWorkspaceOption));
  }

  async expectMyWorkspaceOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.myWorkspaceOption), expected, timeoutMs);
  }

  async expectMyWorkspaceOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.myWorkspaceOption), substring, timeoutMs);
  }

  async expectMyWorkspaceOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.myWorkspaceOption), value, timeoutMs);
  }

  async expectMyWorkspaceOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.myWorkspaceOption), count, timeoutMs);
  }

  async scrollMyWorkspaceOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.myWorkspaceOption));
  }

  async doubleClickResignationOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ResignationFormPage.L.resignationOption));
  }

  async longPressResignationOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ResignationFormPage.L.resignationOption));
  }

  async expectResignationOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.resignationOption), timeoutMs);
  }

  async expectResignationOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.resignationOption), expected, timeoutMs);
  }

  async expectResignationOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.resignationOption), substring, timeoutMs);
  }

  async expectResignationOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.resignationOption), value, timeoutMs);
  }

  async expectResignationOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.resignationOption), timeoutMs);
  }

  async expectResignationOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.resignationOption), timeoutMs);
  }

  async expectResignationOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.resignationOption), timeoutMs);
  }

  async expectResignationOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.resignationOption), timeoutMs);
  }

  async expectResignationOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.resignationOption), timeoutMs);
  }

  async expectResignationOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.resignationOption), count, timeoutMs);
  }

  async scrollResignationOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.resignationOption));
  }

  async longPressClose(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ResignationFormPage.L.close));
  }

  async expectCloseHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.close), timeoutMs);
  }

  async expectCloseText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.close), expected, timeoutMs);
  }

  async expectCloseContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.close), substring, timeoutMs);
  }

  async expectCloseValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.close), value, timeoutMs);
  }

  async expectCloseEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.close), timeoutMs);
  }

  async expectCloseDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.close), timeoutMs);
  }

  async expectCloseChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.close), timeoutMs);
  }

  async expectCloseUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.close), timeoutMs);
  }

  async expectCloseFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.close), timeoutMs);
  }

  async expectCloseCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.close), count, timeoutMs);
  }

  async scrollCloseIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.close));
  }

  async longPressCloseButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ResignationFormPage.L.closeButton));
  }

  async expectCloseButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.closeButton), expected, timeoutMs);
  }

  async expectCloseButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.closeButton), substring, timeoutMs);
  }

  async expectCloseButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.closeButton), value, timeoutMs);
  }

  async expectCloseButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.closeButton), count, timeoutMs);
  }

  async scrollCloseButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.closeButton));
  }

  async expectResignReasonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.resignReason), timeoutMs);
  }

  async expectResignReasonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.resignReason), expected, timeoutMs);
  }

  async expectResignReasonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.resignReason), substring, timeoutMs);
  }

  async expectResignReasonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.resignReason), value, timeoutMs);
  }

  async expectResignReasonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.resignReason), timeoutMs);
  }

  async expectResignReasonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.resignReason), timeoutMs);
  }

  async expectResignReasonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.resignReason), timeoutMs);
  }

  async expectResignReasonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.resignReason), timeoutMs);
  }

  async expectResignReasonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.resignReason), timeoutMs);
  }

  async expectResignReasonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.resignReason), count, timeoutMs);
  }

  async scrollResignReasonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.resignReason));
  }

  async doubleClickSelectTypeOfReason(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ResignationFormPage.L.selectTypeOfReason));
  }

  async longPressSelectTypeOfReason(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ResignationFormPage.L.selectTypeOfReason));
  }

  async expectSelectTypeOfReasonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.selectTypeOfReason), timeoutMs);
  }

  async expectSelectTypeOfReasonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.selectTypeOfReason), expected, timeoutMs);
  }

  async expectSelectTypeOfReasonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.selectTypeOfReason), substring, timeoutMs);
  }

  async expectSelectTypeOfReasonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.selectTypeOfReason), value, timeoutMs);
  }

  async expectSelectTypeOfReasonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.selectTypeOfReason), timeoutMs);
  }

  async expectSelectTypeOfReasonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.selectTypeOfReason), timeoutMs);
  }

  async expectSelectTypeOfReasonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.selectTypeOfReason), timeoutMs);
  }

  async expectSelectTypeOfReasonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.selectTypeOfReason), timeoutMs);
  }

  async expectSelectTypeOfReasonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.selectTypeOfReason), timeoutMs);
  }

  async expectSelectTypeOfReasonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.selectTypeOfReason), count, timeoutMs);
  }

  async scrollSelectTypeOfReasonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.selectTypeOfReason));
  }

  async doubleClickSelectTypeOfReasonSelectTypeOfReason(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ResignationFormPage.L.selectTypeOfReasonSelectTypeOfReason));
  }

  async longPressSelectTypeOfReasonSelectTypeOfReason(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ResignationFormPage.L.selectTypeOfReasonSelectTypeOfReason));
  }

  async expectSelectTypeOfReasonSelectTypeOfReasonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.selectTypeOfReasonSelectTypeOfReason), timeoutMs);
  }

  async expectSelectTypeOfReasonSelectTypeOfReasonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.selectTypeOfReasonSelectTypeOfReason), expected, timeoutMs);
  }

  async expectSelectTypeOfReasonSelectTypeOfReasonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.selectTypeOfReasonSelectTypeOfReason), substring, timeoutMs);
  }

  async expectSelectTypeOfReasonSelectTypeOfReasonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.selectTypeOfReasonSelectTypeOfReason), value, timeoutMs);
  }

  async expectSelectTypeOfReasonSelectTypeOfReasonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.selectTypeOfReasonSelectTypeOfReason), timeoutMs);
  }

  async expectSelectTypeOfReasonSelectTypeOfReasonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.selectTypeOfReasonSelectTypeOfReason), timeoutMs);
  }

  async expectSelectTypeOfReasonSelectTypeOfReasonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.selectTypeOfReasonSelectTypeOfReason), timeoutMs);
  }

  async expectSelectTypeOfReasonSelectTypeOfReasonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.selectTypeOfReasonSelectTypeOfReason), timeoutMs);
  }

  async expectSelectTypeOfReasonSelectTypeOfReasonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.selectTypeOfReasonSelectTypeOfReason), timeoutMs);
  }

  async expectSelectTypeOfReasonSelectTypeOfReasonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.selectTypeOfReasonSelectTypeOfReason), count, timeoutMs);
  }

  async scrollSelectTypeOfReasonSelectTypeOfReasonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.selectTypeOfReasonSelectTypeOfReason));
  }

  async typeTextLastWorkingDate(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, ResignationFormPage.L.lastWorkingDate), value);
  }

  async expectLastWorkingDateHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.lastWorkingDate), timeoutMs);
  }

  async expectLastWorkingDateText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.lastWorkingDate), expected, timeoutMs);
  }

  async expectLastWorkingDateContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.lastWorkingDate), substring, timeoutMs);
  }

  async expectLastWorkingDateValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.lastWorkingDate), value, timeoutMs);
  }

  async expectLastWorkingDateEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.lastWorkingDate), timeoutMs);
  }

  async expectLastWorkingDateDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.lastWorkingDate), timeoutMs);
  }

  async expectLastWorkingDateChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.lastWorkingDate), timeoutMs);
  }

  async expectLastWorkingDateUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.lastWorkingDate), timeoutMs);
  }

  async expectLastWorkingDateFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.lastWorkingDate), timeoutMs);
  }

  async expectLastWorkingDateCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.lastWorkingDate), count, timeoutMs);
  }

  async scrollLastWorkingDateIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.lastWorkingDate));
  }

  async doubleClickAttachment(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ResignationFormPage.L.attachment));
  }

  async longPressAttachment(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ResignationFormPage.L.attachment));
  }

  async expectAttachmentHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.attachment), timeoutMs);
  }

  async expectAttachmentText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.attachment), expected, timeoutMs);
  }

  async expectAttachmentContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.attachment), substring, timeoutMs);
  }

  async expectAttachmentValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.attachment), value, timeoutMs);
  }

  async expectAttachmentEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.attachment), timeoutMs);
  }

  async expectAttachmentDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.attachment), timeoutMs);
  }

  async expectAttachmentChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.attachment), timeoutMs);
  }

  async expectAttachmentUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.attachment), timeoutMs);
  }

  async expectAttachmentFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.attachment), timeoutMs);
  }

  async expectAttachmentCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.attachment), count, timeoutMs);
  }

  async scrollAttachmentIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.attachment));
  }

  async typeTextReason(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, ResignationFormPage.L.reason), value);
  }

  async expectReasonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.reason), timeoutMs);
  }

  async expectReasonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.reason), expected, timeoutMs);
  }

  async expectReasonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.reason), substring, timeoutMs);
  }

  async expectReasonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.reason), value, timeoutMs);
  }

  async expectReasonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.reason), timeoutMs);
  }

  async expectReasonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.reason), timeoutMs);
  }

  async expectReasonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.reason), timeoutMs);
  }

  async expectReasonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.reason), timeoutMs);
  }

  async expectReasonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.reason), timeoutMs);
  }

  async expectReasonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.reason), count, timeoutMs);
  }

  async scrollReasonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.reason));
  }

  async doubleClickResignationPolicy(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ResignationFormPage.L.resignationPolicy));
  }

  async longPressResignationPolicy(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ResignationFormPage.L.resignationPolicy));
  }

  async expectResignationPolicyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.resignationPolicy), timeoutMs);
  }

  async expectResignationPolicyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.resignationPolicy), expected, timeoutMs);
  }

  async expectResignationPolicyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.resignationPolicy), substring, timeoutMs);
  }

  async expectResignationPolicyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.resignationPolicy), value, timeoutMs);
  }

  async expectResignationPolicyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.resignationPolicy), timeoutMs);
  }

  async expectResignationPolicyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.resignationPolicy), timeoutMs);
  }

  async expectResignationPolicyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.resignationPolicy), timeoutMs);
  }

  async expectResignationPolicyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.resignationPolicy), timeoutMs);
  }

  async expectResignationPolicyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.resignationPolicy), timeoutMs);
  }

  async expectResignationPolicyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.resignationPolicy), count, timeoutMs);
  }

  async scrollResignationPolicyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.resignationPolicy));
  }

  async longPressCancel(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ResignationFormPage.L.cancel));
  }

  async expectCancelHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.cancel), timeoutMs);
  }

  async expectCancelText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.cancel), expected, timeoutMs);
  }

  async expectCancelContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.cancel), substring, timeoutMs);
  }

  async expectCancelValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.cancel), value, timeoutMs);
  }

  async expectCancelEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.cancel), timeoutMs);
  }

  async expectCancelDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.cancel), timeoutMs);
  }

  async expectCancelChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.cancel), timeoutMs);
  }

  async expectCancelUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.cancel), timeoutMs);
  }

  async expectCancelFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.cancel), timeoutMs);
  }

  async expectCancelCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.cancel), count, timeoutMs);
  }

  async scrollCancelIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.cancel));
  }

  async longPressSubmit(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ResignationFormPage.L.submit));
  }

  async expectSubmitHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.submit), timeoutMs);
  }

  async expectSubmitText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.submit), expected, timeoutMs);
  }

  async expectSubmitContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.submit), substring, timeoutMs);
  }

  async expectSubmitValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.submit), value, timeoutMs);
  }

  async expectSubmitEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.submit), timeoutMs);
  }

  async expectSubmitDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.submit), timeoutMs);
  }

  async expectSubmitChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.submit), timeoutMs);
  }

  async expectSubmitUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.submit), timeoutMs);
  }

  async expectSubmitFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.submit), timeoutMs);
  }

  async expectSubmitCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.submit), count, timeoutMs);
  }

  async scrollSubmitIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.submit));
  }

  async doubleClickBreezingMinds(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, ResignationFormPage.L.breezingMinds));
  }

  async longPressBreezingMinds(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, ResignationFormPage.L.breezingMinds));
  }

  async expectBreezingMindsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, ResignationFormPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, ResignationFormPage.L.breezingMinds), expected, timeoutMs);
  }

  async expectBreezingMindsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, ResignationFormPage.L.breezingMinds), substring, timeoutMs);
  }

  async expectBreezingMindsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, ResignationFormPage.L.breezingMinds), value, timeoutMs);
  }

  async expectBreezingMindsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, ResignationFormPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, ResignationFormPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, ResignationFormPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, ResignationFormPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, ResignationFormPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, ResignationFormPage.L.breezingMinds), count, timeoutMs);
  }

  async scrollBreezingMindsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, ResignationFormPage.L.breezingMinds));
  }

}

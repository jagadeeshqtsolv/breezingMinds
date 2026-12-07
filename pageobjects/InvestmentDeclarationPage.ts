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

export class InvestmentDeclarationPage {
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
    investmentDeclarationOption: { strategy: 'role' as const, value: 'Investment Declaration', role: 'option', actionKind: 'generic' as const },
    youHaveSelectedThe: { strategy: 'role' as const, value: 'You have selected the New Tax Regime. Investment', role: 'heading', level: 3, actionKind: 'text' as const },
    close: { strategy: 'role' as const, value: '×', role: 'button', actionKind: 'button' as const },
    closeButton: { strategy: 'role' as const, value: '×', role: 'button', actionKind: 'button' as const },
    breezingMinds: { strategy: 'role' as const, value: 'ESS', role: 'link', actionKind: 'link' as const },
  } as const;

  constructor(private readonly page: Page) {}

  async clickEmployeeSelfService(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.employeeSelfService));
  }

  async expectEmployeeSelfServiceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InvestmentDeclarationPage.L.employeeSelfService), timeoutMs, soft);
  }

  async clickJagadeeshMLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.jagadeeshMLink));
  }

  async expectJagadeeshMLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InvestmentDeclarationPage.L.jagadeeshMLink), timeoutMs, soft);
  }

  async clickCover(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.cover));
  }

  async expectCoverVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InvestmentDeclarationPage.L.cover), timeoutMs, soft);
  }

  async clickDashboard(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.dashboard));
  }

  async expectDashboardVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InvestmentDeclarationPage.L.dashboard), timeoutMs, soft);
  }

  async clickMyWorkspace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.myWorkspace));
  }

  async expectMyWorkspaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InvestmentDeclarationPage.L.myWorkspace), timeoutMs, soft);
  }

  async clickAnnouncement(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.announcement));
  }

  async expectAnnouncementVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InvestmentDeclarationPage.L.announcement), timeoutMs, soft);
  }

  async clickApplyLeave(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.applyLeave));
  }

  async expectApplyLeaveVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InvestmentDeclarationPage.L.applyLeave), timeoutMs, soft);
  }

  async clickAttendanceTime(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.attendanceTime));
  }

  async expectAttendanceTimeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InvestmentDeclarationPage.L.attendanceTime), timeoutMs, soft);
  }

  async clickCompensationFinance(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.compensationFinance));
  }

  async expectCompensationFinanceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InvestmentDeclarationPage.L.compensationFinance), timeoutMs, soft);
  }

  async clickDownloadDocuments(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.downloadDocuments));
  }

  async expectDownloadDocumentsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InvestmentDeclarationPage.L.downloadDocuments), timeoutMs, soft);
  }

  async clickExpensesClaims(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.expensesClaims));
  }

  async expectExpensesClaimsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InvestmentDeclarationPage.L.expensesClaims), timeoutMs, soft);
  }

  async clickFlexiBenefitPlan(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.flexiBenefitPlan));
  }

  async expectFlexiBenefitPlanVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InvestmentDeclarationPage.L.flexiBenefitPlan), timeoutMs, soft);
  }

  async clickInvestmentDeclaration(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.investmentDeclaration));
  }

  async expectInvestmentDeclarationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InvestmentDeclarationPage.L.investmentDeclaration), timeoutMs, soft);
  }

  async clickPerformanceReviews(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.performanceReviews));
  }

  async expectPerformanceReviewsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InvestmentDeclarationPage.L.performanceReviews), timeoutMs, soft);
  }

  async clickResignation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.resignation));
  }

  async expectResignationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InvestmentDeclarationPage.L.resignation), timeoutMs, soft);
  }

  async clickTeamWorkspace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.teamWorkspace));
  }

  async expectTeamWorkspaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InvestmentDeclarationPage.L.teamWorkspace), timeoutMs, soft);
  }

  async clickWorkPlace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.workPlace));
  }

  async expectWorkPlaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InvestmentDeclarationPage.L.workPlace), timeoutMs, soft);
  }

  async clickLogout(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.logout));
  }

  async expectLogoutVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InvestmentDeclarationPage.L.logout), timeoutMs, soft);
  }

  async clickHideNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.hideNavigation));
  }

  async expectHideNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InvestmentDeclarationPage.L.hideNavigation), timeoutMs, soft);
  }

  async clickMinifyNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.minifyNavigation));
  }

  async expectMinifyNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InvestmentDeclarationPage.L.minifyNavigation), timeoutMs, soft);
  }

  async clickLockNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.lockNavigation));
  }

  async expectLockNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InvestmentDeclarationPage.L.lockNavigation), timeoutMs, soft);
  }

  async clickYouGot0Unread(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.youGot0Unread));
  }

  async expectYouGot0UnreadVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InvestmentDeclarationPage.L.youGot0Unread), timeoutMs, soft);
  }

  async clickMyApps(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.myApps));
  }

  async expectMyAppsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InvestmentDeclarationPage.L.myApps), timeoutMs, soft);
  }

  async clickMyProfile(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.myProfile));
  }

  async expectMyProfileVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InvestmentDeclarationPage.L.myProfile), timeoutMs, soft);
  }

  async clickHome(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.home));
  }

  async expectHomeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InvestmentDeclarationPage.L.home), timeoutMs, soft);
  }

  async clickMyWorkspaceOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.myWorkspaceOption));
  }

  async expectMyWorkspaceOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InvestmentDeclarationPage.L.myWorkspaceOption), timeoutMs, soft);
  }

  async clickCompensationFinanceOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.compensationFinanceOption));
  }

  async expectCompensationFinanceOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InvestmentDeclarationPage.L.compensationFinanceOption), timeoutMs, soft);
  }

  async clickInvestmentDeclarationOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.investmentDeclarationOption));
  }

  async expectInvestmentDeclarationOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InvestmentDeclarationPage.L.investmentDeclarationOption), timeoutMs, soft);
  }

  async getInnerTextYouHaveSelectedThe(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.youHaveSelectedThe));
  }

  async expectYouHaveSelectedTheVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InvestmentDeclarationPage.L.youHaveSelectedThe), timeoutMs, soft);
  }

  async clickClose(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.close));
  }

  async doubleClickClose(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.close));
  }

  async expectCloseVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InvestmentDeclarationPage.L.close), timeoutMs, soft);
  }

  async clickCloseButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.closeButton));
  }

  async doubleClickCloseButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.closeButton));
  }

  async expectCloseButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InvestmentDeclarationPage.L.closeButton), timeoutMs, soft);
  }

  async clickBreezingMinds(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.breezingMinds));
  }

  async expectBreezingMindsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, InvestmentDeclarationPage.L.breezingMinds), timeoutMs, soft);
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
    await expectPageTitle(this.page, 'Investment - BreezingMinds ESS', timeoutMs);
  }

  async performLogout(): Promise<void> {
    await this.clickLogout();
  }


  async doubleClickEmployeeSelfService(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.employeeSelfService));
  }

  async longPressEmployeeSelfService(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.employeeSelfService));
  }

  async expectEmployeeSelfServiceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, InvestmentDeclarationPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, InvestmentDeclarationPage.L.employeeSelfService), expected, timeoutMs);
  }

  async expectEmployeeSelfServiceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, InvestmentDeclarationPage.L.employeeSelfService), substring, timeoutMs);
  }

  async expectEmployeeSelfServiceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InvestmentDeclarationPage.L.employeeSelfService), value, timeoutMs);
  }

  async expectEmployeeSelfServiceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, InvestmentDeclarationPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, InvestmentDeclarationPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InvestmentDeclarationPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InvestmentDeclarationPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InvestmentDeclarationPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InvestmentDeclarationPage.L.employeeSelfService), count, timeoutMs);
  }

  async scrollEmployeeSelfServiceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.employeeSelfService));
  }

  async doubleClickJagadeeshMLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.jagadeeshMLink));
  }

  async longPressJagadeeshMLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.jagadeeshMLink));
  }

  async expectJagadeeshMLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, InvestmentDeclarationPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, InvestmentDeclarationPage.L.jagadeeshMLink), expected, timeoutMs);
  }

  async expectJagadeeshMLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, InvestmentDeclarationPage.L.jagadeeshMLink), substring, timeoutMs);
  }

  async expectJagadeeshMLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InvestmentDeclarationPage.L.jagadeeshMLink), value, timeoutMs);
  }

  async expectJagadeeshMLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, InvestmentDeclarationPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, InvestmentDeclarationPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InvestmentDeclarationPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InvestmentDeclarationPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InvestmentDeclarationPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InvestmentDeclarationPage.L.jagadeeshMLink), count, timeoutMs);
  }

  async scrollJagadeeshMLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.jagadeeshMLink));
  }

  async doubleClickCover(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.cover));
  }

  async longPressCover(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.cover));
  }

  async expectCoverHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, InvestmentDeclarationPage.L.cover), timeoutMs);
  }

  async expectCoverText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, InvestmentDeclarationPage.L.cover), expected, timeoutMs);
  }

  async expectCoverContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, InvestmentDeclarationPage.L.cover), substring, timeoutMs);
  }

  async expectCoverValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InvestmentDeclarationPage.L.cover), value, timeoutMs);
  }

  async expectCoverEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, InvestmentDeclarationPage.L.cover), timeoutMs);
  }

  async expectCoverDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, InvestmentDeclarationPage.L.cover), timeoutMs);
  }

  async expectCoverChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InvestmentDeclarationPage.L.cover), timeoutMs);
  }

  async expectCoverUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InvestmentDeclarationPage.L.cover), timeoutMs);
  }

  async expectCoverFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InvestmentDeclarationPage.L.cover), timeoutMs);
  }

  async expectCoverCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InvestmentDeclarationPage.L.cover), count, timeoutMs);
  }

  async scrollCoverIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.cover));
  }

  async doubleClickDashboard(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.dashboard));
  }

  async longPressDashboard(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.dashboard));
  }

  async expectDashboardHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, InvestmentDeclarationPage.L.dashboard), timeoutMs);
  }

  async expectDashboardText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, InvestmentDeclarationPage.L.dashboard), expected, timeoutMs);
  }

  async expectDashboardContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, InvestmentDeclarationPage.L.dashboard), substring, timeoutMs);
  }

  async expectDashboardValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InvestmentDeclarationPage.L.dashboard), value, timeoutMs);
  }

  async expectDashboardEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, InvestmentDeclarationPage.L.dashboard), timeoutMs);
  }

  async expectDashboardDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, InvestmentDeclarationPage.L.dashboard), timeoutMs);
  }

  async expectDashboardChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InvestmentDeclarationPage.L.dashboard), timeoutMs);
  }

  async expectDashboardUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InvestmentDeclarationPage.L.dashboard), timeoutMs);
  }

  async expectDashboardFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InvestmentDeclarationPage.L.dashboard), timeoutMs);
  }

  async expectDashboardCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InvestmentDeclarationPage.L.dashboard), count, timeoutMs);
  }

  async scrollDashboardIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.dashboard));
  }

  async doubleClickMyWorkspace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.myWorkspace));
  }

  async longPressMyWorkspace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.myWorkspace));
  }

  async expectMyWorkspaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, InvestmentDeclarationPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, InvestmentDeclarationPage.L.myWorkspace), expected, timeoutMs);
  }

  async expectMyWorkspaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, InvestmentDeclarationPage.L.myWorkspace), substring, timeoutMs);
  }

  async expectMyWorkspaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InvestmentDeclarationPage.L.myWorkspace), value, timeoutMs);
  }

  async expectMyWorkspaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, InvestmentDeclarationPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, InvestmentDeclarationPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InvestmentDeclarationPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InvestmentDeclarationPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InvestmentDeclarationPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InvestmentDeclarationPage.L.myWorkspace), count, timeoutMs);
  }

  async scrollMyWorkspaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.myWorkspace));
  }

  async doubleClickAnnouncement(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.announcement));
  }

  async longPressAnnouncement(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.announcement));
  }

  async expectAnnouncementHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, InvestmentDeclarationPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, InvestmentDeclarationPage.L.announcement), expected, timeoutMs);
  }

  async expectAnnouncementContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, InvestmentDeclarationPage.L.announcement), substring, timeoutMs);
  }

  async expectAnnouncementValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InvestmentDeclarationPage.L.announcement), value, timeoutMs);
  }

  async expectAnnouncementEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, InvestmentDeclarationPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, InvestmentDeclarationPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InvestmentDeclarationPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InvestmentDeclarationPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InvestmentDeclarationPage.L.announcement), timeoutMs);
  }

  async expectAnnouncementCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InvestmentDeclarationPage.L.announcement), count, timeoutMs);
  }

  async scrollAnnouncementIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.announcement));
  }

  async doubleClickApplyLeave(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.applyLeave));
  }

  async longPressApplyLeave(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.applyLeave));
  }

  async expectApplyLeaveHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, InvestmentDeclarationPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, InvestmentDeclarationPage.L.applyLeave), expected, timeoutMs);
  }

  async expectApplyLeaveContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, InvestmentDeclarationPage.L.applyLeave), substring, timeoutMs);
  }

  async expectApplyLeaveValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InvestmentDeclarationPage.L.applyLeave), value, timeoutMs);
  }

  async expectApplyLeaveEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, InvestmentDeclarationPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, InvestmentDeclarationPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InvestmentDeclarationPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InvestmentDeclarationPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InvestmentDeclarationPage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InvestmentDeclarationPage.L.applyLeave), count, timeoutMs);
  }

  async scrollApplyLeaveIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.applyLeave));
  }

  async doubleClickAttendanceTime(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.attendanceTime));
  }

  async longPressAttendanceTime(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.attendanceTime));
  }

  async expectAttendanceTimeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, InvestmentDeclarationPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, InvestmentDeclarationPage.L.attendanceTime), expected, timeoutMs);
  }

  async expectAttendanceTimeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, InvestmentDeclarationPage.L.attendanceTime), substring, timeoutMs);
  }

  async expectAttendanceTimeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InvestmentDeclarationPage.L.attendanceTime), value, timeoutMs);
  }

  async expectAttendanceTimeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, InvestmentDeclarationPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, InvestmentDeclarationPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InvestmentDeclarationPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InvestmentDeclarationPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InvestmentDeclarationPage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InvestmentDeclarationPage.L.attendanceTime), count, timeoutMs);
  }

  async scrollAttendanceTimeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.attendanceTime));
  }

  async doubleClickCompensationFinance(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.compensationFinance));
  }

  async longPressCompensationFinance(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.compensationFinance));
  }

  async expectCompensationFinanceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, InvestmentDeclarationPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, InvestmentDeclarationPage.L.compensationFinance), expected, timeoutMs);
  }

  async expectCompensationFinanceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, InvestmentDeclarationPage.L.compensationFinance), substring, timeoutMs);
  }

  async expectCompensationFinanceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InvestmentDeclarationPage.L.compensationFinance), value, timeoutMs);
  }

  async expectCompensationFinanceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, InvestmentDeclarationPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, InvestmentDeclarationPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InvestmentDeclarationPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InvestmentDeclarationPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InvestmentDeclarationPage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InvestmentDeclarationPage.L.compensationFinance), count, timeoutMs);
  }

  async scrollCompensationFinanceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.compensationFinance));
  }

  async doubleClickDownloadDocuments(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.downloadDocuments));
  }

  async longPressDownloadDocuments(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.downloadDocuments));
  }

  async expectDownloadDocumentsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, InvestmentDeclarationPage.L.downloadDocuments), timeoutMs);
  }

  async expectDownloadDocumentsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, InvestmentDeclarationPage.L.downloadDocuments), expected, timeoutMs);
  }

  async expectDownloadDocumentsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, InvestmentDeclarationPage.L.downloadDocuments), substring, timeoutMs);
  }

  async expectDownloadDocumentsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InvestmentDeclarationPage.L.downloadDocuments), value, timeoutMs);
  }

  async expectDownloadDocumentsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, InvestmentDeclarationPage.L.downloadDocuments), timeoutMs);
  }

  async expectDownloadDocumentsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, InvestmentDeclarationPage.L.downloadDocuments), timeoutMs);
  }

  async expectDownloadDocumentsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InvestmentDeclarationPage.L.downloadDocuments), timeoutMs);
  }

  async expectDownloadDocumentsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InvestmentDeclarationPage.L.downloadDocuments), timeoutMs);
  }

  async expectDownloadDocumentsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InvestmentDeclarationPage.L.downloadDocuments), timeoutMs);
  }

  async expectDownloadDocumentsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InvestmentDeclarationPage.L.downloadDocuments), count, timeoutMs);
  }

  async scrollDownloadDocumentsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.downloadDocuments));
  }

  async doubleClickExpensesClaims(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.expensesClaims));
  }

  async longPressExpensesClaims(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.expensesClaims));
  }

  async expectExpensesClaimsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, InvestmentDeclarationPage.L.expensesClaims), timeoutMs);
  }

  async expectExpensesClaimsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, InvestmentDeclarationPage.L.expensesClaims), expected, timeoutMs);
  }

  async expectExpensesClaimsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, InvestmentDeclarationPage.L.expensesClaims), substring, timeoutMs);
  }

  async expectExpensesClaimsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InvestmentDeclarationPage.L.expensesClaims), value, timeoutMs);
  }

  async expectExpensesClaimsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, InvestmentDeclarationPage.L.expensesClaims), timeoutMs);
  }

  async expectExpensesClaimsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, InvestmentDeclarationPage.L.expensesClaims), timeoutMs);
  }

  async expectExpensesClaimsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InvestmentDeclarationPage.L.expensesClaims), timeoutMs);
  }

  async expectExpensesClaimsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InvestmentDeclarationPage.L.expensesClaims), timeoutMs);
  }

  async expectExpensesClaimsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InvestmentDeclarationPage.L.expensesClaims), timeoutMs);
  }

  async expectExpensesClaimsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InvestmentDeclarationPage.L.expensesClaims), count, timeoutMs);
  }

  async scrollExpensesClaimsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.expensesClaims));
  }

  async doubleClickFlexiBenefitPlan(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.flexiBenefitPlan));
  }

  async longPressFlexiBenefitPlan(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.flexiBenefitPlan));
  }

  async expectFlexiBenefitPlanHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, InvestmentDeclarationPage.L.flexiBenefitPlan), timeoutMs);
  }

  async expectFlexiBenefitPlanText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, InvestmentDeclarationPage.L.flexiBenefitPlan), expected, timeoutMs);
  }

  async expectFlexiBenefitPlanContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, InvestmentDeclarationPage.L.flexiBenefitPlan), substring, timeoutMs);
  }

  async expectFlexiBenefitPlanValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InvestmentDeclarationPage.L.flexiBenefitPlan), value, timeoutMs);
  }

  async expectFlexiBenefitPlanEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, InvestmentDeclarationPage.L.flexiBenefitPlan), timeoutMs);
  }

  async expectFlexiBenefitPlanDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, InvestmentDeclarationPage.L.flexiBenefitPlan), timeoutMs);
  }

  async expectFlexiBenefitPlanChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InvestmentDeclarationPage.L.flexiBenefitPlan), timeoutMs);
  }

  async expectFlexiBenefitPlanUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InvestmentDeclarationPage.L.flexiBenefitPlan), timeoutMs);
  }

  async expectFlexiBenefitPlanFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InvestmentDeclarationPage.L.flexiBenefitPlan), timeoutMs);
  }

  async expectFlexiBenefitPlanCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InvestmentDeclarationPage.L.flexiBenefitPlan), count, timeoutMs);
  }

  async scrollFlexiBenefitPlanIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.flexiBenefitPlan));
  }

  async doubleClickInvestmentDeclaration(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.investmentDeclaration));
  }

  async longPressInvestmentDeclaration(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.investmentDeclaration));
  }

  async expectInvestmentDeclarationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, InvestmentDeclarationPage.L.investmentDeclaration), timeoutMs);
  }

  async expectInvestmentDeclarationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, InvestmentDeclarationPage.L.investmentDeclaration), expected, timeoutMs);
  }

  async expectInvestmentDeclarationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, InvestmentDeclarationPage.L.investmentDeclaration), substring, timeoutMs);
  }

  async expectInvestmentDeclarationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InvestmentDeclarationPage.L.investmentDeclaration), value, timeoutMs);
  }

  async expectInvestmentDeclarationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, InvestmentDeclarationPage.L.investmentDeclaration), timeoutMs);
  }

  async expectInvestmentDeclarationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, InvestmentDeclarationPage.L.investmentDeclaration), timeoutMs);
  }

  async expectInvestmentDeclarationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InvestmentDeclarationPage.L.investmentDeclaration), timeoutMs);
  }

  async expectInvestmentDeclarationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InvestmentDeclarationPage.L.investmentDeclaration), timeoutMs);
  }

  async expectInvestmentDeclarationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InvestmentDeclarationPage.L.investmentDeclaration), timeoutMs);
  }

  async expectInvestmentDeclarationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InvestmentDeclarationPage.L.investmentDeclaration), count, timeoutMs);
  }

  async scrollInvestmentDeclarationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.investmentDeclaration));
  }

  async doubleClickPerformanceReviews(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.performanceReviews));
  }

  async longPressPerformanceReviews(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.performanceReviews));
  }

  async expectPerformanceReviewsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, InvestmentDeclarationPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, InvestmentDeclarationPage.L.performanceReviews), expected, timeoutMs);
  }

  async expectPerformanceReviewsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, InvestmentDeclarationPage.L.performanceReviews), substring, timeoutMs);
  }

  async expectPerformanceReviewsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InvestmentDeclarationPage.L.performanceReviews), value, timeoutMs);
  }

  async expectPerformanceReviewsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, InvestmentDeclarationPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, InvestmentDeclarationPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InvestmentDeclarationPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InvestmentDeclarationPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InvestmentDeclarationPage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InvestmentDeclarationPage.L.performanceReviews), count, timeoutMs);
  }

  async scrollPerformanceReviewsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.performanceReviews));
  }

  async doubleClickResignation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.resignation));
  }

  async longPressResignation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.resignation));
  }

  async expectResignationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, InvestmentDeclarationPage.L.resignation), timeoutMs);
  }

  async expectResignationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, InvestmentDeclarationPage.L.resignation), expected, timeoutMs);
  }

  async expectResignationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, InvestmentDeclarationPage.L.resignation), substring, timeoutMs);
  }

  async expectResignationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InvestmentDeclarationPage.L.resignation), value, timeoutMs);
  }

  async expectResignationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, InvestmentDeclarationPage.L.resignation), timeoutMs);
  }

  async expectResignationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, InvestmentDeclarationPage.L.resignation), timeoutMs);
  }

  async expectResignationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InvestmentDeclarationPage.L.resignation), timeoutMs);
  }

  async expectResignationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InvestmentDeclarationPage.L.resignation), timeoutMs);
  }

  async expectResignationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InvestmentDeclarationPage.L.resignation), timeoutMs);
  }

  async expectResignationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InvestmentDeclarationPage.L.resignation), count, timeoutMs);
  }

  async scrollResignationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.resignation));
  }

  async doubleClickTeamWorkspace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.teamWorkspace));
  }

  async longPressTeamWorkspace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.teamWorkspace));
  }

  async expectTeamWorkspaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, InvestmentDeclarationPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, InvestmentDeclarationPage.L.teamWorkspace), expected, timeoutMs);
  }

  async expectTeamWorkspaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, InvestmentDeclarationPage.L.teamWorkspace), substring, timeoutMs);
  }

  async expectTeamWorkspaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InvestmentDeclarationPage.L.teamWorkspace), value, timeoutMs);
  }

  async expectTeamWorkspaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, InvestmentDeclarationPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, InvestmentDeclarationPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InvestmentDeclarationPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InvestmentDeclarationPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InvestmentDeclarationPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InvestmentDeclarationPage.L.teamWorkspace), count, timeoutMs);
  }

  async scrollTeamWorkspaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.teamWorkspace));
  }

  async doubleClickWorkPlace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.workPlace));
  }

  async longPressWorkPlace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.workPlace));
  }

  async expectWorkPlaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, InvestmentDeclarationPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, InvestmentDeclarationPage.L.workPlace), expected, timeoutMs);
  }

  async expectWorkPlaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, InvestmentDeclarationPage.L.workPlace), substring, timeoutMs);
  }

  async expectWorkPlaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InvestmentDeclarationPage.L.workPlace), value, timeoutMs);
  }

  async expectWorkPlaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, InvestmentDeclarationPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, InvestmentDeclarationPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InvestmentDeclarationPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InvestmentDeclarationPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InvestmentDeclarationPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InvestmentDeclarationPage.L.workPlace), count, timeoutMs);
  }

  async scrollWorkPlaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.workPlace));
  }

  async doubleClickLogout(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.logout));
  }

  async longPressLogout(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.logout));
  }

  async expectLogoutHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, InvestmentDeclarationPage.L.logout), timeoutMs);
  }

  async expectLogoutText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, InvestmentDeclarationPage.L.logout), expected, timeoutMs);
  }

  async expectLogoutContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, InvestmentDeclarationPage.L.logout), substring, timeoutMs);
  }

  async expectLogoutValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InvestmentDeclarationPage.L.logout), value, timeoutMs);
  }

  async expectLogoutEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, InvestmentDeclarationPage.L.logout), timeoutMs);
  }

  async expectLogoutDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, InvestmentDeclarationPage.L.logout), timeoutMs);
  }

  async expectLogoutChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InvestmentDeclarationPage.L.logout), timeoutMs);
  }

  async expectLogoutUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InvestmentDeclarationPage.L.logout), timeoutMs);
  }

  async expectLogoutFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InvestmentDeclarationPage.L.logout), timeoutMs);
  }

  async expectLogoutCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InvestmentDeclarationPage.L.logout), count, timeoutMs);
  }

  async scrollLogoutIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.logout));
  }

  async doubleClickHideNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.hideNavigation));
  }

  async longPressHideNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.hideNavigation));
  }

  async expectHideNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, InvestmentDeclarationPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, InvestmentDeclarationPage.L.hideNavigation), expected, timeoutMs);
  }

  async expectHideNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, InvestmentDeclarationPage.L.hideNavigation), substring, timeoutMs);
  }

  async expectHideNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InvestmentDeclarationPage.L.hideNavigation), value, timeoutMs);
  }

  async expectHideNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, InvestmentDeclarationPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, InvestmentDeclarationPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InvestmentDeclarationPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InvestmentDeclarationPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InvestmentDeclarationPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InvestmentDeclarationPage.L.hideNavigation), count, timeoutMs);
  }

  async scrollHideNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.hideNavigation));
  }

  async doubleClickMinifyNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.minifyNavigation));
  }

  async longPressMinifyNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.minifyNavigation));
  }

  async expectMinifyNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, InvestmentDeclarationPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, InvestmentDeclarationPage.L.minifyNavigation), expected, timeoutMs);
  }

  async expectMinifyNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, InvestmentDeclarationPage.L.minifyNavigation), substring, timeoutMs);
  }

  async expectMinifyNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InvestmentDeclarationPage.L.minifyNavigation), value, timeoutMs);
  }

  async expectMinifyNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, InvestmentDeclarationPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, InvestmentDeclarationPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InvestmentDeclarationPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InvestmentDeclarationPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InvestmentDeclarationPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InvestmentDeclarationPage.L.minifyNavigation), count, timeoutMs);
  }

  async scrollMinifyNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.minifyNavigation));
  }

  async doubleClickLockNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.lockNavigation));
  }

  async longPressLockNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.lockNavigation));
  }

  async expectLockNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, InvestmentDeclarationPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, InvestmentDeclarationPage.L.lockNavigation), expected, timeoutMs);
  }

  async expectLockNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, InvestmentDeclarationPage.L.lockNavigation), substring, timeoutMs);
  }

  async expectLockNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InvestmentDeclarationPage.L.lockNavigation), value, timeoutMs);
  }

  async expectLockNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, InvestmentDeclarationPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, InvestmentDeclarationPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InvestmentDeclarationPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InvestmentDeclarationPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InvestmentDeclarationPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InvestmentDeclarationPage.L.lockNavigation), count, timeoutMs);
  }

  async scrollLockNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.lockNavigation));
  }

  async doubleClickYouGot0Unread(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.youGot0Unread));
  }

  async longPressYouGot0Unread(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.youGot0Unread));
  }

  async expectYouGot0UnreadHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, InvestmentDeclarationPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, InvestmentDeclarationPage.L.youGot0Unread), expected, timeoutMs);
  }

  async expectYouGot0UnreadContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, InvestmentDeclarationPage.L.youGot0Unread), substring, timeoutMs);
  }

  async expectYouGot0UnreadValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InvestmentDeclarationPage.L.youGot0Unread), value, timeoutMs);
  }

  async expectYouGot0UnreadEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, InvestmentDeclarationPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, InvestmentDeclarationPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InvestmentDeclarationPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InvestmentDeclarationPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InvestmentDeclarationPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InvestmentDeclarationPage.L.youGot0Unread), count, timeoutMs);
  }

  async scrollYouGot0UnreadIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.youGot0Unread));
  }

  async doubleClickMyApps(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.myApps));
  }

  async longPressMyApps(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.myApps));
  }

  async expectMyAppsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, InvestmentDeclarationPage.L.myApps), timeoutMs);
  }

  async expectMyAppsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, InvestmentDeclarationPage.L.myApps), expected, timeoutMs);
  }

  async expectMyAppsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, InvestmentDeclarationPage.L.myApps), substring, timeoutMs);
  }

  async expectMyAppsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InvestmentDeclarationPage.L.myApps), value, timeoutMs);
  }

  async expectMyAppsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, InvestmentDeclarationPage.L.myApps), timeoutMs);
  }

  async expectMyAppsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, InvestmentDeclarationPage.L.myApps), timeoutMs);
  }

  async expectMyAppsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InvestmentDeclarationPage.L.myApps), timeoutMs);
  }

  async expectMyAppsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InvestmentDeclarationPage.L.myApps), timeoutMs);
  }

  async expectMyAppsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InvestmentDeclarationPage.L.myApps), timeoutMs);
  }

  async expectMyAppsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InvestmentDeclarationPage.L.myApps), count, timeoutMs);
  }

  async scrollMyAppsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.myApps));
  }

  async doubleClickMyProfile(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.myProfile));
  }

  async longPressMyProfile(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.myProfile));
  }

  async expectMyProfileHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, InvestmentDeclarationPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, InvestmentDeclarationPage.L.myProfile), expected, timeoutMs);
  }

  async expectMyProfileContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, InvestmentDeclarationPage.L.myProfile), substring, timeoutMs);
  }

  async expectMyProfileValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InvestmentDeclarationPage.L.myProfile), value, timeoutMs);
  }

  async expectMyProfileEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, InvestmentDeclarationPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, InvestmentDeclarationPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InvestmentDeclarationPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InvestmentDeclarationPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InvestmentDeclarationPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InvestmentDeclarationPage.L.myProfile), count, timeoutMs);
  }

  async scrollMyProfileIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.myProfile));
  }

  async doubleClickHome(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.home));
  }

  async longPressHome(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.home));
  }

  async expectHomeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, InvestmentDeclarationPage.L.home), timeoutMs);
  }

  async expectHomeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, InvestmentDeclarationPage.L.home), expected, timeoutMs);
  }

  async expectHomeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, InvestmentDeclarationPage.L.home), substring, timeoutMs);
  }

  async expectHomeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InvestmentDeclarationPage.L.home), value, timeoutMs);
  }

  async expectHomeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, InvestmentDeclarationPage.L.home), timeoutMs);
  }

  async expectHomeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, InvestmentDeclarationPage.L.home), timeoutMs);
  }

  async expectHomeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InvestmentDeclarationPage.L.home), timeoutMs);
  }

  async expectHomeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InvestmentDeclarationPage.L.home), timeoutMs);
  }

  async expectHomeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InvestmentDeclarationPage.L.home), timeoutMs);
  }

  async expectHomeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InvestmentDeclarationPage.L.home), count, timeoutMs);
  }

  async scrollHomeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.home));
  }

  async doubleClickMyWorkspaceOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.myWorkspaceOption));
  }

  async longPressMyWorkspaceOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.myWorkspaceOption));
  }

  async expectMyWorkspaceOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, InvestmentDeclarationPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, InvestmentDeclarationPage.L.myWorkspaceOption), expected, timeoutMs);
  }

  async expectMyWorkspaceOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, InvestmentDeclarationPage.L.myWorkspaceOption), substring, timeoutMs);
  }

  async expectMyWorkspaceOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InvestmentDeclarationPage.L.myWorkspaceOption), value, timeoutMs);
  }

  async expectMyWorkspaceOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, InvestmentDeclarationPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, InvestmentDeclarationPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InvestmentDeclarationPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InvestmentDeclarationPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InvestmentDeclarationPage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InvestmentDeclarationPage.L.myWorkspaceOption), count, timeoutMs);
  }

  async scrollMyWorkspaceOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.myWorkspaceOption));
  }

  async doubleClickCompensationFinanceOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.compensationFinanceOption));
  }

  async longPressCompensationFinanceOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.compensationFinanceOption));
  }

  async expectCompensationFinanceOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, InvestmentDeclarationPage.L.compensationFinanceOption), timeoutMs);
  }

  async expectCompensationFinanceOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, InvestmentDeclarationPage.L.compensationFinanceOption), expected, timeoutMs);
  }

  async expectCompensationFinanceOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, InvestmentDeclarationPage.L.compensationFinanceOption), substring, timeoutMs);
  }

  async expectCompensationFinanceOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InvestmentDeclarationPage.L.compensationFinanceOption), value, timeoutMs);
  }

  async expectCompensationFinanceOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, InvestmentDeclarationPage.L.compensationFinanceOption), timeoutMs);
  }

  async expectCompensationFinanceOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, InvestmentDeclarationPage.L.compensationFinanceOption), timeoutMs);
  }

  async expectCompensationFinanceOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InvestmentDeclarationPage.L.compensationFinanceOption), timeoutMs);
  }

  async expectCompensationFinanceOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InvestmentDeclarationPage.L.compensationFinanceOption), timeoutMs);
  }

  async expectCompensationFinanceOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InvestmentDeclarationPage.L.compensationFinanceOption), timeoutMs);
  }

  async expectCompensationFinanceOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InvestmentDeclarationPage.L.compensationFinanceOption), count, timeoutMs);
  }

  async scrollCompensationFinanceOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.compensationFinanceOption));
  }

  async doubleClickInvestmentDeclarationOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.investmentDeclarationOption));
  }

  async longPressInvestmentDeclarationOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.investmentDeclarationOption));
  }

  async expectInvestmentDeclarationOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, InvestmentDeclarationPage.L.investmentDeclarationOption), timeoutMs);
  }

  async expectInvestmentDeclarationOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, InvestmentDeclarationPage.L.investmentDeclarationOption), expected, timeoutMs);
  }

  async expectInvestmentDeclarationOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, InvestmentDeclarationPage.L.investmentDeclarationOption), substring, timeoutMs);
  }

  async expectInvestmentDeclarationOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InvestmentDeclarationPage.L.investmentDeclarationOption), value, timeoutMs);
  }

  async expectInvestmentDeclarationOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, InvestmentDeclarationPage.L.investmentDeclarationOption), timeoutMs);
  }

  async expectInvestmentDeclarationOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, InvestmentDeclarationPage.L.investmentDeclarationOption), timeoutMs);
  }

  async expectInvestmentDeclarationOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InvestmentDeclarationPage.L.investmentDeclarationOption), timeoutMs);
  }

  async expectInvestmentDeclarationOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InvestmentDeclarationPage.L.investmentDeclarationOption), timeoutMs);
  }

  async expectInvestmentDeclarationOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InvestmentDeclarationPage.L.investmentDeclarationOption), timeoutMs);
  }

  async expectInvestmentDeclarationOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InvestmentDeclarationPage.L.investmentDeclarationOption), count, timeoutMs);
  }

  async scrollInvestmentDeclarationOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.investmentDeclarationOption));
  }

  async clickYouHaveSelectedThe(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.youHaveSelectedThe));
  }

  async doubleClickYouHaveSelectedThe(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.youHaveSelectedThe));
  }

  async longPressYouHaveSelectedThe(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.youHaveSelectedThe));
  }

  async expectYouHaveSelectedTheHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, InvestmentDeclarationPage.L.youHaveSelectedThe), timeoutMs);
  }

  async expectYouHaveSelectedTheText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, InvestmentDeclarationPage.L.youHaveSelectedThe), expected, timeoutMs);
  }

  async expectYouHaveSelectedTheContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, InvestmentDeclarationPage.L.youHaveSelectedThe), substring, timeoutMs);
  }

  async expectYouHaveSelectedTheValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InvestmentDeclarationPage.L.youHaveSelectedThe), value, timeoutMs);
  }

  async expectYouHaveSelectedTheEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, InvestmentDeclarationPage.L.youHaveSelectedThe), timeoutMs);
  }

  async expectYouHaveSelectedTheDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, InvestmentDeclarationPage.L.youHaveSelectedThe), timeoutMs);
  }

  async expectYouHaveSelectedTheChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InvestmentDeclarationPage.L.youHaveSelectedThe), timeoutMs);
  }

  async expectYouHaveSelectedTheUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InvestmentDeclarationPage.L.youHaveSelectedThe), timeoutMs);
  }

  async expectYouHaveSelectedTheFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InvestmentDeclarationPage.L.youHaveSelectedThe), timeoutMs);
  }

  async expectYouHaveSelectedTheCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InvestmentDeclarationPage.L.youHaveSelectedThe), count, timeoutMs);
  }

  async scrollYouHaveSelectedTheIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.youHaveSelectedThe));
  }

  async longPressClose(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.close));
  }

  async expectCloseHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, InvestmentDeclarationPage.L.close), timeoutMs);
  }

  async expectCloseText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, InvestmentDeclarationPage.L.close), expected, timeoutMs);
  }

  async expectCloseContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, InvestmentDeclarationPage.L.close), substring, timeoutMs);
  }

  async expectCloseValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InvestmentDeclarationPage.L.close), value, timeoutMs);
  }

  async expectCloseEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, InvestmentDeclarationPage.L.close), timeoutMs);
  }

  async expectCloseDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, InvestmentDeclarationPage.L.close), timeoutMs);
  }

  async expectCloseChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InvestmentDeclarationPage.L.close), timeoutMs);
  }

  async expectCloseUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InvestmentDeclarationPage.L.close), timeoutMs);
  }

  async expectCloseFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InvestmentDeclarationPage.L.close), timeoutMs);
  }

  async expectCloseCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InvestmentDeclarationPage.L.close), count, timeoutMs);
  }

  async scrollCloseIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.close));
  }

  async longPressCloseButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.closeButton));
  }

  async expectCloseButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, InvestmentDeclarationPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, InvestmentDeclarationPage.L.closeButton), expected, timeoutMs);
  }

  async expectCloseButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, InvestmentDeclarationPage.L.closeButton), substring, timeoutMs);
  }

  async expectCloseButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InvestmentDeclarationPage.L.closeButton), value, timeoutMs);
  }

  async expectCloseButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, InvestmentDeclarationPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, InvestmentDeclarationPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InvestmentDeclarationPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InvestmentDeclarationPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InvestmentDeclarationPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InvestmentDeclarationPage.L.closeButton), count, timeoutMs);
  }

  async scrollCloseButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.closeButton));
  }

  async doubleClickBreezingMinds(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.breezingMinds));
  }

  async longPressBreezingMinds(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.breezingMinds));
  }

  async expectBreezingMindsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, InvestmentDeclarationPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, InvestmentDeclarationPage.L.breezingMinds), expected, timeoutMs);
  }

  async expectBreezingMindsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, InvestmentDeclarationPage.L.breezingMinds), substring, timeoutMs);
  }

  async expectBreezingMindsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, InvestmentDeclarationPage.L.breezingMinds), value, timeoutMs);
  }

  async expectBreezingMindsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, InvestmentDeclarationPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, InvestmentDeclarationPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, InvestmentDeclarationPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, InvestmentDeclarationPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, InvestmentDeclarationPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, InvestmentDeclarationPage.L.breezingMinds), count, timeoutMs);
  }

  async scrollBreezingMindsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, InvestmentDeclarationPage.L.breezingMinds));
  }

}

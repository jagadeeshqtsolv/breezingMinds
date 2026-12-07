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

export class AttendancePage {
  private static readonly L = {
    employeeSelfService: { strategy: 'role' as const, value: 'Employee Self Service', role: 'link', actionKind: 'link' as const },
    jagadeeshMLink: { strategy: 'text' as const, value: 'Jagadeesh M', role: 'generic', actionKind: 'link' as const },
    cover: { strategy: 'altText' as const, value: 'cover', role: 'img', actionKind: 'generic' as const },
    dashboard: { strategy: 'role' as const, value: 'Dashboard', role: 'link', actionKind: 'link' as const },
    myWorkspace: { strategy: 'title' as const, value: 'My Workspace', role: 'generic', actionKind: 'link' as const },
    attendance: { strategy: 'role' as const, value: 'Attendance', role: 'link', actionKind: 'link' as const },
    timesheets: { strategy: 'role' as const, value: 'Timesheets', role: 'link', actionKind: 'link' as const },
    timesheetUnlockRequests: { strategy: 'role' as const, value: 'Timesheet Unlock Requests', role: 'link', actionKind: 'link' as const },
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
    close: { strategy: 'role' as const, value: '×', role: 'button', actionKind: 'button' as const },
    searchFilter: { strategy: 'role' as const, value: 'Search & Filter', role: 'heading', level: 2, actionKind: 'text' as const },
    status: { strategy: 'css' as const, value: '#status[name="status"]', role: 'combobox', actionKind: 'combobox' as const },
    pending: { strategy: 'text' as const, value: '× × Pending', role: 'combobox', actionKind: 'generic' as const },
    leaveType: { strategy: 'css' as const, value: '#leaveType[name="leaveType"]', role: 'combobox', actionKind: 'combobox' as const },
    select2SearchField: { strategy: 'placeholder' as const, value: 'Select Leave Type', role: 'searchbox', actionKind: 'textbox' as const },
    search: { strategy: 'css' as const, value: '#search-button', role: 'button', actionKind: 'button' as const },
    reset: { strategy: 'css' as const, value: '#reset-button', role: 'button', actionKind: 'button' as const },
    previous: { strategy: 'role' as const, value: '« Previous', role: 'option', actionKind: 'generic' as const },
    next: { strategy: 'role' as const, value: 'Next »', role: 'button', actionKind: 'button' as const },
    breezingMinds: { strategy: 'role' as const, value: 'ESS', role: 'link', actionKind: 'link' as const },
  } as const;

  readonly table1: WebTable; // columns: ["Leave Type", "Leave From", "Leave To", "Duration(In Days)", "Action Taken On", "Action Taken By", "Status", "View"]

  constructor(private readonly page: Page) {
    this.table1 = webTable(this.page, '#content table');
  }

  async clickEmployeeSelfService(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AttendancePage.L.employeeSelfService));
  }

  async expectEmployeeSelfServiceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AttendancePage.L.employeeSelfService), timeoutMs, soft);
  }

  async clickJagadeeshMLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AttendancePage.L.jagadeeshMLink));
  }

  async expectJagadeeshMLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AttendancePage.L.jagadeeshMLink), timeoutMs, soft);
  }

  async clickCover(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AttendancePage.L.cover));
  }

  async expectCoverVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AttendancePage.L.cover), timeoutMs, soft);
  }

  async clickDashboard(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AttendancePage.L.dashboard));
  }

  async expectDashboardVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AttendancePage.L.dashboard), timeoutMs, soft);
  }

  async clickMyWorkspace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AttendancePage.L.myWorkspace));
  }

  async expectMyWorkspaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AttendancePage.L.myWorkspace), timeoutMs, soft);
  }

  async clickAttendance(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AttendancePage.L.attendance));
  }

  async expectAttendanceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AttendancePage.L.attendance), timeoutMs, soft);
  }

  async clickTimesheets(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AttendancePage.L.timesheets));
  }

  async expectTimesheetsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AttendancePage.L.timesheets), timeoutMs, soft);
  }

  async clickTimesheetUnlockRequests(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AttendancePage.L.timesheetUnlockRequests));
  }

  async expectTimesheetUnlockRequestsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AttendancePage.L.timesheetUnlockRequests), timeoutMs, soft);
  }

  async clickTeamWorkspace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AttendancePage.L.teamWorkspace));
  }

  async expectTeamWorkspaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AttendancePage.L.teamWorkspace), timeoutMs, soft);
  }

  async clickWorkPlace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AttendancePage.L.workPlace));
  }

  async expectWorkPlaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AttendancePage.L.workPlace), timeoutMs, soft);
  }

  async clickLogout(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AttendancePage.L.logout));
  }

  async expectLogoutVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AttendancePage.L.logout), timeoutMs, soft);
  }

  async clickHideNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AttendancePage.L.hideNavigation));
  }

  async expectHideNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AttendancePage.L.hideNavigation), timeoutMs, soft);
  }

  async clickMinifyNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AttendancePage.L.minifyNavigation));
  }

  async expectMinifyNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AttendancePage.L.minifyNavigation), timeoutMs, soft);
  }

  async clickLockNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AttendancePage.L.lockNavigation));
  }

  async expectLockNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AttendancePage.L.lockNavigation), timeoutMs, soft);
  }

  async clickYouGot0Unread(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AttendancePage.L.youGot0Unread));
  }

  async expectYouGot0UnreadVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AttendancePage.L.youGot0Unread), timeoutMs, soft);
  }

  async clickMyApps(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AttendancePage.L.myApps));
  }

  async expectMyAppsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AttendancePage.L.myApps), timeoutMs, soft);
  }

  async clickMyProfile(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AttendancePage.L.myProfile));
  }

  async expectMyProfileVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AttendancePage.L.myProfile), timeoutMs, soft);
  }

  async clickHome(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AttendancePage.L.home));
  }

  async expectHomeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AttendancePage.L.home), timeoutMs, soft);
  }

  async clickMyWorkspaceOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AttendancePage.L.myWorkspaceOption));
  }

  async expectMyWorkspaceOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AttendancePage.L.myWorkspaceOption), timeoutMs, soft);
  }

  async clickClose(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AttendancePage.L.close));
  }

  async doubleClickClose(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AttendancePage.L.close));
  }

  async expectCloseVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AttendancePage.L.close), timeoutMs, soft);
  }

  async getInnerTextSearchFilter(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AttendancePage.L.searchFilter));
  }

  async expectSearchFilterVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AttendancePage.L.searchFilter), timeoutMs, soft);
  }

  async selectStatus(value: string): Promise<void> {
    await selectOptionWhenVisible(webLocator(this.page, AttendancePage.L.status), value);
  }

  async expectStatusVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AttendancePage.L.status), timeoutMs, soft);
  }

  async clickPending(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AttendancePage.L.pending));
  }

  async expectPendingVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AttendancePage.L.pending), timeoutMs, soft);
  }

  async selectLeaveType(value: string): Promise<void> {
    await selectOptionWhenVisible(webLocator(this.page, AttendancePage.L.leaveType), value);
  }

  async expectLeaveTypeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AttendancePage.L.leaveType), timeoutMs, soft);
  }

  async fillSelect2SearchField(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, AttendancePage.L.select2SearchField), value);
  }

  async clearSelect2SearchField(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, AttendancePage.L.select2SearchField));
  }

  async getSelect2SearchFieldValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, AttendancePage.L.select2SearchField));
  }

  async expectSelect2SearchFieldVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AttendancePage.L.select2SearchField), timeoutMs, soft);
  }

  async clickSearch(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AttendancePage.L.search));
  }

  async doubleClickSearch(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AttendancePage.L.search));
  }

  async expectSearchVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AttendancePage.L.search), timeoutMs, soft);
  }

  async clickReset(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AttendancePage.L.reset));
  }

  async doubleClickReset(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AttendancePage.L.reset));
  }

  async expectResetVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AttendancePage.L.reset), timeoutMs, soft);
  }

  async clickPrevious(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AttendancePage.L.previous));
  }

  async expectPreviousVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AttendancePage.L.previous), timeoutMs, soft);
  }

  async clickNext(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AttendancePage.L.next));
  }

  async doubleClickNext(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AttendancePage.L.next));
  }

  async expectNextVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AttendancePage.L.next), timeoutMs, soft);
  }

  async clickBreezingMinds(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AttendancePage.L.breezingMinds));
  }

  async expectBreezingMindsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, AttendancePage.L.breezingMinds), timeoutMs, soft);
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
    await expectPageTitle(this.page, 'Leave Dashboard - BreezingMinds ESS', timeoutMs);
  }

  async performLogout(): Promise<void> {
    await this.clickLogout();
  }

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
    await doubleClickWhenVisible(webLocator(this.page, AttendancePage.L.employeeSelfService));
  }

  async longPressEmployeeSelfService(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AttendancePage.L.employeeSelfService));
  }

  async expectEmployeeSelfServiceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AttendancePage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AttendancePage.L.employeeSelfService), expected, timeoutMs);
  }

  async expectEmployeeSelfServiceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AttendancePage.L.employeeSelfService), substring, timeoutMs);
  }

  async expectEmployeeSelfServiceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AttendancePage.L.employeeSelfService), value, timeoutMs);
  }

  async expectEmployeeSelfServiceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AttendancePage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AttendancePage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AttendancePage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AttendancePage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AttendancePage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AttendancePage.L.employeeSelfService), count, timeoutMs);
  }

  async scrollEmployeeSelfServiceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AttendancePage.L.employeeSelfService));
  }

  async doubleClickJagadeeshMLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AttendancePage.L.jagadeeshMLink));
  }

  async longPressJagadeeshMLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AttendancePage.L.jagadeeshMLink));
  }

  async expectJagadeeshMLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AttendancePage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AttendancePage.L.jagadeeshMLink), expected, timeoutMs);
  }

  async expectJagadeeshMLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AttendancePage.L.jagadeeshMLink), substring, timeoutMs);
  }

  async expectJagadeeshMLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AttendancePage.L.jagadeeshMLink), value, timeoutMs);
  }

  async expectJagadeeshMLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AttendancePage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AttendancePage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AttendancePage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AttendancePage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AttendancePage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AttendancePage.L.jagadeeshMLink), count, timeoutMs);
  }

  async scrollJagadeeshMLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AttendancePage.L.jagadeeshMLink));
  }

  async doubleClickCover(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AttendancePage.L.cover));
  }

  async longPressCover(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AttendancePage.L.cover));
  }

  async expectCoverHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AttendancePage.L.cover), timeoutMs);
  }

  async expectCoverText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AttendancePage.L.cover), expected, timeoutMs);
  }

  async expectCoverContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AttendancePage.L.cover), substring, timeoutMs);
  }

  async expectCoverValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AttendancePage.L.cover), value, timeoutMs);
  }

  async expectCoverEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AttendancePage.L.cover), timeoutMs);
  }

  async expectCoverDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AttendancePage.L.cover), timeoutMs);
  }

  async expectCoverChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AttendancePage.L.cover), timeoutMs);
  }

  async expectCoverUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AttendancePage.L.cover), timeoutMs);
  }

  async expectCoverFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AttendancePage.L.cover), timeoutMs);
  }

  async expectCoverCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AttendancePage.L.cover), count, timeoutMs);
  }

  async scrollCoverIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AttendancePage.L.cover));
  }

  async doubleClickDashboard(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AttendancePage.L.dashboard));
  }

  async longPressDashboard(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AttendancePage.L.dashboard));
  }

  async expectDashboardHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AttendancePage.L.dashboard), timeoutMs);
  }

  async expectDashboardText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AttendancePage.L.dashboard), expected, timeoutMs);
  }

  async expectDashboardContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AttendancePage.L.dashboard), substring, timeoutMs);
  }

  async expectDashboardValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AttendancePage.L.dashboard), value, timeoutMs);
  }

  async expectDashboardEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AttendancePage.L.dashboard), timeoutMs);
  }

  async expectDashboardDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AttendancePage.L.dashboard), timeoutMs);
  }

  async expectDashboardChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AttendancePage.L.dashboard), timeoutMs);
  }

  async expectDashboardUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AttendancePage.L.dashboard), timeoutMs);
  }

  async expectDashboardFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AttendancePage.L.dashboard), timeoutMs);
  }

  async expectDashboardCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AttendancePage.L.dashboard), count, timeoutMs);
  }

  async scrollDashboardIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AttendancePage.L.dashboard));
  }

  async doubleClickMyWorkspace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AttendancePage.L.myWorkspace));
  }

  async longPressMyWorkspace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AttendancePage.L.myWorkspace));
  }

  async expectMyWorkspaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AttendancePage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AttendancePage.L.myWorkspace), expected, timeoutMs);
  }

  async expectMyWorkspaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AttendancePage.L.myWorkspace), substring, timeoutMs);
  }

  async expectMyWorkspaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AttendancePage.L.myWorkspace), value, timeoutMs);
  }

  async expectMyWorkspaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AttendancePage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AttendancePage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AttendancePage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AttendancePage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AttendancePage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AttendancePage.L.myWorkspace), count, timeoutMs);
  }

  async scrollMyWorkspaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AttendancePage.L.myWorkspace));
  }

  async doubleClickAttendance(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AttendancePage.L.attendance));
  }

  async longPressAttendance(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AttendancePage.L.attendance));
  }

  async expectAttendanceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AttendancePage.L.attendance), timeoutMs);
  }

  async expectAttendanceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AttendancePage.L.attendance), expected, timeoutMs);
  }

  async expectAttendanceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AttendancePage.L.attendance), substring, timeoutMs);
  }

  async expectAttendanceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AttendancePage.L.attendance), value, timeoutMs);
  }

  async expectAttendanceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AttendancePage.L.attendance), timeoutMs);
  }

  async expectAttendanceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AttendancePage.L.attendance), timeoutMs);
  }

  async expectAttendanceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AttendancePage.L.attendance), timeoutMs);
  }

  async expectAttendanceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AttendancePage.L.attendance), timeoutMs);
  }

  async expectAttendanceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AttendancePage.L.attendance), timeoutMs);
  }

  async expectAttendanceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AttendancePage.L.attendance), count, timeoutMs);
  }

  async scrollAttendanceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AttendancePage.L.attendance));
  }

  async doubleClickTimesheets(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AttendancePage.L.timesheets));
  }

  async longPressTimesheets(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AttendancePage.L.timesheets));
  }

  async expectTimesheetsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AttendancePage.L.timesheets), timeoutMs);
  }

  async expectTimesheetsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AttendancePage.L.timesheets), expected, timeoutMs);
  }

  async expectTimesheetsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AttendancePage.L.timesheets), substring, timeoutMs);
  }

  async expectTimesheetsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AttendancePage.L.timesheets), value, timeoutMs);
  }

  async expectTimesheetsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AttendancePage.L.timesheets), timeoutMs);
  }

  async expectTimesheetsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AttendancePage.L.timesheets), timeoutMs);
  }

  async expectTimesheetsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AttendancePage.L.timesheets), timeoutMs);
  }

  async expectTimesheetsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AttendancePage.L.timesheets), timeoutMs);
  }

  async expectTimesheetsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AttendancePage.L.timesheets), timeoutMs);
  }

  async expectTimesheetsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AttendancePage.L.timesheets), count, timeoutMs);
  }

  async scrollTimesheetsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AttendancePage.L.timesheets));
  }

  async doubleClickTimesheetUnlockRequests(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AttendancePage.L.timesheetUnlockRequests));
  }

  async longPressTimesheetUnlockRequests(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AttendancePage.L.timesheetUnlockRequests));
  }

  async expectTimesheetUnlockRequestsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AttendancePage.L.timesheetUnlockRequests), timeoutMs);
  }

  async expectTimesheetUnlockRequestsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AttendancePage.L.timesheetUnlockRequests), expected, timeoutMs);
  }

  async expectTimesheetUnlockRequestsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AttendancePage.L.timesheetUnlockRequests), substring, timeoutMs);
  }

  async expectTimesheetUnlockRequestsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AttendancePage.L.timesheetUnlockRequests), value, timeoutMs);
  }

  async expectTimesheetUnlockRequestsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AttendancePage.L.timesheetUnlockRequests), timeoutMs);
  }

  async expectTimesheetUnlockRequestsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AttendancePage.L.timesheetUnlockRequests), timeoutMs);
  }

  async expectTimesheetUnlockRequestsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AttendancePage.L.timesheetUnlockRequests), timeoutMs);
  }

  async expectTimesheetUnlockRequestsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AttendancePage.L.timesheetUnlockRequests), timeoutMs);
  }

  async expectTimesheetUnlockRequestsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AttendancePage.L.timesheetUnlockRequests), timeoutMs);
  }

  async expectTimesheetUnlockRequestsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AttendancePage.L.timesheetUnlockRequests), count, timeoutMs);
  }

  async scrollTimesheetUnlockRequestsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AttendancePage.L.timesheetUnlockRequests));
  }

  async doubleClickTeamWorkspace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AttendancePage.L.teamWorkspace));
  }

  async longPressTeamWorkspace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AttendancePage.L.teamWorkspace));
  }

  async expectTeamWorkspaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AttendancePage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AttendancePage.L.teamWorkspace), expected, timeoutMs);
  }

  async expectTeamWorkspaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AttendancePage.L.teamWorkspace), substring, timeoutMs);
  }

  async expectTeamWorkspaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AttendancePage.L.teamWorkspace), value, timeoutMs);
  }

  async expectTeamWorkspaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AttendancePage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AttendancePage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AttendancePage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AttendancePage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AttendancePage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AttendancePage.L.teamWorkspace), count, timeoutMs);
  }

  async scrollTeamWorkspaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AttendancePage.L.teamWorkspace));
  }

  async doubleClickWorkPlace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AttendancePage.L.workPlace));
  }

  async longPressWorkPlace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AttendancePage.L.workPlace));
  }

  async expectWorkPlaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AttendancePage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AttendancePage.L.workPlace), expected, timeoutMs);
  }

  async expectWorkPlaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AttendancePage.L.workPlace), substring, timeoutMs);
  }

  async expectWorkPlaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AttendancePage.L.workPlace), value, timeoutMs);
  }

  async expectWorkPlaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AttendancePage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AttendancePage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AttendancePage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AttendancePage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AttendancePage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AttendancePage.L.workPlace), count, timeoutMs);
  }

  async scrollWorkPlaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AttendancePage.L.workPlace));
  }

  async doubleClickLogout(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AttendancePage.L.logout));
  }

  async longPressLogout(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AttendancePage.L.logout));
  }

  async expectLogoutHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AttendancePage.L.logout), timeoutMs);
  }

  async expectLogoutText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AttendancePage.L.logout), expected, timeoutMs);
  }

  async expectLogoutContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AttendancePage.L.logout), substring, timeoutMs);
  }

  async expectLogoutValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AttendancePage.L.logout), value, timeoutMs);
  }

  async expectLogoutEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AttendancePage.L.logout), timeoutMs);
  }

  async expectLogoutDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AttendancePage.L.logout), timeoutMs);
  }

  async expectLogoutChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AttendancePage.L.logout), timeoutMs);
  }

  async expectLogoutUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AttendancePage.L.logout), timeoutMs);
  }

  async expectLogoutFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AttendancePage.L.logout), timeoutMs);
  }

  async expectLogoutCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AttendancePage.L.logout), count, timeoutMs);
  }

  async scrollLogoutIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AttendancePage.L.logout));
  }

  async doubleClickHideNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AttendancePage.L.hideNavigation));
  }

  async longPressHideNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AttendancePage.L.hideNavigation));
  }

  async expectHideNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AttendancePage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AttendancePage.L.hideNavigation), expected, timeoutMs);
  }

  async expectHideNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AttendancePage.L.hideNavigation), substring, timeoutMs);
  }

  async expectHideNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AttendancePage.L.hideNavigation), value, timeoutMs);
  }

  async expectHideNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AttendancePage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AttendancePage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AttendancePage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AttendancePage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AttendancePage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AttendancePage.L.hideNavigation), count, timeoutMs);
  }

  async scrollHideNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AttendancePage.L.hideNavigation));
  }

  async doubleClickMinifyNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AttendancePage.L.minifyNavigation));
  }

  async longPressMinifyNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AttendancePage.L.minifyNavigation));
  }

  async expectMinifyNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AttendancePage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AttendancePage.L.minifyNavigation), expected, timeoutMs);
  }

  async expectMinifyNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AttendancePage.L.minifyNavigation), substring, timeoutMs);
  }

  async expectMinifyNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AttendancePage.L.minifyNavigation), value, timeoutMs);
  }

  async expectMinifyNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AttendancePage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AttendancePage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AttendancePage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AttendancePage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AttendancePage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AttendancePage.L.minifyNavigation), count, timeoutMs);
  }

  async scrollMinifyNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AttendancePage.L.minifyNavigation));
  }

  async doubleClickLockNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AttendancePage.L.lockNavigation));
  }

  async longPressLockNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AttendancePage.L.lockNavigation));
  }

  async expectLockNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AttendancePage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AttendancePage.L.lockNavigation), expected, timeoutMs);
  }

  async expectLockNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AttendancePage.L.lockNavigation), substring, timeoutMs);
  }

  async expectLockNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AttendancePage.L.lockNavigation), value, timeoutMs);
  }

  async expectLockNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AttendancePage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AttendancePage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AttendancePage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AttendancePage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AttendancePage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AttendancePage.L.lockNavigation), count, timeoutMs);
  }

  async scrollLockNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AttendancePage.L.lockNavigation));
  }

  async doubleClickYouGot0Unread(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AttendancePage.L.youGot0Unread));
  }

  async longPressYouGot0Unread(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AttendancePage.L.youGot0Unread));
  }

  async expectYouGot0UnreadHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AttendancePage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AttendancePage.L.youGot0Unread), expected, timeoutMs);
  }

  async expectYouGot0UnreadContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AttendancePage.L.youGot0Unread), substring, timeoutMs);
  }

  async expectYouGot0UnreadValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AttendancePage.L.youGot0Unread), value, timeoutMs);
  }

  async expectYouGot0UnreadEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AttendancePage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AttendancePage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AttendancePage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AttendancePage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AttendancePage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AttendancePage.L.youGot0Unread), count, timeoutMs);
  }

  async scrollYouGot0UnreadIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AttendancePage.L.youGot0Unread));
  }

  async doubleClickMyApps(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AttendancePage.L.myApps));
  }

  async longPressMyApps(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AttendancePage.L.myApps));
  }

  async expectMyAppsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AttendancePage.L.myApps), timeoutMs);
  }

  async expectMyAppsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AttendancePage.L.myApps), expected, timeoutMs);
  }

  async expectMyAppsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AttendancePage.L.myApps), substring, timeoutMs);
  }

  async expectMyAppsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AttendancePage.L.myApps), value, timeoutMs);
  }

  async expectMyAppsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AttendancePage.L.myApps), timeoutMs);
  }

  async expectMyAppsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AttendancePage.L.myApps), timeoutMs);
  }

  async expectMyAppsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AttendancePage.L.myApps), timeoutMs);
  }

  async expectMyAppsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AttendancePage.L.myApps), timeoutMs);
  }

  async expectMyAppsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AttendancePage.L.myApps), timeoutMs);
  }

  async expectMyAppsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AttendancePage.L.myApps), count, timeoutMs);
  }

  async scrollMyAppsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AttendancePage.L.myApps));
  }

  async doubleClickMyProfile(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AttendancePage.L.myProfile));
  }

  async longPressMyProfile(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AttendancePage.L.myProfile));
  }

  async expectMyProfileHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AttendancePage.L.myProfile), timeoutMs);
  }

  async expectMyProfileText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AttendancePage.L.myProfile), expected, timeoutMs);
  }

  async expectMyProfileContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AttendancePage.L.myProfile), substring, timeoutMs);
  }

  async expectMyProfileValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AttendancePage.L.myProfile), value, timeoutMs);
  }

  async expectMyProfileEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AttendancePage.L.myProfile), timeoutMs);
  }

  async expectMyProfileDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AttendancePage.L.myProfile), timeoutMs);
  }

  async expectMyProfileChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AttendancePage.L.myProfile), timeoutMs);
  }

  async expectMyProfileUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AttendancePage.L.myProfile), timeoutMs);
  }

  async expectMyProfileFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AttendancePage.L.myProfile), timeoutMs);
  }

  async expectMyProfileCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AttendancePage.L.myProfile), count, timeoutMs);
  }

  async scrollMyProfileIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AttendancePage.L.myProfile));
  }

  async doubleClickHome(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AttendancePage.L.home));
  }

  async longPressHome(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AttendancePage.L.home));
  }

  async expectHomeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AttendancePage.L.home), timeoutMs);
  }

  async expectHomeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AttendancePage.L.home), expected, timeoutMs);
  }

  async expectHomeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AttendancePage.L.home), substring, timeoutMs);
  }

  async expectHomeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AttendancePage.L.home), value, timeoutMs);
  }

  async expectHomeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AttendancePage.L.home), timeoutMs);
  }

  async expectHomeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AttendancePage.L.home), timeoutMs);
  }

  async expectHomeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AttendancePage.L.home), timeoutMs);
  }

  async expectHomeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AttendancePage.L.home), timeoutMs);
  }

  async expectHomeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AttendancePage.L.home), timeoutMs);
  }

  async expectHomeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AttendancePage.L.home), count, timeoutMs);
  }

  async scrollHomeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AttendancePage.L.home));
  }

  async doubleClickMyWorkspaceOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AttendancePage.L.myWorkspaceOption));
  }

  async longPressMyWorkspaceOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AttendancePage.L.myWorkspaceOption));
  }

  async expectMyWorkspaceOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AttendancePage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AttendancePage.L.myWorkspaceOption), expected, timeoutMs);
  }

  async expectMyWorkspaceOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AttendancePage.L.myWorkspaceOption), substring, timeoutMs);
  }

  async expectMyWorkspaceOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AttendancePage.L.myWorkspaceOption), value, timeoutMs);
  }

  async expectMyWorkspaceOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AttendancePage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AttendancePage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AttendancePage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AttendancePage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AttendancePage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AttendancePage.L.myWorkspaceOption), count, timeoutMs);
  }

  async scrollMyWorkspaceOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AttendancePage.L.myWorkspaceOption));
  }

  async longPressClose(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AttendancePage.L.close));
  }

  async expectCloseHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AttendancePage.L.close), timeoutMs);
  }

  async expectCloseText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AttendancePage.L.close), expected, timeoutMs);
  }

  async expectCloseContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AttendancePage.L.close), substring, timeoutMs);
  }

  async expectCloseValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AttendancePage.L.close), value, timeoutMs);
  }

  async expectCloseEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AttendancePage.L.close), timeoutMs);
  }

  async expectCloseDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AttendancePage.L.close), timeoutMs);
  }

  async expectCloseChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AttendancePage.L.close), timeoutMs);
  }

  async expectCloseUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AttendancePage.L.close), timeoutMs);
  }

  async expectCloseFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AttendancePage.L.close), timeoutMs);
  }

  async expectCloseCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AttendancePage.L.close), count, timeoutMs);
  }

  async scrollCloseIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AttendancePage.L.close));
  }

  async clickSearchFilter(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AttendancePage.L.searchFilter));
  }

  async doubleClickSearchFilter(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AttendancePage.L.searchFilter));
  }

  async longPressSearchFilter(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AttendancePage.L.searchFilter));
  }

  async expectSearchFilterHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AttendancePage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AttendancePage.L.searchFilter), expected, timeoutMs);
  }

  async expectSearchFilterContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AttendancePage.L.searchFilter), substring, timeoutMs);
  }

  async expectSearchFilterValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AttendancePage.L.searchFilter), value, timeoutMs);
  }

  async expectSearchFilterEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AttendancePage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AttendancePage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AttendancePage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AttendancePage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AttendancePage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AttendancePage.L.searchFilter), count, timeoutMs);
  }

  async scrollSearchFilterIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AttendancePage.L.searchFilter));
  }

  async expectStatusHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AttendancePage.L.status), timeoutMs);
  }

  async expectStatusText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AttendancePage.L.status), expected, timeoutMs);
  }

  async expectStatusContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AttendancePage.L.status), substring, timeoutMs);
  }

  async expectStatusValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AttendancePage.L.status), value, timeoutMs);
  }

  async expectStatusEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AttendancePage.L.status), timeoutMs);
  }

  async expectStatusDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AttendancePage.L.status), timeoutMs);
  }

  async expectStatusChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AttendancePage.L.status), timeoutMs);
  }

  async expectStatusUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AttendancePage.L.status), timeoutMs);
  }

  async expectStatusFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AttendancePage.L.status), timeoutMs);
  }

  async expectStatusCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AttendancePage.L.status), count, timeoutMs);
  }

  async scrollStatusIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AttendancePage.L.status));
  }

  async doubleClickPending(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AttendancePage.L.pending));
  }

  async longPressPending(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AttendancePage.L.pending));
  }

  async expectPendingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AttendancePage.L.pending), timeoutMs);
  }

  async expectPendingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AttendancePage.L.pending), expected, timeoutMs);
  }

  async expectPendingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AttendancePage.L.pending), substring, timeoutMs);
  }

  async expectPendingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AttendancePage.L.pending), value, timeoutMs);
  }

  async expectPendingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AttendancePage.L.pending), timeoutMs);
  }

  async expectPendingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AttendancePage.L.pending), timeoutMs);
  }

  async expectPendingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AttendancePage.L.pending), timeoutMs);
  }

  async expectPendingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AttendancePage.L.pending), timeoutMs);
  }

  async expectPendingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AttendancePage.L.pending), timeoutMs);
  }

  async expectPendingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AttendancePage.L.pending), count, timeoutMs);
  }

  async scrollPendingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AttendancePage.L.pending));
  }

  async expectLeaveTypeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AttendancePage.L.leaveType), timeoutMs);
  }

  async expectLeaveTypeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AttendancePage.L.leaveType), expected, timeoutMs);
  }

  async expectLeaveTypeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AttendancePage.L.leaveType), substring, timeoutMs);
  }

  async expectLeaveTypeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AttendancePage.L.leaveType), value, timeoutMs);
  }

  async expectLeaveTypeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AttendancePage.L.leaveType), timeoutMs);
  }

  async expectLeaveTypeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AttendancePage.L.leaveType), timeoutMs);
  }

  async expectLeaveTypeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AttendancePage.L.leaveType), timeoutMs);
  }

  async expectLeaveTypeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AttendancePage.L.leaveType), timeoutMs);
  }

  async expectLeaveTypeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AttendancePage.L.leaveType), timeoutMs);
  }

  async expectLeaveTypeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AttendancePage.L.leaveType), count, timeoutMs);
  }

  async scrollLeaveTypeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AttendancePage.L.leaveType));
  }

  async typeTextSelect2SearchField(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, AttendancePage.L.select2SearchField), value);
  }

  async expectSelect2SearchFieldHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AttendancePage.L.select2SearchField), timeoutMs);
  }

  async expectSelect2SearchFieldText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AttendancePage.L.select2SearchField), expected, timeoutMs);
  }

  async expectSelect2SearchFieldContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AttendancePage.L.select2SearchField), substring, timeoutMs);
  }

  async expectSelect2SearchFieldValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AttendancePage.L.select2SearchField), value, timeoutMs);
  }

  async expectSelect2SearchFieldEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AttendancePage.L.select2SearchField), timeoutMs);
  }

  async expectSelect2SearchFieldDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AttendancePage.L.select2SearchField), timeoutMs);
  }

  async expectSelect2SearchFieldChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AttendancePage.L.select2SearchField), timeoutMs);
  }

  async expectSelect2SearchFieldUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AttendancePage.L.select2SearchField), timeoutMs);
  }

  async expectSelect2SearchFieldFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AttendancePage.L.select2SearchField), timeoutMs);
  }

  async expectSelect2SearchFieldCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AttendancePage.L.select2SearchField), count, timeoutMs);
  }

  async scrollSelect2SearchFieldIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AttendancePage.L.select2SearchField));
  }

  async longPressSearch(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AttendancePage.L.search));
  }

  async expectSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AttendancePage.L.search), timeoutMs);
  }

  async expectSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AttendancePage.L.search), expected, timeoutMs);
  }

  async expectSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AttendancePage.L.search), substring, timeoutMs);
  }

  async expectSearchValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AttendancePage.L.search), value, timeoutMs);
  }

  async expectSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AttendancePage.L.search), timeoutMs);
  }

  async expectSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AttendancePage.L.search), timeoutMs);
  }

  async expectSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AttendancePage.L.search), timeoutMs);
  }

  async expectSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AttendancePage.L.search), timeoutMs);
  }

  async expectSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AttendancePage.L.search), timeoutMs);
  }

  async expectSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AttendancePage.L.search), count, timeoutMs);
  }

  async scrollSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AttendancePage.L.search));
  }

  async longPressReset(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AttendancePage.L.reset));
  }

  async expectResetHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AttendancePage.L.reset), timeoutMs);
  }

  async expectResetText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AttendancePage.L.reset), expected, timeoutMs);
  }

  async expectResetContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AttendancePage.L.reset), substring, timeoutMs);
  }

  async expectResetValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AttendancePage.L.reset), value, timeoutMs);
  }

  async expectResetEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AttendancePage.L.reset), timeoutMs);
  }

  async expectResetDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AttendancePage.L.reset), timeoutMs);
  }

  async expectResetChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AttendancePage.L.reset), timeoutMs);
  }

  async expectResetUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AttendancePage.L.reset), timeoutMs);
  }

  async expectResetFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AttendancePage.L.reset), timeoutMs);
  }

  async expectResetCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AttendancePage.L.reset), count, timeoutMs);
  }

  async scrollResetIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AttendancePage.L.reset));
  }

  async doubleClickPrevious(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AttendancePage.L.previous));
  }

  async longPressPrevious(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AttendancePage.L.previous));
  }

  async expectPreviousHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AttendancePage.L.previous), timeoutMs);
  }

  async expectPreviousText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AttendancePage.L.previous), expected, timeoutMs);
  }

  async expectPreviousContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AttendancePage.L.previous), substring, timeoutMs);
  }

  async expectPreviousValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AttendancePage.L.previous), value, timeoutMs);
  }

  async expectPreviousEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AttendancePage.L.previous), timeoutMs);
  }

  async expectPreviousDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AttendancePage.L.previous), timeoutMs);
  }

  async expectPreviousChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AttendancePage.L.previous), timeoutMs);
  }

  async expectPreviousUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AttendancePage.L.previous), timeoutMs);
  }

  async expectPreviousFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AttendancePage.L.previous), timeoutMs);
  }

  async expectPreviousCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AttendancePage.L.previous), count, timeoutMs);
  }

  async scrollPreviousIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AttendancePage.L.previous));
  }

  async longPressNext(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AttendancePage.L.next));
  }

  async expectNextHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AttendancePage.L.next), timeoutMs);
  }

  async expectNextText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AttendancePage.L.next), expected, timeoutMs);
  }

  async expectNextContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AttendancePage.L.next), substring, timeoutMs);
  }

  async expectNextValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AttendancePage.L.next), value, timeoutMs);
  }

  async expectNextEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AttendancePage.L.next), timeoutMs);
  }

  async expectNextDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AttendancePage.L.next), timeoutMs);
  }

  async expectNextChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AttendancePage.L.next), timeoutMs);
  }

  async expectNextUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AttendancePage.L.next), timeoutMs);
  }

  async expectNextFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AttendancePage.L.next), timeoutMs);
  }

  async expectNextCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AttendancePage.L.next), count, timeoutMs);
  }

  async scrollNextIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AttendancePage.L.next));
  }

  async doubleClickBreezingMinds(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AttendancePage.L.breezingMinds));
  }

  async longPressBreezingMinds(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AttendancePage.L.breezingMinds));
  }

  async expectBreezingMindsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AttendancePage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AttendancePage.L.breezingMinds), expected, timeoutMs);
  }

  async expectBreezingMindsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AttendancePage.L.breezingMinds), substring, timeoutMs);
  }

  async expectBreezingMindsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AttendancePage.L.breezingMinds), value, timeoutMs);
  }

  async expectBreezingMindsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AttendancePage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AttendancePage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AttendancePage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AttendancePage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AttendancePage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AttendancePage.L.breezingMinds), count, timeoutMs);
  }

  async scrollBreezingMindsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AttendancePage.L.breezingMinds));
  }
}

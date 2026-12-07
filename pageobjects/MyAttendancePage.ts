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

export class MyAttendancePage {
  private static readonly L = {
    attendanceTimeOption: { strategy: 'role' as const, value: 'Attendance & Time', role: 'option', actionKind: 'generic' as const },
    myAttendanceCorrection: { strategy: 'role' as const, value: 'My Attendance Correction', role: 'link', actionKind: 'link' as const },
    fcDom1: { strategy: 'role' as const, value: 'December 2026', role: 'heading', level: 2, actionKind: 'text' as const },
    previousMonth: { strategy: 'title' as const, value: 'Previous month', role: 'button', actionKind: 'button' as const },
    nextMonth: { strategy: 'title' as const, value: 'Next month', role: 'button', actionKind: 'button' as const },
    sunday: { strategy: 'label' as const, value: 'Sunday', role: 'generic', actionKind: 'link' as const },
    monday: { strategy: 'label' as const, value: 'Monday', role: 'generic', actionKind: 'link' as const },
    tuesday: { strategy: 'label' as const, value: 'Tuesday', role: 'generic', actionKind: 'link' as const },
    wednesday: { strategy: 'label' as const, value: 'Wednesday', role: 'generic', actionKind: 'link' as const },
    thursday: { strategy: 'label' as const, value: 'Thursday', role: 'generic', actionKind: 'link' as const },
    friday: { strategy: 'label' as const, value: 'Friday', role: 'generic', actionKind: 'link' as const },
    saturday: { strategy: 'label' as const, value: 'Saturday', role: 'generic', actionKind: 'link' as const },
    employeeSelfService: { strategy: 'role' as const, value: 'Employee Self Service', role: 'link', actionKind: 'link' as const },
    jagadeeshMLink: { strategy: 'text' as const, value: 'Jagadeesh M', role: 'generic', actionKind: 'link' as const },
    cover: { strategy: 'altText' as const, value: 'cover', role: 'img', actionKind: 'generic' as const },
    dashboard: { strategy: 'role' as const, value: 'Dashboard', role: 'link', actionKind: 'link' as const },
    myWorkspace: { strategy: 'title' as const, value: 'My Workspace', role: 'generic', actionKind: 'link' as const },
    announcement: { strategy: 'role' as const, value: 'Announcement', role: 'link', actionKind: 'link' as const },
    applyLeave: { strategy: 'role' as const, value: 'Apply Leave', role: 'link', actionKind: 'link' as const },
    attendanceTime: { strategy: 'title' as const, value: 'Attendance & Time', role: 'generic', scope: 'ul.active > li', scopeText: 'Attendance & Time', actionKind: 'link' as const },
    attendanceAttendanceTime: { strategy: 'role' as const, value: 'Attendance', role: 'link', scope: 'ul.active > li', scopeText: 'Attendance & Time', actionKind: 'link' as const },
    timesheets: { strategy: 'role' as const, value: 'Timesheets', role: 'link', actionKind: 'link' as const },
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
    attendance: { strategy: 'role' as const, value: 'Attendance', role: 'option', actionKind: 'generic' as const },
    close: { strategy: 'role' as const, value: '×', role: 'button', actionKind: 'button' as const },
    closeButton: { strategy: 'role' as const, value: '×', role: 'button', actionKind: 'button' as const },
    breezingMinds: { strategy: 'role' as const, value: 'ESS', role: 'link', actionKind: 'link' as const },
  } as const;

  readonly fcScrollgrid1: WebTable; // columns: ["Sunday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
  readonly fcScrollgrid1: WebTable; // columns: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]

  constructor(private readonly page: Page) {
    this.fcScrollgrid1 = webTable(this.page, '#calendar table');
    this.fcScrollgrid1 = webTable(this.page, '#calendar [role="grid"]', 'grid');
  }

  async clickAttendanceTimeOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.attendanceTimeOption));
  }

  async expectAttendanceTimeOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.attendanceTimeOption), timeoutMs, soft);
  }

  async clickMyAttendanceCorrection(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.myAttendanceCorrection));
  }

  async expectMyAttendanceCorrectionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.myAttendanceCorrection), timeoutMs, soft);
  }

  async getInnerTextFcDom1(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, MyAttendancePage.L.fcDom1));
  }

  async expectFcDom1Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.fcDom1), timeoutMs, soft);
  }

  async clickPreviousMonth(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.previousMonth));
  }

  async doubleClickPreviousMonth(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.previousMonth));
  }

  async expectPreviousMonthVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.previousMonth), timeoutMs, soft);
  }

  async clickNextMonth(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.nextMonth));
  }

  async doubleClickNextMonth(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.nextMonth));
  }

  async expectNextMonthVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.nextMonth), timeoutMs, soft);
  }

  async clickSunday(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.sunday));
  }

  async expectSundayVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.sunday), timeoutMs, soft);
  }

  async clickMonday(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.monday));
  }

  async expectMondayVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.monday), timeoutMs, soft);
  }

  async clickTuesday(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.tuesday));
  }

  async expectTuesdayVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.tuesday), timeoutMs, soft);
  }

  async clickWednesday(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.wednesday));
  }

  async expectWednesdayVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.wednesday), timeoutMs, soft);
  }

  async clickThursday(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.thursday));
  }

  async expectThursdayVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.thursday), timeoutMs, soft);
  }

  async clickFriday(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.friday));
  }

  async expectFridayVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.friday), timeoutMs, soft);
  }

  async clickSaturday(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.saturday));
  }

  async expectSaturdayVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.saturday), timeoutMs, soft);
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
    await expectPageTitle(this.page, 'My Attendance - BreezingMinds ESS', timeoutMs);
  }

  /** Text of any cell. row is 0-based; col is column name or 0-based index. */
  async getFcScrollgrid1TableText(row: number, col: number | string): Promise<string> {
    return this.fcScrollgrid1.getText(row, col);
  }

  /** All text values for a column across every row. */
  async getFcScrollgrid1TableColumn(col: number | string): Promise<string[]> {
    return this.fcScrollgrid1.getColumn(col);
  }

  /** All cell values for a row as { "Column Name": "value" }. */
  async getFcScrollgrid1TableRowData(row: number): Promise<Record<string, string>> {
    return this.fcScrollgrid1.getRowData(row);
  }

  /** First row where col equals value (exact). Pass exact=false for contains match. */
  async findFcScrollgrid1TableRow(col: number | string, value: string, exact = true): Promise<number> {
    return this.fcScrollgrid1.findRow(col, value, exact);
  }

  /** First row where any cell contains text (case-insensitive). */
  async findFcScrollgrid1TableRowByText(text: string): Promise<number> {
    return this.fcScrollgrid1.findRowByText(text);
  }

  /** Total number of body rows. */
  async getFcScrollgrid1TableRowCount(): Promise<number> {
    return this.fcScrollgrid1.rowCount();
  }

  /** Click the <a> link inside a cell. */
  async clickFcScrollgrid1TableLink(row: number, col: number | string): Promise<void> {
    return this.fcScrollgrid1.clickLink(row, col);
  }

  /** href of the link inside a cell, or null if there is no link. */
  async getFcScrollgrid1TableLinkHref(row: number, col: number | string): Promise<string | null> {
    const cell = await this.fcScrollgrid1.cell(row, col);
    const link = cell.locator('a');
    return (await link.count()) > 0 ? link.getAttribute('href') : null;
  }

  /** Check the row selection checkbox (idempotent). */
  async checkFcScrollgrid1TableRow(row: number): Promise<void> {
    const cb = this.fcScrollgrid1.row(row).locator('input[type="checkbox"]').first();
    if (await cb.isChecked()) return;
    await cb.check({ force: true });
  }

  /** Uncheck the row selection checkbox (idempotent). */
  async uncheckFcScrollgrid1TableRow(row: number): Promise<void> {
    const cb = this.fcScrollgrid1.row(row).locator('input[type="checkbox"]').first();
    if (!(await cb.isChecked())) return;
    await cb.uncheck({ force: true });
  }

  /** Whether the row selection checkbox is currently checked. */
  async isFcScrollgrid1TableRowChecked(row: number): Promise<boolean> {
    return this.fcScrollgrid1.row(row).locator('input[type="checkbox"]').first().isChecked();
  }

  /** Current state of the toggle switch (role="switch") in the row — true = on/active. */
  async getFcScrollgrid1TableSwitchState(row: number): Promise<boolean> {
    return this.fcScrollgrid1.getSwitchState(row);
  }

  /** Toggle the switch in a row. Pass targetState=true/false to set explicitly. */
  async toggleFcScrollgrid1TableSwitch(row: number, targetState?: boolean): Promise<void> {
    return this.fcScrollgrid1.toggleSwitch(row, targetState);
  }

  /** Click a button in a row by optional label; omit label to click the last button (action menu). */
  async clickFcScrollgrid1TableButton(row: number, label?: string): Promise<void> {
    return this.fcScrollgrid1.clickButton(row, label);
  }

  /** Click a named option inside an already-open row action dropdown. */
  async clickFcScrollgrid1TableMenuOption(label: string): Promise<void> {
    return this.fcScrollgrid1.clickMenuOption(label);
  }

  /** Click a column header to sort. Call twice to reverse direction. */
  async sortFcScrollgrid1TableBy(col: string): Promise<void> {
    return this.fcScrollgrid1.sortBy(col);
  }

  /** Locator for any element inside a row — toggles, buttons, custom controls. */
  getFcScrollgrid1TableInRow(row: number, selector: string): Locator {
    return this.fcScrollgrid1.getInRow(row, selector);
  }

  /** Text of any cell. row is 0-based; col is column name or 0-based index. */
  async getFcScrollgrid1TableText(row: number, col: number | string): Promise<string> {
    return this.fcScrollgrid1.getText(row, col);
  }

  /** All text values for a column across every row. */
  async getFcScrollgrid1TableColumn(col: number | string): Promise<string[]> {
    return this.fcScrollgrid1.getColumn(col);
  }

  /** All cell values for a row as { "Column Name": "value" }. */
  async getFcScrollgrid1TableRowData(row: number): Promise<Record<string, string>> {
    return this.fcScrollgrid1.getRowData(row);
  }

  /** First row where col equals value (exact). Pass exact=false for contains match. */
  async findFcScrollgrid1TableRow(col: number | string, value: string, exact = true): Promise<number> {
    return this.fcScrollgrid1.findRow(col, value, exact);
  }

  /** First row where any cell contains text (case-insensitive). */
  async findFcScrollgrid1TableRowByText(text: string): Promise<number> {
    return this.fcScrollgrid1.findRowByText(text);
  }

  /** Total number of body rows. */
  async getFcScrollgrid1TableRowCount(): Promise<number> {
    return this.fcScrollgrid1.rowCount();
  }

  /** Click the <a> link inside a cell. */
  async clickFcScrollgrid1TableLink(row: number, col: number | string): Promise<void> {
    return this.fcScrollgrid1.clickLink(row, col);
  }

  /** href of the link inside a cell, or null if there is no link. */
  async getFcScrollgrid1TableLinkHref(row: number, col: number | string): Promise<string | null> {
    const cell = await this.fcScrollgrid1.cell(row, col);
    const link = cell.locator('a');
    return (await link.count()) > 0 ? link.getAttribute('href') : null;
  }

  /** Check the row selection checkbox (idempotent). */
  async checkFcScrollgrid1TableRow(row: number): Promise<void> {
    const cb = this.fcScrollgrid1.row(row).locator('input[type="checkbox"]').first();
    if (await cb.isChecked()) return;
    await cb.check({ force: true });
  }

  /** Uncheck the row selection checkbox (idempotent). */
  async uncheckFcScrollgrid1TableRow(row: number): Promise<void> {
    const cb = this.fcScrollgrid1.row(row).locator('input[type="checkbox"]').first();
    if (!(await cb.isChecked())) return;
    await cb.uncheck({ force: true });
  }

  /** Whether the row selection checkbox is currently checked. */
  async isFcScrollgrid1TableRowChecked(row: number): Promise<boolean> {
    return this.fcScrollgrid1.row(row).locator('input[type="checkbox"]').first().isChecked();
  }

  /** Current state of the toggle switch (role="switch") in the row — true = on/active. */
  async getFcScrollgrid1TableSwitchState(row: number): Promise<boolean> {
    return this.fcScrollgrid1.getSwitchState(row);
  }

  /** Toggle the switch in a row. Pass targetState=true/false to set explicitly. */
  async toggleFcScrollgrid1TableSwitch(row: number, targetState?: boolean): Promise<void> {
    return this.fcScrollgrid1.toggleSwitch(row, targetState);
  }

  /** Click a button in a row by optional label; omit label to click the last button (action menu). */
  async clickFcScrollgrid1TableButton(row: number, label?: string): Promise<void> {
    return this.fcScrollgrid1.clickButton(row, label);
  }

  /** Click a named option inside an already-open row action dropdown. */
  async clickFcScrollgrid1TableMenuOption(label: string): Promise<void> {
    return this.fcScrollgrid1.clickMenuOption(label);
  }

  /** Click a column header to sort. Call twice to reverse direction. */
  async sortFcScrollgrid1TableBy(col: string): Promise<void> {
    return this.fcScrollgrid1.sortBy(col);
  }

  /** Locator for any element inside a row — toggles, buttons, custom controls. */
  getFcScrollgrid1TableInRow(row: number, selector: string): Locator {
    return this.fcScrollgrid1.getInRow(row, selector);
  }

  async doubleClickAttendanceTimeOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.attendanceTimeOption));
  }

  async longPressAttendanceTimeOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.attendanceTimeOption));
  }

  async expectAttendanceTimeOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.attendanceTimeOption), timeoutMs);
  }

  async expectAttendanceTimeOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.attendanceTimeOption), expected, timeoutMs);
  }

  async expectAttendanceTimeOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.attendanceTimeOption), substring, timeoutMs);
  }

  async expectAttendanceTimeOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.attendanceTimeOption), value, timeoutMs);
  }

  async expectAttendanceTimeOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.attendanceTimeOption), timeoutMs);
  }

  async expectAttendanceTimeOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.attendanceTimeOption), timeoutMs);
  }

  async expectAttendanceTimeOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.attendanceTimeOption), timeoutMs);
  }

  async expectAttendanceTimeOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.attendanceTimeOption), timeoutMs);
  }

  async expectAttendanceTimeOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.attendanceTimeOption), timeoutMs);
  }

  async expectAttendanceTimeOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.attendanceTimeOption), count, timeoutMs);
  }

  async scrollAttendanceTimeOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.attendanceTimeOption));
  }

  async doubleClickMyAttendanceCorrection(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.myAttendanceCorrection));
  }

  async longPressMyAttendanceCorrection(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.myAttendanceCorrection));
  }

  async expectMyAttendanceCorrectionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.myAttendanceCorrection), timeoutMs);
  }

  async expectMyAttendanceCorrectionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.myAttendanceCorrection), expected, timeoutMs);
  }

  async expectMyAttendanceCorrectionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.myAttendanceCorrection), substring, timeoutMs);
  }

  async expectMyAttendanceCorrectionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.myAttendanceCorrection), value, timeoutMs);
  }

  async expectMyAttendanceCorrectionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.myAttendanceCorrection), timeoutMs);
  }

  async expectMyAttendanceCorrectionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.myAttendanceCorrection), timeoutMs);
  }

  async expectMyAttendanceCorrectionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.myAttendanceCorrection), timeoutMs);
  }

  async expectMyAttendanceCorrectionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.myAttendanceCorrection), timeoutMs);
  }

  async expectMyAttendanceCorrectionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.myAttendanceCorrection), timeoutMs);
  }

  async expectMyAttendanceCorrectionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.myAttendanceCorrection), count, timeoutMs);
  }

  async scrollMyAttendanceCorrectionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.myAttendanceCorrection));
  }

  async clickFcDom1(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.fcDom1));
  }

  async doubleClickFcDom1(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.fcDom1));
  }

  async longPressFcDom1(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.fcDom1));
  }

  async expectFcDom1Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.fcDom1), timeoutMs);
  }

  async expectFcDom1Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.fcDom1), expected, timeoutMs);
  }

  async expectFcDom1ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.fcDom1), substring, timeoutMs);
  }

  async expectFcDom1Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.fcDom1), value, timeoutMs);
  }

  async expectFcDom1Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.fcDom1), timeoutMs);
  }

  async expectFcDom1Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.fcDom1), timeoutMs);
  }

  async expectFcDom1Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.fcDom1), timeoutMs);
  }

  async expectFcDom1Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.fcDom1), timeoutMs);
  }

  async expectFcDom1Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.fcDom1), timeoutMs);
  }

  async expectFcDom1Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.fcDom1), count, timeoutMs);
  }

  async scrollFcDom1IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.fcDom1));
  }

  async longPressPreviousMonth(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.previousMonth));
  }

  async expectPreviousMonthHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.previousMonth), timeoutMs);
  }

  async expectPreviousMonthText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.previousMonth), expected, timeoutMs);
  }

  async expectPreviousMonthContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.previousMonth), substring, timeoutMs);
  }

  async expectPreviousMonthValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.previousMonth), value, timeoutMs);
  }

  async expectPreviousMonthEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.previousMonth), timeoutMs);
  }

  async expectPreviousMonthDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.previousMonth), timeoutMs);
  }

  async expectPreviousMonthChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.previousMonth), timeoutMs);
  }

  async expectPreviousMonthUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.previousMonth), timeoutMs);
  }

  async expectPreviousMonthFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.previousMonth), timeoutMs);
  }

  async expectPreviousMonthCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.previousMonth), count, timeoutMs);
  }

  async scrollPreviousMonthIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.previousMonth));
  }

  async longPressNextMonth(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.nextMonth));
  }

  async expectNextMonthHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.nextMonth), timeoutMs);
  }

  async expectNextMonthText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.nextMonth), expected, timeoutMs);
  }

  async expectNextMonthContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.nextMonth), substring, timeoutMs);
  }

  async expectNextMonthValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.nextMonth), value, timeoutMs);
  }

  async expectNextMonthEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.nextMonth), timeoutMs);
  }

  async expectNextMonthDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.nextMonth), timeoutMs);
  }

  async expectNextMonthChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.nextMonth), timeoutMs);
  }

  async expectNextMonthUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.nextMonth), timeoutMs);
  }

  async expectNextMonthFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.nextMonth), timeoutMs);
  }

  async expectNextMonthCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.nextMonth), count, timeoutMs);
  }

  async scrollNextMonthIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.nextMonth));
  }

  async doubleClickSunday(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.sunday));
  }

  async longPressSunday(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.sunday));
  }

  async expectSundayHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.sunday), timeoutMs);
  }

  async expectSundayText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.sunday), expected, timeoutMs);
  }

  async expectSundayContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.sunday), substring, timeoutMs);
  }

  async expectSundayValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.sunday), value, timeoutMs);
  }

  async expectSundayEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.sunday), timeoutMs);
  }

  async expectSundayDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.sunday), timeoutMs);
  }

  async expectSundayChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.sunday), timeoutMs);
  }

  async expectSundayUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.sunday), timeoutMs);
  }

  async expectSundayFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.sunday), timeoutMs);
  }

  async expectSundayCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.sunday), count, timeoutMs);
  }

  async scrollSundayIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.sunday));
  }

  async doubleClickMonday(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.monday));
  }

  async longPressMonday(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.monday));
  }

  async expectMondayHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.monday), timeoutMs);
  }

  async expectMondayText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.monday), expected, timeoutMs);
  }

  async expectMondayContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.monday), substring, timeoutMs);
  }

  async expectMondayValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.monday), value, timeoutMs);
  }

  async expectMondayEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.monday), timeoutMs);
  }

  async expectMondayDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.monday), timeoutMs);
  }

  async expectMondayChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.monday), timeoutMs);
  }

  async expectMondayUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.monday), timeoutMs);
  }

  async expectMondayFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.monday), timeoutMs);
  }

  async expectMondayCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.monday), count, timeoutMs);
  }

  async scrollMondayIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.monday));
  }

  async doubleClickTuesday(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.tuesday));
  }

  async longPressTuesday(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.tuesday));
  }

  async expectTuesdayHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.tuesday), timeoutMs);
  }

  async expectTuesdayText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.tuesday), expected, timeoutMs);
  }

  async expectTuesdayContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.tuesday), substring, timeoutMs);
  }

  async expectTuesdayValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.tuesday), value, timeoutMs);
  }

  async expectTuesdayEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.tuesday), timeoutMs);
  }

  async expectTuesdayDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.tuesday), timeoutMs);
  }

  async expectTuesdayChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.tuesday), timeoutMs);
  }

  async expectTuesdayUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.tuesday), timeoutMs);
  }

  async expectTuesdayFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.tuesday), timeoutMs);
  }

  async expectTuesdayCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.tuesday), count, timeoutMs);
  }

  async scrollTuesdayIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.tuesday));
  }

  async doubleClickWednesday(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.wednesday));
  }

  async longPressWednesday(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.wednesday));
  }

  async expectWednesdayHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.wednesday), timeoutMs);
  }

  async expectWednesdayText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.wednesday), expected, timeoutMs);
  }

  async expectWednesdayContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.wednesday), substring, timeoutMs);
  }

  async expectWednesdayValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.wednesday), value, timeoutMs);
  }

  async expectWednesdayEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.wednesday), timeoutMs);
  }

  async expectWednesdayDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.wednesday), timeoutMs);
  }

  async expectWednesdayChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.wednesday), timeoutMs);
  }

  async expectWednesdayUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.wednesday), timeoutMs);
  }

  async expectWednesdayFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.wednesday), timeoutMs);
  }

  async expectWednesdayCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.wednesday), count, timeoutMs);
  }

  async scrollWednesdayIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.wednesday));
  }

  async doubleClickThursday(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.thursday));
  }

  async longPressThursday(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.thursday));
  }

  async expectThursdayHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.thursday), timeoutMs);
  }

  async expectThursdayText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.thursday), expected, timeoutMs);
  }

  async expectThursdayContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.thursday), substring, timeoutMs);
  }

  async expectThursdayValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.thursday), value, timeoutMs);
  }

  async expectThursdayEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.thursday), timeoutMs);
  }

  async expectThursdayDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.thursday), timeoutMs);
  }

  async expectThursdayChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.thursday), timeoutMs);
  }

  async expectThursdayUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.thursday), timeoutMs);
  }

  async expectThursdayFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.thursday), timeoutMs);
  }

  async expectThursdayCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.thursday), count, timeoutMs);
  }

  async scrollThursdayIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.thursday));
  }

  async doubleClickFriday(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.friday));
  }

  async longPressFriday(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.friday));
  }

  async expectFridayHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.friday), timeoutMs);
  }

  async expectFridayText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.friday), expected, timeoutMs);
  }

  async expectFridayContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.friday), substring, timeoutMs);
  }

  async expectFridayValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.friday), value, timeoutMs);
  }

  async expectFridayEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.friday), timeoutMs);
  }

  async expectFridayDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.friday), timeoutMs);
  }

  async expectFridayChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.friday), timeoutMs);
  }

  async expectFridayUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.friday), timeoutMs);
  }

  async expectFridayFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.friday), timeoutMs);
  }

  async expectFridayCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.friday), count, timeoutMs);
  }

  async scrollFridayIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.friday));
  }

  async doubleClickSaturday(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.saturday));
  }

  async longPressSaturday(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.saturday));
  }

  async expectSaturdayHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.saturday), timeoutMs);
  }

  async expectSaturdayText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.saturday), expected, timeoutMs);
  }

  async expectSaturdayContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.saturday), substring, timeoutMs);
  }

  async expectSaturdayValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.saturday), value, timeoutMs);
  }

  async expectSaturdayEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.saturday), timeoutMs);
  }

  async expectSaturdayDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.saturday), timeoutMs);
  }

  async expectSaturdayChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.saturday), timeoutMs);
  }

  async expectSaturdayUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.saturday), timeoutMs);
  }

  async expectSaturdayFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.saturday), timeoutMs);
  }

  async expectSaturdayCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.saturday), count, timeoutMs);
  }

  async scrollSaturdayIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.saturday));
  }

  async clickEmployeeSelfService(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.employeeSelfService));
  }

  async expectEmployeeSelfServiceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.employeeSelfService), timeoutMs, soft);
  }

  async clickJagadeeshMLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.jagadeeshMLink));
  }

  async expectJagadeeshMLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.jagadeeshMLink), timeoutMs, soft);
  }

  async clickCover(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.cover));
  }

  async expectCoverVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.cover), timeoutMs, soft);
  }

  async clickDashboard(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.dashboard));
  }

  async expectDashboardVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.dashboard), timeoutMs, soft);
  }

  async clickMyWorkspace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.myWorkspace));
  }

  async expectMyWorkspaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.myWorkspace), timeoutMs, soft);
  }

  async clickAnnouncement(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.announcement));
  }

  async expectAnnouncementVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.announcement), timeoutMs, soft);
  }

  async clickApplyLeave(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.applyLeave));
  }

  async expectApplyLeaveVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.applyLeave), timeoutMs, soft);
  }

  async clickAttendanceTime(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.attendanceTime));
  }

  async expectAttendanceTimeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.attendanceTime), timeoutMs, soft);
  }

  async clickAttendanceAttendanceTime(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.attendanceAttendanceTime));
  }

  async expectAttendanceAttendanceTimeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.attendanceAttendanceTime), timeoutMs, soft);
  }

  async clickTimesheets(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.timesheets));
  }

  async expectTimesheetsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.timesheets), timeoutMs, soft);
  }

  async clickTimesheetUnlockRequests(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.timesheetUnlockRequests));
  }

  async expectTimesheetUnlockRequestsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.timesheetUnlockRequests), timeoutMs, soft);
  }

  async clickCompensationFinance(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.compensationFinance));
  }

  async expectCompensationFinanceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.compensationFinance), timeoutMs, soft);
  }

  async clickPerformanceReviews(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.performanceReviews));
  }

  async expectPerformanceReviewsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.performanceReviews), timeoutMs, soft);
  }

  async clickResignation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.resignation));
  }

  async expectResignationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.resignation), timeoutMs, soft);
  }

  async clickTeamWorkspace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.teamWorkspace));
  }

  async expectTeamWorkspaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.teamWorkspace), timeoutMs, soft);
  }

  async clickWorkPlace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.workPlace));
  }

  async expectWorkPlaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.workPlace), timeoutMs, soft);
  }

  async clickLogout(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.logout));
  }

  async expectLogoutVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.logout), timeoutMs, soft);
  }

  async clickHideNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.hideNavigation));
  }

  async expectHideNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.hideNavigation), timeoutMs, soft);
  }

  async clickMinifyNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.minifyNavigation));
  }

  async expectMinifyNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.minifyNavigation), timeoutMs, soft);
  }

  async clickLockNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.lockNavigation));
  }

  async expectLockNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.lockNavigation), timeoutMs, soft);
  }

  async clickYouGot0Unread(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.youGot0Unread));
  }

  async expectYouGot0UnreadVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.youGot0Unread), timeoutMs, soft);
  }

  async clickMyApps(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.myApps));
  }

  async expectMyAppsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.myApps), timeoutMs, soft);
  }

  async clickMyProfile(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.myProfile));
  }

  async expectMyProfileVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.myProfile), timeoutMs, soft);
  }

  async clickHome(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.home));
  }

  async expectHomeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.home), timeoutMs, soft);
  }

  async clickMyWorkspaceOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.myWorkspaceOption));
  }

  async expectMyWorkspaceOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.myWorkspaceOption), timeoutMs, soft);
  }

  async clickAttendance(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.attendance));
  }

  async expectAttendanceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.attendance), timeoutMs, soft);
  }

  async clickClose(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.close));
  }

  async doubleClickClose(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.close));
  }

  async expectCloseVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.close), timeoutMs, soft);
  }

  async clickCloseButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.closeButton));
  }

  async doubleClickCloseButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.closeButton));
  }

  async expectCloseButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.closeButton), timeoutMs, soft);
  }

  async clickBreezingMinds(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, MyAttendancePage.L.breezingMinds));
  }

  async expectBreezingMindsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, MyAttendancePage.L.breezingMinds), timeoutMs, soft);
  }

  async performLogout(): Promise<void> {
    await this.clickLogout();
  }

  async doubleClickEmployeeSelfService(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.employeeSelfService));
  }

  async longPressEmployeeSelfService(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.employeeSelfService));
  }

  async expectEmployeeSelfServiceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.employeeSelfService), expected, timeoutMs);
  }

  async expectEmployeeSelfServiceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.employeeSelfService), substring, timeoutMs);
  }

  async expectEmployeeSelfServiceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.employeeSelfService), value, timeoutMs);
  }

  async expectEmployeeSelfServiceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.employeeSelfService), count, timeoutMs);
  }

  async scrollEmployeeSelfServiceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.employeeSelfService));
  }

  async doubleClickJagadeeshMLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.jagadeeshMLink));
  }

  async longPressJagadeeshMLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.jagadeeshMLink));
  }

  async expectJagadeeshMLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.jagadeeshMLink), expected, timeoutMs);
  }

  async expectJagadeeshMLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.jagadeeshMLink), substring, timeoutMs);
  }

  async expectJagadeeshMLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.jagadeeshMLink), value, timeoutMs);
  }

  async expectJagadeeshMLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.jagadeeshMLink), count, timeoutMs);
  }

  async scrollJagadeeshMLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.jagadeeshMLink));
  }

  async doubleClickCover(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.cover));
  }

  async longPressCover(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.cover));
  }

  async expectCoverHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.cover), timeoutMs);
  }

  async expectCoverText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.cover), expected, timeoutMs);
  }

  async expectCoverContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.cover), substring, timeoutMs);
  }

  async expectCoverValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.cover), value, timeoutMs);
  }

  async expectCoverEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.cover), timeoutMs);
  }

  async expectCoverDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.cover), timeoutMs);
  }

  async expectCoverChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.cover), timeoutMs);
  }

  async expectCoverUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.cover), timeoutMs);
  }

  async expectCoverFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.cover), timeoutMs);
  }

  async expectCoverCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.cover), count, timeoutMs);
  }

  async scrollCoverIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.cover));
  }

  async doubleClickDashboard(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.dashboard));
  }

  async longPressDashboard(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.dashboard));
  }

  async expectDashboardHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.dashboard), timeoutMs);
  }

  async expectDashboardText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.dashboard), expected, timeoutMs);
  }

  async expectDashboardContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.dashboard), substring, timeoutMs);
  }

  async expectDashboardValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.dashboard), value, timeoutMs);
  }

  async expectDashboardEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.dashboard), timeoutMs);
  }

  async expectDashboardDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.dashboard), timeoutMs);
  }

  async expectDashboardChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.dashboard), timeoutMs);
  }

  async expectDashboardUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.dashboard), timeoutMs);
  }

  async expectDashboardFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.dashboard), timeoutMs);
  }

  async expectDashboardCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.dashboard), count, timeoutMs);
  }

  async scrollDashboardIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.dashboard));
  }

  async doubleClickMyWorkspace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.myWorkspace));
  }

  async longPressMyWorkspace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.myWorkspace));
  }

  async expectMyWorkspaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.myWorkspace), expected, timeoutMs);
  }

  async expectMyWorkspaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.myWorkspace), substring, timeoutMs);
  }

  async expectMyWorkspaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.myWorkspace), value, timeoutMs);
  }

  async expectMyWorkspaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.myWorkspace), count, timeoutMs);
  }

  async scrollMyWorkspaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.myWorkspace));
  }

  async doubleClickAnnouncement(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.announcement));
  }

  async longPressAnnouncement(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.announcement));
  }

  async expectAnnouncementHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.announcement), timeoutMs);
  }

  async expectAnnouncementText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.announcement), expected, timeoutMs);
  }

  async expectAnnouncementContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.announcement), substring, timeoutMs);
  }

  async expectAnnouncementValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.announcement), value, timeoutMs);
  }

  async expectAnnouncementEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.announcement), timeoutMs);
  }

  async expectAnnouncementDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.announcement), timeoutMs);
  }

  async expectAnnouncementChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.announcement), timeoutMs);
  }

  async expectAnnouncementUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.announcement), timeoutMs);
  }

  async expectAnnouncementFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.announcement), timeoutMs);
  }

  async expectAnnouncementCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.announcement), count, timeoutMs);
  }

  async scrollAnnouncementIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.announcement));
  }

  async doubleClickApplyLeave(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.applyLeave));
  }

  async longPressApplyLeave(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.applyLeave));
  }

  async expectApplyLeaveHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.applyLeave), expected, timeoutMs);
  }

  async expectApplyLeaveContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.applyLeave), substring, timeoutMs);
  }

  async expectApplyLeaveValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.applyLeave), value, timeoutMs);
  }

  async expectApplyLeaveEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.applyLeave), timeoutMs);
  }

  async expectApplyLeaveCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.applyLeave), count, timeoutMs);
  }

  async scrollApplyLeaveIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.applyLeave));
  }

  async doubleClickAttendanceTime(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.attendanceTime));
  }

  async longPressAttendanceTime(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.attendanceTime));
  }

  async expectAttendanceTimeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.attendanceTime), expected, timeoutMs);
  }

  async expectAttendanceTimeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.attendanceTime), substring, timeoutMs);
  }

  async expectAttendanceTimeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.attendanceTime), value, timeoutMs);
  }

  async expectAttendanceTimeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.attendanceTime), timeoutMs);
  }

  async expectAttendanceTimeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.attendanceTime), count, timeoutMs);
  }

  async scrollAttendanceTimeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.attendanceTime));
  }

  async doubleClickAttendanceAttendanceTime(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.attendanceAttendanceTime));
  }

  async longPressAttendanceAttendanceTime(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.attendanceAttendanceTime));
  }

  async expectAttendanceAttendanceTimeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.attendanceAttendanceTime), timeoutMs);
  }

  async expectAttendanceAttendanceTimeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.attendanceAttendanceTime), expected, timeoutMs);
  }

  async expectAttendanceAttendanceTimeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.attendanceAttendanceTime), substring, timeoutMs);
  }

  async expectAttendanceAttendanceTimeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.attendanceAttendanceTime), value, timeoutMs);
  }

  async expectAttendanceAttendanceTimeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.attendanceAttendanceTime), timeoutMs);
  }

  async expectAttendanceAttendanceTimeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.attendanceAttendanceTime), timeoutMs);
  }

  async expectAttendanceAttendanceTimeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.attendanceAttendanceTime), timeoutMs);
  }

  async expectAttendanceAttendanceTimeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.attendanceAttendanceTime), timeoutMs);
  }

  async expectAttendanceAttendanceTimeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.attendanceAttendanceTime), timeoutMs);
  }

  async expectAttendanceAttendanceTimeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.attendanceAttendanceTime), count, timeoutMs);
  }

  async scrollAttendanceAttendanceTimeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.attendanceAttendanceTime));
  }

  async doubleClickTimesheets(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.timesheets));
  }

  async longPressTimesheets(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.timesheets));
  }

  async expectTimesheetsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.timesheets), timeoutMs);
  }

  async expectTimesheetsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.timesheets), expected, timeoutMs);
  }

  async expectTimesheetsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.timesheets), substring, timeoutMs);
  }

  async expectTimesheetsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.timesheets), value, timeoutMs);
  }

  async expectTimesheetsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.timesheets), timeoutMs);
  }

  async expectTimesheetsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.timesheets), timeoutMs);
  }

  async expectTimesheetsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.timesheets), timeoutMs);
  }

  async expectTimesheetsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.timesheets), timeoutMs);
  }

  async expectTimesheetsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.timesheets), timeoutMs);
  }

  async expectTimesheetsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.timesheets), count, timeoutMs);
  }

  async scrollTimesheetsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.timesheets));
  }

  async doubleClickTimesheetUnlockRequests(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.timesheetUnlockRequests));
  }

  async longPressTimesheetUnlockRequests(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.timesheetUnlockRequests));
  }

  async expectTimesheetUnlockRequestsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.timesheetUnlockRequests), timeoutMs);
  }

  async expectTimesheetUnlockRequestsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.timesheetUnlockRequests), expected, timeoutMs);
  }

  async expectTimesheetUnlockRequestsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.timesheetUnlockRequests), substring, timeoutMs);
  }

  async expectTimesheetUnlockRequestsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.timesheetUnlockRequests), value, timeoutMs);
  }

  async expectTimesheetUnlockRequestsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.timesheetUnlockRequests), timeoutMs);
  }

  async expectTimesheetUnlockRequestsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.timesheetUnlockRequests), timeoutMs);
  }

  async expectTimesheetUnlockRequestsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.timesheetUnlockRequests), timeoutMs);
  }

  async expectTimesheetUnlockRequestsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.timesheetUnlockRequests), timeoutMs);
  }

  async expectTimesheetUnlockRequestsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.timesheetUnlockRequests), timeoutMs);
  }

  async expectTimesheetUnlockRequestsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.timesheetUnlockRequests), count, timeoutMs);
  }

  async scrollTimesheetUnlockRequestsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.timesheetUnlockRequests));
  }

  async doubleClickCompensationFinance(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.compensationFinance));
  }

  async longPressCompensationFinance(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.compensationFinance));
  }

  async expectCompensationFinanceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.compensationFinance), expected, timeoutMs);
  }

  async expectCompensationFinanceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.compensationFinance), substring, timeoutMs);
  }

  async expectCompensationFinanceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.compensationFinance), value, timeoutMs);
  }

  async expectCompensationFinanceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.compensationFinance), timeoutMs);
  }

  async expectCompensationFinanceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.compensationFinance), count, timeoutMs);
  }

  async scrollCompensationFinanceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.compensationFinance));
  }

  async doubleClickPerformanceReviews(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.performanceReviews));
  }

  async longPressPerformanceReviews(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.performanceReviews));
  }

  async expectPerformanceReviewsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.performanceReviews), expected, timeoutMs);
  }

  async expectPerformanceReviewsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.performanceReviews), substring, timeoutMs);
  }

  async expectPerformanceReviewsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.performanceReviews), value, timeoutMs);
  }

  async expectPerformanceReviewsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.performanceReviews), timeoutMs);
  }

  async expectPerformanceReviewsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.performanceReviews), count, timeoutMs);
  }

  async scrollPerformanceReviewsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.performanceReviews));
  }

  async doubleClickResignation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.resignation));
  }

  async longPressResignation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.resignation));
  }

  async expectResignationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.resignation), timeoutMs);
  }

  async expectResignationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.resignation), expected, timeoutMs);
  }

  async expectResignationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.resignation), substring, timeoutMs);
  }

  async expectResignationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.resignation), value, timeoutMs);
  }

  async expectResignationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.resignation), timeoutMs);
  }

  async expectResignationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.resignation), timeoutMs);
  }

  async expectResignationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.resignation), timeoutMs);
  }

  async expectResignationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.resignation), timeoutMs);
  }

  async expectResignationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.resignation), timeoutMs);
  }

  async expectResignationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.resignation), count, timeoutMs);
  }

  async scrollResignationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.resignation));
  }

  async doubleClickTeamWorkspace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.teamWorkspace));
  }

  async longPressTeamWorkspace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.teamWorkspace));
  }

  async expectTeamWorkspaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.teamWorkspace), expected, timeoutMs);
  }

  async expectTeamWorkspaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.teamWorkspace), substring, timeoutMs);
  }

  async expectTeamWorkspaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.teamWorkspace), value, timeoutMs);
  }

  async expectTeamWorkspaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.teamWorkspace), count, timeoutMs);
  }

  async scrollTeamWorkspaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.teamWorkspace));
  }

  async doubleClickWorkPlace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.workPlace));
  }

  async longPressWorkPlace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.workPlace));
  }

  async expectWorkPlaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.workPlace), expected, timeoutMs);
  }

  async expectWorkPlaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.workPlace), substring, timeoutMs);
  }

  async expectWorkPlaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.workPlace), value, timeoutMs);
  }

  async expectWorkPlaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.workPlace), count, timeoutMs);
  }

  async scrollWorkPlaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.workPlace));
  }

  async doubleClickLogout(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.logout));
  }

  async longPressLogout(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.logout));
  }

  async expectLogoutHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.logout), timeoutMs);
  }

  async expectLogoutText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.logout), expected, timeoutMs);
  }

  async expectLogoutContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.logout), substring, timeoutMs);
  }

  async expectLogoutValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.logout), value, timeoutMs);
  }

  async expectLogoutEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.logout), timeoutMs);
  }

  async expectLogoutDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.logout), timeoutMs);
  }

  async expectLogoutChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.logout), timeoutMs);
  }

  async expectLogoutUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.logout), timeoutMs);
  }

  async expectLogoutFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.logout), timeoutMs);
  }

  async expectLogoutCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.logout), count, timeoutMs);
  }

  async scrollLogoutIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.logout));
  }

  async doubleClickHideNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.hideNavigation));
  }

  async longPressHideNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.hideNavigation));
  }

  async expectHideNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.hideNavigation), expected, timeoutMs);
  }

  async expectHideNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.hideNavigation), substring, timeoutMs);
  }

  async expectHideNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.hideNavigation), value, timeoutMs);
  }

  async expectHideNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.hideNavigation), count, timeoutMs);
  }

  async scrollHideNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.hideNavigation));
  }

  async doubleClickMinifyNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.minifyNavigation));
  }

  async longPressMinifyNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.minifyNavigation));
  }

  async expectMinifyNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.minifyNavigation), expected, timeoutMs);
  }

  async expectMinifyNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.minifyNavigation), substring, timeoutMs);
  }

  async expectMinifyNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.minifyNavigation), value, timeoutMs);
  }

  async expectMinifyNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.minifyNavigation), count, timeoutMs);
  }

  async scrollMinifyNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.minifyNavigation));
  }

  async doubleClickLockNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.lockNavigation));
  }

  async longPressLockNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.lockNavigation));
  }

  async expectLockNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.lockNavigation), expected, timeoutMs);
  }

  async expectLockNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.lockNavigation), substring, timeoutMs);
  }

  async expectLockNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.lockNavigation), value, timeoutMs);
  }

  async expectLockNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.lockNavigation), count, timeoutMs);
  }

  async scrollLockNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.lockNavigation));
  }

  async doubleClickYouGot0Unread(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.youGot0Unread));
  }

  async longPressYouGot0Unread(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.youGot0Unread));
  }

  async expectYouGot0UnreadHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.youGot0Unread), expected, timeoutMs);
  }

  async expectYouGot0UnreadContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.youGot0Unread), substring, timeoutMs);
  }

  async expectYouGot0UnreadValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.youGot0Unread), value, timeoutMs);
  }

  async expectYouGot0UnreadEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.youGot0Unread), count, timeoutMs);
  }

  async scrollYouGot0UnreadIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.youGot0Unread));
  }

  async doubleClickMyApps(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.myApps));
  }

  async longPressMyApps(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.myApps));
  }

  async expectMyAppsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.myApps), timeoutMs);
  }

  async expectMyAppsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.myApps), expected, timeoutMs);
  }

  async expectMyAppsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.myApps), substring, timeoutMs);
  }

  async expectMyAppsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.myApps), value, timeoutMs);
  }

  async expectMyAppsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.myApps), timeoutMs);
  }

  async expectMyAppsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.myApps), timeoutMs);
  }

  async expectMyAppsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.myApps), timeoutMs);
  }

  async expectMyAppsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.myApps), timeoutMs);
  }

  async expectMyAppsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.myApps), timeoutMs);
  }

  async expectMyAppsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.myApps), count, timeoutMs);
  }

  async scrollMyAppsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.myApps));
  }

  async doubleClickMyProfile(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.myProfile));
  }

  async longPressMyProfile(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.myProfile));
  }

  async expectMyProfileHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.myProfile), timeoutMs);
  }

  async expectMyProfileText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.myProfile), expected, timeoutMs);
  }

  async expectMyProfileContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.myProfile), substring, timeoutMs);
  }

  async expectMyProfileValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.myProfile), value, timeoutMs);
  }

  async expectMyProfileEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.myProfile), timeoutMs);
  }

  async expectMyProfileDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.myProfile), timeoutMs);
  }

  async expectMyProfileChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.myProfile), timeoutMs);
  }

  async expectMyProfileUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.myProfile), timeoutMs);
  }

  async expectMyProfileFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.myProfile), timeoutMs);
  }

  async expectMyProfileCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.myProfile), count, timeoutMs);
  }

  async scrollMyProfileIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.myProfile));
  }

  async doubleClickHome(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.home));
  }

  async longPressHome(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.home));
  }

  async expectHomeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.home), timeoutMs);
  }

  async expectHomeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.home), expected, timeoutMs);
  }

  async expectHomeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.home), substring, timeoutMs);
  }

  async expectHomeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.home), value, timeoutMs);
  }

  async expectHomeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.home), timeoutMs);
  }

  async expectHomeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.home), timeoutMs);
  }

  async expectHomeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.home), timeoutMs);
  }

  async expectHomeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.home), timeoutMs);
  }

  async expectHomeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.home), timeoutMs);
  }

  async expectHomeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.home), count, timeoutMs);
  }

  async scrollHomeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.home));
  }

  async doubleClickMyWorkspaceOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.myWorkspaceOption));
  }

  async longPressMyWorkspaceOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.myWorkspaceOption));
  }

  async expectMyWorkspaceOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.myWorkspaceOption), expected, timeoutMs);
  }

  async expectMyWorkspaceOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.myWorkspaceOption), substring, timeoutMs);
  }

  async expectMyWorkspaceOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.myWorkspaceOption), value, timeoutMs);
  }

  async expectMyWorkspaceOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.myWorkspaceOption), timeoutMs);
  }

  async expectMyWorkspaceOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.myWorkspaceOption), count, timeoutMs);
  }

  async scrollMyWorkspaceOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.myWorkspaceOption));
  }

  async doubleClickAttendance(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.attendance));
  }

  async longPressAttendance(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.attendance));
  }

  async expectAttendanceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.attendance), timeoutMs);
  }

  async expectAttendanceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.attendance), expected, timeoutMs);
  }

  async expectAttendanceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.attendance), substring, timeoutMs);
  }

  async expectAttendanceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.attendance), value, timeoutMs);
  }

  async expectAttendanceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.attendance), timeoutMs);
  }

  async expectAttendanceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.attendance), timeoutMs);
  }

  async expectAttendanceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.attendance), timeoutMs);
  }

  async expectAttendanceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.attendance), timeoutMs);
  }

  async expectAttendanceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.attendance), timeoutMs);
  }

  async expectAttendanceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.attendance), count, timeoutMs);
  }

  async scrollAttendanceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.attendance));
  }

  async longPressClose(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.close));
  }

  async expectCloseHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.close), timeoutMs);
  }

  async expectCloseText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.close), expected, timeoutMs);
  }

  async expectCloseContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.close), substring, timeoutMs);
  }

  async expectCloseValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.close), value, timeoutMs);
  }

  async expectCloseEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.close), timeoutMs);
  }

  async expectCloseDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.close), timeoutMs);
  }

  async expectCloseChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.close), timeoutMs);
  }

  async expectCloseUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.close), timeoutMs);
  }

  async expectCloseFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.close), timeoutMs);
  }

  async expectCloseCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.close), count, timeoutMs);
  }

  async scrollCloseIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.close));
  }

  async longPressCloseButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.closeButton));
  }

  async expectCloseButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.closeButton), expected, timeoutMs);
  }

  async expectCloseButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.closeButton), substring, timeoutMs);
  }

  async expectCloseButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.closeButton), value, timeoutMs);
  }

  async expectCloseButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.closeButton), count, timeoutMs);
  }

  async scrollCloseButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.closeButton));
  }

  async doubleClickBreezingMinds(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, MyAttendancePage.L.breezingMinds));
  }

  async longPressBreezingMinds(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, MyAttendancePage.L.breezingMinds));
  }

  async expectBreezingMindsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, MyAttendancePage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, MyAttendancePage.L.breezingMinds), expected, timeoutMs);
  }

  async expectBreezingMindsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, MyAttendancePage.L.breezingMinds), substring, timeoutMs);
  }

  async expectBreezingMindsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, MyAttendancePage.L.breezingMinds), value, timeoutMs);
  }

  async expectBreezingMindsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, MyAttendancePage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, MyAttendancePage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, MyAttendancePage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, MyAttendancePage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, MyAttendancePage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, MyAttendancePage.L.breezingMinds), count, timeoutMs);
  }

  async scrollBreezingMindsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, MyAttendancePage.L.breezingMinds));
  }

}

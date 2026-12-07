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

export class EmployeeDirectoryPage {
  private static readonly L = {
    employeeSelfService: { strategy: 'role' as const, value: 'Employee Self Service', role: 'link', actionKind: 'link' as const },
    jagadeeshMLink: { strategy: 'text' as const, value: 'Jagadeesh M', role: 'generic', actionKind: 'link' as const },
    cover: { strategy: 'altText' as const, value: 'cover', role: 'img', actionKind: 'generic' as const },
    dashboard: { strategy: 'role' as const, value: 'Dashboard', role: 'link', actionKind: 'link' as const },
    myWorkspace: { strategy: 'title' as const, value: 'My Workspace', role: 'generic', actionKind: 'link' as const },
    teamWorkspace: { strategy: 'title' as const, value: 'Team Workspace', role: 'generic', actionKind: 'link' as const },
    workPlace: { strategy: 'title' as const, value: 'Work Place', role: 'generic', scope: 'ul.nav-menu > li', scopeText: 'Work Place', actionKind: 'link' as const },
    companyPolicies: { strategy: 'role' as const, value: 'Company Policies', role: 'link', actionKind: 'link' as const },
    employeeDirectoryWorkPlace: { strategy: 'role' as const, value: 'Employee Directory', role: 'link', scope: 'ul.nav-menu > li', scopeText: 'Work Place', actionKind: 'link' as const },
    employeeReferrals: { strategy: 'role' as const, value: 'Employee Referrals', role: 'link', actionKind: 'link' as const },
    escalationMatrix: { strategy: 'role' as const, value: 'Escalation Matrix', role: 'link', actionKind: 'link' as const },
    helpDirectory: { strategy: 'role' as const, value: 'Help Directory', role: 'link', actionKind: 'link' as const },
    holidayCalendar: { strategy: 'role' as const, value: 'Holiday Calendar', role: 'link', actionKind: 'link' as const },
    organizationStructure: { strategy: 'role' as const, value: 'Organization Structure', role: 'link', actionKind: 'link' as const },
    openPositions: { strategy: 'role' as const, value: 'Open Positions', role: 'link', actionKind: 'link' as const },
    logout: { strategy: 'css' as const, value: '#idLogout[title="Logout"]', role: 'generic', actionKind: 'link' as const },
    hideNavigation: { strategy: 'title' as const, value: 'Hide Navigation', role: 'link', actionKind: 'link' as const },
    minifyNavigation: { strategy: 'title' as const, value: 'Minify Navigation', role: 'link', actionKind: 'link' as const },
    lockNavigation: { strategy: 'title' as const, value: 'Lock Navigation', role: 'link', actionKind: 'link' as const },
    youGot0Unread: { strategy: 'css' as const, value: '#notificationTrigger[title="You got 0 unread notifications"]', role: 'link', actionKind: 'link' as const },
    myApps: { strategy: 'title' as const, value: 'My Apps', role: 'link', actionKind: 'link' as const },
    myProfile: { strategy: 'title' as const, value: 'My Profile', role: 'link', actionKind: 'link' as const },
    home: { strategy: 'role' as const, value: 'Home', role: 'link', actionKind: 'link' as const },
    workPlaceOption: { strategy: 'role' as const, value: 'Work Place', role: 'option', actionKind: 'generic' as const },
    employeeDirectory: { strategy: 'role' as const, value: 'Employee Directory', role: 'option', actionKind: 'generic' as const },
    close: { strategy: 'role' as const, value: '×', role: 'button', actionKind: 'button' as const },
    closeButton: { strategy: 'role' as const, value: '×', role: 'button', actionKind: 'button' as const },
    searchFilter: { strategy: 'role' as const, value: 'Search & Filter', role: 'heading', level: 2, actionKind: 'text' as const },
    searchEmployee: { strategy: 'css' as const, value: '#searchEmployee[name="searchEmployee"]', role: 'textbox', actionKind: 'textbox' as const },
    searchTechnology: { strategy: 'css' as const, value: '#searchTechnology[name="searchTechnology"]', role: 'textbox', actionKind: 'textbox' as const },
    workLocation: { strategy: 'css' as const, value: '#workLocation[name="workLocation"]', role: 'combobox', actionKind: 'combobox' as const },
    workLocationWorkLocation: { strategy: 'role' as const, value: 'Work Location', role: 'combobox', actionKind: 'generic' as const },
    workLocation2: { strategy: 'css' as const, value: '#select2-workLocation-container', role: 'textbox', actionKind: 'generic' as const },
    myTeam: { strategy: 'css' as const, value: '#myTeam[name="myTeam"]', role: 'checkbox', actionKind: 'checkbox' as const },
    search: { strategy: 'css' as const, value: '#search-button', role: 'button', actionKind: 'button' as const },
    reset: { strategy: 'css' as const, value: '#reset-button', role: 'button', actionKind: 'button' as const },
    previous: { strategy: 'role' as const, value: '« Previous', role: 'option', actionKind: 'generic' as const },
    option: { strategy: 'role' as const, value: '...', role: 'option', actionKind: 'generic' as const },
    next: { strategy: 'role' as const, value: 'Next »', role: 'link', actionKind: 'link' as const },
    breezingMinds: { strategy: 'role' as const, value: 'ESS', role: 'link', actionKind: 'link' as const },
  } as const;

  readonly idtable: WebTable; // columns: ["Emp ID", "Employee Details", "Designation", "Work Location", "Work Mode", "PMP", "Reporting Manager", "Primary Technology", "Secondary Technology"]

  constructor(private readonly page: Page) {
    this.idtable = webTable(this.page, '#idtable');
  }

  async clickEmployeeSelfService(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.employeeSelfService));
  }

  async expectEmployeeSelfServiceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.employeeSelfService), timeoutMs, soft);
  }

  async clickJagadeeshMLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.jagadeeshMLink));
  }

  async expectJagadeeshMLinkVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.jagadeeshMLink), timeoutMs, soft);
  }

  async clickCover(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.cover));
  }

  async expectCoverVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.cover), timeoutMs, soft);
  }

  async clickDashboard(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.dashboard));
  }

  async expectDashboardVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.dashboard), timeoutMs, soft);
  }

  async clickMyWorkspace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.myWorkspace));
  }

  async expectMyWorkspaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.myWorkspace), timeoutMs, soft);
  }

  async clickTeamWorkspace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.teamWorkspace));
  }

  async expectTeamWorkspaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.teamWorkspace), timeoutMs, soft);
  }

  async clickWorkPlace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.workPlace));
  }

  async expectWorkPlaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.workPlace), timeoutMs, soft);
  }

  async clickCompanyPolicies(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.companyPolicies));
  }

  async expectCompanyPoliciesVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.companyPolicies), timeoutMs, soft);
  }

  async clickEmployeeDirectoryWorkPlace(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.employeeDirectoryWorkPlace));
  }

  async expectEmployeeDirectoryWorkPlaceVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.employeeDirectoryWorkPlace), timeoutMs, soft);
  }

  async clickEmployeeReferrals(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.employeeReferrals));
  }

  async expectEmployeeReferralsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.employeeReferrals), timeoutMs, soft);
  }

  async clickEscalationMatrix(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.escalationMatrix));
  }

  async expectEscalationMatrixVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.escalationMatrix), timeoutMs, soft);
  }

  async clickHelpDirectory(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.helpDirectory));
  }

  async expectHelpDirectoryVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.helpDirectory), timeoutMs, soft);
  }

  async clickHolidayCalendar(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.holidayCalendar));
  }

  async expectHolidayCalendarVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.holidayCalendar), timeoutMs, soft);
  }

  async clickOrganizationStructure(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.organizationStructure));
  }

  async expectOrganizationStructureVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.organizationStructure), timeoutMs, soft);
  }

  async clickOpenPositions(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.openPositions));
  }

  async expectOpenPositionsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.openPositions), timeoutMs, soft);
  }

  async clickLogout(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.logout));
  }

  async expectLogoutVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.logout), timeoutMs, soft);
  }

  async clickHideNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.hideNavigation));
  }

  async expectHideNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.hideNavigation), timeoutMs, soft);
  }

  async clickMinifyNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.minifyNavigation));
  }

  async expectMinifyNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.minifyNavigation), timeoutMs, soft);
  }

  async clickLockNavigation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.lockNavigation));
  }

  async expectLockNavigationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.lockNavigation), timeoutMs, soft);
  }

  async clickYouGot0Unread(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.youGot0Unread));
  }

  async expectYouGot0UnreadVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.youGot0Unread), timeoutMs, soft);
  }

  async clickMyApps(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.myApps));
  }

  async expectMyAppsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.myApps), timeoutMs, soft);
  }

  async clickMyProfile(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.myProfile));
  }

  async expectMyProfileVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.myProfile), timeoutMs, soft);
  }

  async clickHome(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.home));
  }

  async expectHomeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.home), timeoutMs, soft);
  }

  async clickWorkPlaceOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.workPlaceOption));
  }

  async expectWorkPlaceOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.workPlaceOption), timeoutMs, soft);
  }

  async clickEmployeeDirectory(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.employeeDirectory));
  }

  async expectEmployeeDirectoryVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.employeeDirectory), timeoutMs, soft);
  }

  async clickClose(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.close));
  }

  async doubleClickClose(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.close));
  }

  async expectCloseVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.close), timeoutMs, soft);
  }

  async clickCloseButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.closeButton));
  }

  async doubleClickCloseButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.closeButton));
  }

  async expectCloseButtonVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.closeButton), timeoutMs, soft);
  }

  async getInnerTextSearchFilter(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.searchFilter));
  }

  async expectSearchFilterVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.searchFilter), timeoutMs, soft);
  }

  async fillSearchEmployee(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.searchEmployee), value);
  }

  async clearSearchEmployee(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.searchEmployee));
  }

  async getSearchEmployeeValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.searchEmployee));
  }

  async expectSearchEmployeeVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.searchEmployee), timeoutMs, soft);
  }

  async fillSearchTechnology(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.searchTechnology), value);
  }

  async clearSearchTechnology(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.searchTechnology));
  }

  async getSearchTechnologyValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.searchTechnology));
  }

  async expectSearchTechnologyVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.searchTechnology), timeoutMs, soft);
  }

  async selectWorkLocation(value: string): Promise<void> {
    await selectOptionWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.workLocation), value);
  }

  async expectWorkLocationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.workLocation), timeoutMs, soft);
  }

  async clickWorkLocationWorkLocation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.workLocationWorkLocation));
  }

  async expectWorkLocationWorkLocationVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.workLocationWorkLocation), timeoutMs, soft);
  }

  async clickWorkLocation2(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.workLocation2));
  }

  async expectWorkLocation2Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.workLocation2), timeoutMs, soft);
  }

  async checkMyTeam(): Promise<void> {
    await checkWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.myTeam));
  }

  async uncheckMyTeam(): Promise<void> {
    await uncheckWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.myTeam));
  }

  async isMyTeamChecked(): Promise<boolean> {
    return webLocator(this.page, EmployeeDirectoryPage.L.myTeam).isChecked();
  }

  async expectMyTeamVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.myTeam), timeoutMs, soft);
  }

  async expectMyTeamChecked(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.myTeam), timeoutMs, soft);
  }

  async clickSearch(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.search));
  }

  async doubleClickSearch(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.search));
  }

  async expectSearchVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.search), timeoutMs, soft);
  }

  async clickReset(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.reset));
  }

  async doubleClickReset(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.reset));
  }

  async expectResetVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.reset), timeoutMs, soft);
  }

  async clickPrevious(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.previous));
  }

  async expectPreviousVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.previous), timeoutMs, soft);
  }

  async clickOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.option));
  }

  async expectOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.option), timeoutMs, soft);
  }

  async clickNext(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.next));
  }

  async expectNextVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.next), timeoutMs, soft);
  }

  async clickBreezingMinds(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.breezingMinds));
  }

  async expectBreezingMindsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, EmployeeDirectoryPage.L.breezingMinds), timeoutMs, soft);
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
    await expectPageTitle(this.page, 'Employee Directory - BreezingMinds ESS', timeoutMs);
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
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.employeeSelfService));
  }

  async longPressEmployeeSelfService(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.employeeSelfService));
  }

  async expectEmployeeSelfServiceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.employeeSelfService), expected, timeoutMs);
  }

  async expectEmployeeSelfServiceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.employeeSelfService), substring, timeoutMs);
  }

  async expectEmployeeSelfServiceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.employeeSelfService), value, timeoutMs);
  }

  async expectEmployeeSelfServiceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.employeeSelfService), timeoutMs);
  }

  async expectEmployeeSelfServiceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.employeeSelfService), count, timeoutMs);
  }

  async scrollEmployeeSelfServiceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.employeeSelfService));
  }

  async doubleClickJagadeeshMLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.jagadeeshMLink));
  }

  async longPressJagadeeshMLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.jagadeeshMLink));
  }

  async expectJagadeeshMLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.jagadeeshMLink), expected, timeoutMs);
  }

  async expectJagadeeshMLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.jagadeeshMLink), substring, timeoutMs);
  }

  async expectJagadeeshMLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.jagadeeshMLink), value, timeoutMs);
  }

  async expectJagadeeshMLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.jagadeeshMLink), timeoutMs);
  }

  async expectJagadeeshMLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.jagadeeshMLink), count, timeoutMs);
  }

  async scrollJagadeeshMLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.jagadeeshMLink));
  }

  async doubleClickCover(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.cover));
  }

  async longPressCover(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.cover));
  }

  async expectCoverHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.cover), timeoutMs);
  }

  async expectCoverText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.cover), expected, timeoutMs);
  }

  async expectCoverContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.cover), substring, timeoutMs);
  }

  async expectCoverValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.cover), value, timeoutMs);
  }

  async expectCoverEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.cover), timeoutMs);
  }

  async expectCoverDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.cover), timeoutMs);
  }

  async expectCoverChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.cover), timeoutMs);
  }

  async expectCoverUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.cover), timeoutMs);
  }

  async expectCoverFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.cover), timeoutMs);
  }

  async expectCoverCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.cover), count, timeoutMs);
  }

  async scrollCoverIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.cover));
  }

  async doubleClickDashboard(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.dashboard));
  }

  async longPressDashboard(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.dashboard));
  }

  async expectDashboardHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.dashboard), timeoutMs);
  }

  async expectDashboardText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.dashboard), expected, timeoutMs);
  }

  async expectDashboardContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.dashboard), substring, timeoutMs);
  }

  async expectDashboardValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.dashboard), value, timeoutMs);
  }

  async expectDashboardEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.dashboard), timeoutMs);
  }

  async expectDashboardDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.dashboard), timeoutMs);
  }

  async expectDashboardChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.dashboard), timeoutMs);
  }

  async expectDashboardUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.dashboard), timeoutMs);
  }

  async expectDashboardFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.dashboard), timeoutMs);
  }

  async expectDashboardCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.dashboard), count, timeoutMs);
  }

  async scrollDashboardIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.dashboard));
  }

  async doubleClickMyWorkspace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.myWorkspace));
  }

  async longPressMyWorkspace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.myWorkspace));
  }

  async expectMyWorkspaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.myWorkspace), expected, timeoutMs);
  }

  async expectMyWorkspaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.myWorkspace), substring, timeoutMs);
  }

  async expectMyWorkspaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.myWorkspace), value, timeoutMs);
  }

  async expectMyWorkspaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.myWorkspace), timeoutMs);
  }

  async expectMyWorkspaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.myWorkspace), count, timeoutMs);
  }

  async scrollMyWorkspaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.myWorkspace));
  }

  async doubleClickTeamWorkspace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.teamWorkspace));
  }

  async longPressTeamWorkspace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.teamWorkspace));
  }

  async expectTeamWorkspaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.teamWorkspace), expected, timeoutMs);
  }

  async expectTeamWorkspaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.teamWorkspace), substring, timeoutMs);
  }

  async expectTeamWorkspaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.teamWorkspace), value, timeoutMs);
  }

  async expectTeamWorkspaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.teamWorkspace), timeoutMs);
  }

  async expectTeamWorkspaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.teamWorkspace), count, timeoutMs);
  }

  async scrollTeamWorkspaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.teamWorkspace));
  }

  async doubleClickWorkPlace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.workPlace));
  }

  async longPressWorkPlace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.workPlace));
  }

  async expectWorkPlaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.workPlace), expected, timeoutMs);
  }

  async expectWorkPlaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.workPlace), substring, timeoutMs);
  }

  async expectWorkPlaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.workPlace), value, timeoutMs);
  }

  async expectWorkPlaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.workPlace), timeoutMs);
  }

  async expectWorkPlaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.workPlace), count, timeoutMs);
  }

  async scrollWorkPlaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.workPlace));
  }

  async doubleClickCompanyPolicies(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.companyPolicies));
  }

  async longPressCompanyPolicies(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.companyPolicies));
  }

  async expectCompanyPoliciesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.companyPolicies), timeoutMs);
  }

  async expectCompanyPoliciesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.companyPolicies), expected, timeoutMs);
  }

  async expectCompanyPoliciesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.companyPolicies), substring, timeoutMs);
  }

  async expectCompanyPoliciesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.companyPolicies), value, timeoutMs);
  }

  async expectCompanyPoliciesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.companyPolicies), timeoutMs);
  }

  async expectCompanyPoliciesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.companyPolicies), timeoutMs);
  }

  async expectCompanyPoliciesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.companyPolicies), timeoutMs);
  }

  async expectCompanyPoliciesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.companyPolicies), timeoutMs);
  }

  async expectCompanyPoliciesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.companyPolicies), timeoutMs);
  }

  async expectCompanyPoliciesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.companyPolicies), count, timeoutMs);
  }

  async scrollCompanyPoliciesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.companyPolicies));
  }

  async doubleClickEmployeeDirectoryWorkPlace(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.employeeDirectoryWorkPlace));
  }

  async longPressEmployeeDirectoryWorkPlace(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.employeeDirectoryWorkPlace));
  }

  async expectEmployeeDirectoryWorkPlaceHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.employeeDirectoryWorkPlace), timeoutMs);
  }

  async expectEmployeeDirectoryWorkPlaceText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.employeeDirectoryWorkPlace), expected, timeoutMs);
  }

  async expectEmployeeDirectoryWorkPlaceContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.employeeDirectoryWorkPlace), substring, timeoutMs);
  }

  async expectEmployeeDirectoryWorkPlaceValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.employeeDirectoryWorkPlace), value, timeoutMs);
  }

  async expectEmployeeDirectoryWorkPlaceEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.employeeDirectoryWorkPlace), timeoutMs);
  }

  async expectEmployeeDirectoryWorkPlaceDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.employeeDirectoryWorkPlace), timeoutMs);
  }

  async expectEmployeeDirectoryWorkPlaceChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.employeeDirectoryWorkPlace), timeoutMs);
  }

  async expectEmployeeDirectoryWorkPlaceUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.employeeDirectoryWorkPlace), timeoutMs);
  }

  async expectEmployeeDirectoryWorkPlaceFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.employeeDirectoryWorkPlace), timeoutMs);
  }

  async expectEmployeeDirectoryWorkPlaceCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.employeeDirectoryWorkPlace), count, timeoutMs);
  }

  async scrollEmployeeDirectoryWorkPlaceIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.employeeDirectoryWorkPlace));
  }

  async doubleClickEmployeeReferrals(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.employeeReferrals));
  }

  async longPressEmployeeReferrals(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.employeeReferrals));
  }

  async expectEmployeeReferralsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.employeeReferrals), timeoutMs);
  }

  async expectEmployeeReferralsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.employeeReferrals), expected, timeoutMs);
  }

  async expectEmployeeReferralsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.employeeReferrals), substring, timeoutMs);
  }

  async expectEmployeeReferralsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.employeeReferrals), value, timeoutMs);
  }

  async expectEmployeeReferralsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.employeeReferrals), timeoutMs);
  }

  async expectEmployeeReferralsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.employeeReferrals), timeoutMs);
  }

  async expectEmployeeReferralsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.employeeReferrals), timeoutMs);
  }

  async expectEmployeeReferralsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.employeeReferrals), timeoutMs);
  }

  async expectEmployeeReferralsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.employeeReferrals), timeoutMs);
  }

  async expectEmployeeReferralsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.employeeReferrals), count, timeoutMs);
  }

  async scrollEmployeeReferralsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.employeeReferrals));
  }

  async doubleClickEscalationMatrix(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.escalationMatrix));
  }

  async longPressEscalationMatrix(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.escalationMatrix));
  }

  async expectEscalationMatrixHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.escalationMatrix), timeoutMs);
  }

  async expectEscalationMatrixText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.escalationMatrix), expected, timeoutMs);
  }

  async expectEscalationMatrixContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.escalationMatrix), substring, timeoutMs);
  }

  async expectEscalationMatrixValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.escalationMatrix), value, timeoutMs);
  }

  async expectEscalationMatrixEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.escalationMatrix), timeoutMs);
  }

  async expectEscalationMatrixDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.escalationMatrix), timeoutMs);
  }

  async expectEscalationMatrixChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.escalationMatrix), timeoutMs);
  }

  async expectEscalationMatrixUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.escalationMatrix), timeoutMs);
  }

  async expectEscalationMatrixFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.escalationMatrix), timeoutMs);
  }

  async expectEscalationMatrixCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.escalationMatrix), count, timeoutMs);
  }

  async scrollEscalationMatrixIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.escalationMatrix));
  }

  async doubleClickHelpDirectory(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.helpDirectory));
  }

  async longPressHelpDirectory(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.helpDirectory));
  }

  async expectHelpDirectoryHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.helpDirectory), timeoutMs);
  }

  async expectHelpDirectoryText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.helpDirectory), expected, timeoutMs);
  }

  async expectHelpDirectoryContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.helpDirectory), substring, timeoutMs);
  }

  async expectHelpDirectoryValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.helpDirectory), value, timeoutMs);
  }

  async expectHelpDirectoryEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.helpDirectory), timeoutMs);
  }

  async expectHelpDirectoryDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.helpDirectory), timeoutMs);
  }

  async expectHelpDirectoryChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.helpDirectory), timeoutMs);
  }

  async expectHelpDirectoryUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.helpDirectory), timeoutMs);
  }

  async expectHelpDirectoryFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.helpDirectory), timeoutMs);
  }

  async expectHelpDirectoryCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.helpDirectory), count, timeoutMs);
  }

  async scrollHelpDirectoryIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.helpDirectory));
  }

  async doubleClickHolidayCalendar(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.holidayCalendar));
  }

  async longPressHolidayCalendar(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.holidayCalendar));
  }

  async expectHolidayCalendarHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.holidayCalendar), timeoutMs);
  }

  async expectHolidayCalendarText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.holidayCalendar), expected, timeoutMs);
  }

  async expectHolidayCalendarContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.holidayCalendar), substring, timeoutMs);
  }

  async expectHolidayCalendarValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.holidayCalendar), value, timeoutMs);
  }

  async expectHolidayCalendarEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.holidayCalendar), timeoutMs);
  }

  async expectHolidayCalendarDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.holidayCalendar), timeoutMs);
  }

  async expectHolidayCalendarChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.holidayCalendar), timeoutMs);
  }

  async expectHolidayCalendarUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.holidayCalendar), timeoutMs);
  }

  async expectHolidayCalendarFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.holidayCalendar), timeoutMs);
  }

  async expectHolidayCalendarCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.holidayCalendar), count, timeoutMs);
  }

  async scrollHolidayCalendarIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.holidayCalendar));
  }

  async doubleClickOrganizationStructure(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.organizationStructure));
  }

  async longPressOrganizationStructure(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.organizationStructure));
  }

  async expectOrganizationStructureHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.organizationStructure), timeoutMs);
  }

  async expectOrganizationStructureText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.organizationStructure), expected, timeoutMs);
  }

  async expectOrganizationStructureContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.organizationStructure), substring, timeoutMs);
  }

  async expectOrganizationStructureValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.organizationStructure), value, timeoutMs);
  }

  async expectOrganizationStructureEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.organizationStructure), timeoutMs);
  }

  async expectOrganizationStructureDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.organizationStructure), timeoutMs);
  }

  async expectOrganizationStructureChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.organizationStructure), timeoutMs);
  }

  async expectOrganizationStructureUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.organizationStructure), timeoutMs);
  }

  async expectOrganizationStructureFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.organizationStructure), timeoutMs);
  }

  async expectOrganizationStructureCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.organizationStructure), count, timeoutMs);
  }

  async scrollOrganizationStructureIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.organizationStructure));
  }

  async doubleClickOpenPositions(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.openPositions));
  }

  async longPressOpenPositions(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.openPositions));
  }

  async expectOpenPositionsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.openPositions), timeoutMs);
  }

  async expectOpenPositionsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.openPositions), expected, timeoutMs);
  }

  async expectOpenPositionsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.openPositions), substring, timeoutMs);
  }

  async expectOpenPositionsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.openPositions), value, timeoutMs);
  }

  async expectOpenPositionsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.openPositions), timeoutMs);
  }

  async expectOpenPositionsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.openPositions), timeoutMs);
  }

  async expectOpenPositionsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.openPositions), timeoutMs);
  }

  async expectOpenPositionsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.openPositions), timeoutMs);
  }

  async expectOpenPositionsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.openPositions), timeoutMs);
  }

  async expectOpenPositionsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.openPositions), count, timeoutMs);
  }

  async scrollOpenPositionsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.openPositions));
  }

  async doubleClickLogout(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.logout));
  }

  async longPressLogout(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.logout));
  }

  async expectLogoutHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.logout), timeoutMs);
  }

  async expectLogoutText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.logout), expected, timeoutMs);
  }

  async expectLogoutContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.logout), substring, timeoutMs);
  }

  async expectLogoutValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.logout), value, timeoutMs);
  }

  async expectLogoutEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.logout), timeoutMs);
  }

  async expectLogoutDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.logout), timeoutMs);
  }

  async expectLogoutChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.logout), timeoutMs);
  }

  async expectLogoutUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.logout), timeoutMs);
  }

  async expectLogoutFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.logout), timeoutMs);
  }

  async expectLogoutCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.logout), count, timeoutMs);
  }

  async scrollLogoutIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.logout));
  }

  async doubleClickHideNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.hideNavigation));
  }

  async longPressHideNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.hideNavigation));
  }

  async expectHideNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.hideNavigation), expected, timeoutMs);
  }

  async expectHideNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.hideNavigation), substring, timeoutMs);
  }

  async expectHideNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.hideNavigation), value, timeoutMs);
  }

  async expectHideNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.hideNavigation), timeoutMs);
  }

  async expectHideNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.hideNavigation), count, timeoutMs);
  }

  async scrollHideNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.hideNavigation));
  }

  async doubleClickMinifyNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.minifyNavigation));
  }

  async longPressMinifyNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.minifyNavigation));
  }

  async expectMinifyNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.minifyNavigation), expected, timeoutMs);
  }

  async expectMinifyNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.minifyNavigation), substring, timeoutMs);
  }

  async expectMinifyNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.minifyNavigation), value, timeoutMs);
  }

  async expectMinifyNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.minifyNavigation), timeoutMs);
  }

  async expectMinifyNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.minifyNavigation), count, timeoutMs);
  }

  async scrollMinifyNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.minifyNavigation));
  }

  async doubleClickLockNavigation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.lockNavigation));
  }

  async longPressLockNavigation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.lockNavigation));
  }

  async expectLockNavigationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.lockNavigation), expected, timeoutMs);
  }

  async expectLockNavigationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.lockNavigation), substring, timeoutMs);
  }

  async expectLockNavigationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.lockNavigation), value, timeoutMs);
  }

  async expectLockNavigationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.lockNavigation), timeoutMs);
  }

  async expectLockNavigationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.lockNavigation), count, timeoutMs);
  }

  async scrollLockNavigationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.lockNavigation));
  }

  async doubleClickYouGot0Unread(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.youGot0Unread));
  }

  async longPressYouGot0Unread(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.youGot0Unread));
  }

  async expectYouGot0UnreadHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.youGot0Unread), expected, timeoutMs);
  }

  async expectYouGot0UnreadContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.youGot0Unread), substring, timeoutMs);
  }

  async expectYouGot0UnreadValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.youGot0Unread), value, timeoutMs);
  }

  async expectYouGot0UnreadEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.youGot0Unread), timeoutMs);
  }

  async expectYouGot0UnreadCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.youGot0Unread), count, timeoutMs);
  }

  async scrollYouGot0UnreadIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.youGot0Unread));
  }

  async doubleClickMyApps(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.myApps));
  }

  async longPressMyApps(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.myApps));
  }

  async expectMyAppsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.myApps), timeoutMs);
  }

  async expectMyAppsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.myApps), expected, timeoutMs);
  }

  async expectMyAppsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.myApps), substring, timeoutMs);
  }

  async expectMyAppsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.myApps), value, timeoutMs);
  }

  async expectMyAppsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.myApps), timeoutMs);
  }

  async expectMyAppsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.myApps), timeoutMs);
  }

  async expectMyAppsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.myApps), timeoutMs);
  }

  async expectMyAppsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.myApps), timeoutMs);
  }

  async expectMyAppsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.myApps), timeoutMs);
  }

  async expectMyAppsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.myApps), count, timeoutMs);
  }

  async scrollMyAppsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.myApps));
  }

  async doubleClickMyProfile(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.myProfile));
  }

  async longPressMyProfile(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.myProfile));
  }

  async expectMyProfileHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.myProfile), expected, timeoutMs);
  }

  async expectMyProfileContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.myProfile), substring, timeoutMs);
  }

  async expectMyProfileValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.myProfile), value, timeoutMs);
  }

  async expectMyProfileEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.myProfile), timeoutMs);
  }

  async expectMyProfileCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.myProfile), count, timeoutMs);
  }

  async scrollMyProfileIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.myProfile));
  }

  async doubleClickHome(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.home));
  }

  async longPressHome(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.home));
  }

  async expectHomeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.home), timeoutMs);
  }

  async expectHomeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.home), expected, timeoutMs);
  }

  async expectHomeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.home), substring, timeoutMs);
  }

  async expectHomeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.home), value, timeoutMs);
  }

  async expectHomeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.home), timeoutMs);
  }

  async expectHomeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.home), timeoutMs);
  }

  async expectHomeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.home), timeoutMs);
  }

  async expectHomeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.home), timeoutMs);
  }

  async expectHomeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.home), timeoutMs);
  }

  async expectHomeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.home), count, timeoutMs);
  }

  async scrollHomeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.home));
  }

  async doubleClickWorkPlaceOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.workPlaceOption));
  }

  async longPressWorkPlaceOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.workPlaceOption));
  }

  async expectWorkPlaceOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.workPlaceOption), timeoutMs);
  }

  async expectWorkPlaceOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.workPlaceOption), expected, timeoutMs);
  }

  async expectWorkPlaceOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.workPlaceOption), substring, timeoutMs);
  }

  async expectWorkPlaceOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.workPlaceOption), value, timeoutMs);
  }

  async expectWorkPlaceOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.workPlaceOption), timeoutMs);
  }

  async expectWorkPlaceOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.workPlaceOption), timeoutMs);
  }

  async expectWorkPlaceOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.workPlaceOption), timeoutMs);
  }

  async expectWorkPlaceOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.workPlaceOption), timeoutMs);
  }

  async expectWorkPlaceOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.workPlaceOption), timeoutMs);
  }

  async expectWorkPlaceOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.workPlaceOption), count, timeoutMs);
  }

  async scrollWorkPlaceOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.workPlaceOption));
  }

  async doubleClickEmployeeDirectory(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.employeeDirectory));
  }

  async longPressEmployeeDirectory(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.employeeDirectory));
  }

  async expectEmployeeDirectoryHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.employeeDirectory), timeoutMs);
  }

  async expectEmployeeDirectoryText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.employeeDirectory), expected, timeoutMs);
  }

  async expectEmployeeDirectoryContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.employeeDirectory), substring, timeoutMs);
  }

  async expectEmployeeDirectoryValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.employeeDirectory), value, timeoutMs);
  }

  async expectEmployeeDirectoryEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.employeeDirectory), timeoutMs);
  }

  async expectEmployeeDirectoryDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.employeeDirectory), timeoutMs);
  }

  async expectEmployeeDirectoryChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.employeeDirectory), timeoutMs);
  }

  async expectEmployeeDirectoryUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.employeeDirectory), timeoutMs);
  }

  async expectEmployeeDirectoryFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.employeeDirectory), timeoutMs);
  }

  async expectEmployeeDirectoryCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.employeeDirectory), count, timeoutMs);
  }

  async scrollEmployeeDirectoryIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.employeeDirectory));
  }

  async longPressClose(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.close));
  }

  async expectCloseHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.close), timeoutMs);
  }

  async expectCloseText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.close), expected, timeoutMs);
  }

  async expectCloseContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.close), substring, timeoutMs);
  }

  async expectCloseValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.close), value, timeoutMs);
  }

  async expectCloseEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.close), timeoutMs);
  }

  async expectCloseDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.close), timeoutMs);
  }

  async expectCloseChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.close), timeoutMs);
  }

  async expectCloseUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.close), timeoutMs);
  }

  async expectCloseFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.close), timeoutMs);
  }

  async expectCloseCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.close), count, timeoutMs);
  }

  async scrollCloseIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.close));
  }

  async longPressCloseButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.closeButton));
  }

  async expectCloseButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.closeButton), expected, timeoutMs);
  }

  async expectCloseButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.closeButton), substring, timeoutMs);
  }

  async expectCloseButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.closeButton), value, timeoutMs);
  }

  async expectCloseButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.closeButton), timeoutMs);
  }

  async expectCloseButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.closeButton), count, timeoutMs);
  }

  async scrollCloseButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.closeButton));
  }

  async clickSearchFilter(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.searchFilter));
  }

  async doubleClickSearchFilter(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.searchFilter));
  }

  async longPressSearchFilter(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.searchFilter));
  }

  async expectSearchFilterHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.searchFilter), expected, timeoutMs);
  }

  async expectSearchFilterContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.searchFilter), substring, timeoutMs);
  }

  async expectSearchFilterValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.searchFilter), value, timeoutMs);
  }

  async expectSearchFilterEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.searchFilter), timeoutMs);
  }

  async expectSearchFilterCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.searchFilter), count, timeoutMs);
  }

  async scrollSearchFilterIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.searchFilter));
  }

  async typeTextSearchEmployee(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.searchEmployee), value);
  }

  async expectSearchEmployeeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.searchEmployee), timeoutMs);
  }

  async expectSearchEmployeeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.searchEmployee), expected, timeoutMs);
  }

  async expectSearchEmployeeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.searchEmployee), substring, timeoutMs);
  }

  async expectSearchEmployeeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.searchEmployee), value, timeoutMs);
  }

  async expectSearchEmployeeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.searchEmployee), timeoutMs);
  }

  async expectSearchEmployeeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.searchEmployee), timeoutMs);
  }

  async expectSearchEmployeeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.searchEmployee), timeoutMs);
  }

  async expectSearchEmployeeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.searchEmployee), timeoutMs);
  }

  async expectSearchEmployeeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.searchEmployee), timeoutMs);
  }

  async expectSearchEmployeeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.searchEmployee), count, timeoutMs);
  }

  async scrollSearchEmployeeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.searchEmployee));
  }

  async typeTextSearchTechnology(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.searchTechnology), value);
  }

  async expectSearchTechnologyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.searchTechnology), timeoutMs);
  }

  async expectSearchTechnologyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.searchTechnology), expected, timeoutMs);
  }

  async expectSearchTechnologyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.searchTechnology), substring, timeoutMs);
  }

  async expectSearchTechnologyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.searchTechnology), value, timeoutMs);
  }

  async expectSearchTechnologyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.searchTechnology), timeoutMs);
  }

  async expectSearchTechnologyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.searchTechnology), timeoutMs);
  }

  async expectSearchTechnologyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.searchTechnology), timeoutMs);
  }

  async expectSearchTechnologyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.searchTechnology), timeoutMs);
  }

  async expectSearchTechnologyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.searchTechnology), timeoutMs);
  }

  async expectSearchTechnologyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.searchTechnology), count, timeoutMs);
  }

  async scrollSearchTechnologyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.searchTechnology));
  }

  async expectWorkLocationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.workLocation), timeoutMs);
  }

  async expectWorkLocationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.workLocation), expected, timeoutMs);
  }

  async expectWorkLocationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.workLocation), substring, timeoutMs);
  }

  async expectWorkLocationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.workLocation), value, timeoutMs);
  }

  async expectWorkLocationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.workLocation), timeoutMs);
  }

  async expectWorkLocationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.workLocation), timeoutMs);
  }

  async expectWorkLocationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.workLocation), timeoutMs);
  }

  async expectWorkLocationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.workLocation), timeoutMs);
  }

  async expectWorkLocationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.workLocation), timeoutMs);
  }

  async expectWorkLocationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.workLocation), count, timeoutMs);
  }

  async scrollWorkLocationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.workLocation));
  }

  async doubleClickWorkLocationWorkLocation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.workLocationWorkLocation));
  }

  async longPressWorkLocationWorkLocation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.workLocationWorkLocation));
  }

  async expectWorkLocationWorkLocationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.workLocationWorkLocation), timeoutMs);
  }

  async expectWorkLocationWorkLocationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.workLocationWorkLocation), expected, timeoutMs);
  }

  async expectWorkLocationWorkLocationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.workLocationWorkLocation), substring, timeoutMs);
  }

  async expectWorkLocationWorkLocationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.workLocationWorkLocation), value, timeoutMs);
  }

  async expectWorkLocationWorkLocationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.workLocationWorkLocation), timeoutMs);
  }

  async expectWorkLocationWorkLocationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.workLocationWorkLocation), timeoutMs);
  }

  async expectWorkLocationWorkLocationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.workLocationWorkLocation), timeoutMs);
  }

  async expectWorkLocationWorkLocationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.workLocationWorkLocation), timeoutMs);
  }

  async expectWorkLocationWorkLocationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.workLocationWorkLocation), timeoutMs);
  }

  async expectWorkLocationWorkLocationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.workLocationWorkLocation), count, timeoutMs);
  }

  async scrollWorkLocationWorkLocationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.workLocationWorkLocation));
  }

  async doubleClickWorkLocation2(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.workLocation2));
  }

  async longPressWorkLocation2(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.workLocation2));
  }

  async expectWorkLocation2Hidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.workLocation2), timeoutMs);
  }

  async expectWorkLocation2Text(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.workLocation2), expected, timeoutMs);
  }

  async expectWorkLocation2ContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.workLocation2), substring, timeoutMs);
  }

  async expectWorkLocation2Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.workLocation2), value, timeoutMs);
  }

  async expectWorkLocation2Enabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.workLocation2), timeoutMs);
  }

  async expectWorkLocation2Disabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.workLocation2), timeoutMs);
  }

  async expectWorkLocation2Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.workLocation2), timeoutMs);
  }

  async expectWorkLocation2Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.workLocation2), timeoutMs);
  }

  async expectWorkLocation2Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.workLocation2), timeoutMs);
  }

  async expectWorkLocation2Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.workLocation2), count, timeoutMs);
  }

  async scrollWorkLocation2IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.workLocation2));
  }

  async expectMyTeamHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.myTeam), timeoutMs);
  }

  async expectMyTeamText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.myTeam), expected, timeoutMs);
  }

  async expectMyTeamContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.myTeam), substring, timeoutMs);
  }

  async expectMyTeamValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.myTeam), value, timeoutMs);
  }

  async expectMyTeamEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.myTeam), timeoutMs);
  }

  async expectMyTeamDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.myTeam), timeoutMs);
  }

  async expectMyTeamUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.myTeam), timeoutMs);
  }

  async expectMyTeamFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.myTeam), timeoutMs);
  }

  async expectMyTeamCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.myTeam), count, timeoutMs);
  }

  async scrollMyTeamIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.myTeam));
  }

  async longPressSearch(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.search));
  }

  async expectSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.search), timeoutMs);
  }

  async expectSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.search), expected, timeoutMs);
  }

  async expectSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.search), substring, timeoutMs);
  }

  async expectSearchValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.search), value, timeoutMs);
  }

  async expectSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.search), timeoutMs);
  }

  async expectSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.search), timeoutMs);
  }

  async expectSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.search), timeoutMs);
  }

  async expectSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.search), timeoutMs);
  }

  async expectSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.search), timeoutMs);
  }

  async expectSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.search), count, timeoutMs);
  }

  async scrollSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.search));
  }

  async longPressReset(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.reset));
  }

  async expectResetHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.reset), timeoutMs);
  }

  async expectResetText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.reset), expected, timeoutMs);
  }

  async expectResetContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.reset), substring, timeoutMs);
  }

  async expectResetValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.reset), value, timeoutMs);
  }

  async expectResetEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.reset), timeoutMs);
  }

  async expectResetDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.reset), timeoutMs);
  }

  async expectResetChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.reset), timeoutMs);
  }

  async expectResetUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.reset), timeoutMs);
  }

  async expectResetFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.reset), timeoutMs);
  }

  async expectResetCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.reset), count, timeoutMs);
  }

  async scrollResetIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.reset));
  }

  async doubleClickPrevious(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.previous));
  }

  async longPressPrevious(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.previous));
  }

  async expectPreviousHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.previous), timeoutMs);
  }

  async expectPreviousText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.previous), expected, timeoutMs);
  }

  async expectPreviousContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.previous), substring, timeoutMs);
  }

  async expectPreviousValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.previous), value, timeoutMs);
  }

  async expectPreviousEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.previous), timeoutMs);
  }

  async expectPreviousDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.previous), timeoutMs);
  }

  async expectPreviousChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.previous), timeoutMs);
  }

  async expectPreviousUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.previous), timeoutMs);
  }

  async expectPreviousFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.previous), timeoutMs);
  }

  async expectPreviousCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.previous), count, timeoutMs);
  }

  async scrollPreviousIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.previous));
  }

  async doubleClickOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.option));
  }

  async longPressOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.option));
  }

  async expectOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.option), timeoutMs);
  }

  async expectOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.option), expected, timeoutMs);
  }

  async expectOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.option), substring, timeoutMs);
  }

  async expectOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.option), value, timeoutMs);
  }

  async expectOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.option), timeoutMs);
  }

  async expectOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.option), timeoutMs);
  }

  async expectOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.option), timeoutMs);
  }

  async expectOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.option), timeoutMs);
  }

  async expectOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.option), timeoutMs);
  }

  async expectOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.option), count, timeoutMs);
  }

  async scrollOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.option));
  }

  async doubleClickNext(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.next));
  }

  async longPressNext(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.next));
  }

  async expectNextHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.next), timeoutMs);
  }

  async expectNextText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.next), expected, timeoutMs);
  }

  async expectNextContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.next), substring, timeoutMs);
  }

  async expectNextValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.next), value, timeoutMs);
  }

  async expectNextEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.next), timeoutMs);
  }

  async expectNextDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.next), timeoutMs);
  }

  async expectNextChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.next), timeoutMs);
  }

  async expectNextUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.next), timeoutMs);
  }

  async expectNextFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.next), timeoutMs);
  }

  async expectNextCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.next), count, timeoutMs);
  }

  async scrollNextIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.next));
  }

  async doubleClickBreezingMinds(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.breezingMinds));
  }

  async longPressBreezingMinds(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.breezingMinds));
  }

  async expectBreezingMindsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, EmployeeDirectoryPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, EmployeeDirectoryPage.L.breezingMinds), expected, timeoutMs);
  }

  async expectBreezingMindsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, EmployeeDirectoryPage.L.breezingMinds), substring, timeoutMs);
  }

  async expectBreezingMindsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, EmployeeDirectoryPage.L.breezingMinds), value, timeoutMs);
  }

  async expectBreezingMindsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, EmployeeDirectoryPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, EmployeeDirectoryPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, EmployeeDirectoryPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, EmployeeDirectoryPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, EmployeeDirectoryPage.L.breezingMinds), timeoutMs);
  }

  async expectBreezingMindsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, EmployeeDirectoryPage.L.breezingMinds), count, timeoutMs);
  }

  async scrollBreezingMindsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, EmployeeDirectoryPage.L.breezingMinds));
  }

}

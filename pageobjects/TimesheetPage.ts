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

export class TimesheetPage {
  private static readonly L = {
    fillTimesheet: { strategy: 'role' as const, value: 'Fill Timesheet', role: 'link', actionKind: 'link' as const },
    export: { strategy: 'role' as const, value: 'Export', role: 'button', actionKind: 'button' as const },
    projectId: { strategy: 'css' as const, value: '#projectId[name="projectId"]', role: 'combobox', actionKind: 'combobox' as const },
    selectProject: { strategy: 'role' as const, value: 'Select Project', role: 'combobox', actionKind: 'generic' as const },
    selectProjectSelectProject: { strategy: 'css' as const, value: '#select2-projectId-container', role: 'textbox', actionKind: 'generic' as const },
    fromDate: { strategy: 'css' as const, value: '#from_date[name="from_date"]', role: 'textbox', actionKind: 'textbox' as const },
    toDate: { strategy: 'css' as const, value: '#to_date[name="to_date"]', role: 'textbox', actionKind: 'textbox' as const },
    selectStatus: { strategy: 'role' as const, value: 'Select Status', role: 'combobox', actionKind: 'generic' as const },
    selectStatusSelectStatus: { strategy: 'css' as const, value: '#select2-status-container', role: 'textbox', actionKind: 'generic' as const },
    option: { strategy: 'role' as const, value: '...', role: 'option', actionKind: 'generic' as const },
  } as const;

  constructor(private readonly page: Page) {}

  async clickFillTimesheet(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetPage.L.fillTimesheet));
  }

  async expectFillTimesheetVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetPage.L.fillTimesheet), timeoutMs, soft);
  }

  async clickExport(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetPage.L.export));
  }

  async doubleClickExport(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetPage.L.export));
  }

  async expectExportVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetPage.L.export), timeoutMs, soft);
  }

  async selectProjectId(value: string): Promise<void> {
    await selectOptionWhenVisible(webLocator(this.page, TimesheetPage.L.projectId), value);
  }

  async expectProjectIdVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetPage.L.projectId), timeoutMs, soft);
  }

  async clickSelectProject(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetPage.L.selectProject));
  }

  async expectSelectProjectVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetPage.L.selectProject), timeoutMs, soft);
  }

  async clickSelectProjectSelectProject(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetPage.L.selectProjectSelectProject));
  }

  async expectSelectProjectSelectProjectVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetPage.L.selectProjectSelectProject), timeoutMs, soft);
  }

  async fillFromDate(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, TimesheetPage.L.fromDate), value);
  }

  async clearFromDate(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, TimesheetPage.L.fromDate));
  }

  async getFromDateValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, TimesheetPage.L.fromDate));
  }

  async expectFromDateVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetPage.L.fromDate), timeoutMs, soft);
  }

  async fillToDate(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, TimesheetPage.L.toDate), value);
  }

  async clearToDate(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, TimesheetPage.L.toDate));
  }

  async getToDateValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, TimesheetPage.L.toDate));
  }

  async expectToDateVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetPage.L.toDate), timeoutMs, soft);
  }

  async clickSelectStatus(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetPage.L.selectStatus));
  }

  async expectSelectStatusVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetPage.L.selectStatus), timeoutMs, soft);
  }

  async clickSelectStatusSelectStatus(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetPage.L.selectStatusSelectStatus));
  }

  async expectSelectStatusSelectStatusVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetPage.L.selectStatusSelectStatus), timeoutMs, soft);
  }

  async clickOption(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, TimesheetPage.L.option));
  }

  async expectOptionVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, TimesheetPage.L.option), timeoutMs, soft);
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

  async doubleClickFillTimesheet(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetPage.L.fillTimesheet));
  }

  async longPressFillTimesheet(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetPage.L.fillTimesheet));
  }

  async expectFillTimesheetHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetPage.L.fillTimesheet), timeoutMs);
  }

  async expectFillTimesheetText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetPage.L.fillTimesheet), expected, timeoutMs);
  }

  async expectFillTimesheetContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetPage.L.fillTimesheet), substring, timeoutMs);
  }

  async expectFillTimesheetValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetPage.L.fillTimesheet), value, timeoutMs);
  }

  async expectFillTimesheetEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetPage.L.fillTimesheet), timeoutMs);
  }

  async expectFillTimesheetDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetPage.L.fillTimesheet), timeoutMs);
  }

  async expectFillTimesheetChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetPage.L.fillTimesheet), timeoutMs);
  }

  async expectFillTimesheetUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetPage.L.fillTimesheet), timeoutMs);
  }

  async expectFillTimesheetFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetPage.L.fillTimesheet), timeoutMs);
  }

  async expectFillTimesheetCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetPage.L.fillTimesheet), count, timeoutMs);
  }

  async scrollFillTimesheetIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetPage.L.fillTimesheet));
  }

  async longPressExport(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetPage.L.export));
  }

  async expectExportHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetPage.L.export), timeoutMs);
  }

  async expectExportText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetPage.L.export), expected, timeoutMs);
  }

  async expectExportContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetPage.L.export), substring, timeoutMs);
  }

  async expectExportValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetPage.L.export), value, timeoutMs);
  }

  async expectExportEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetPage.L.export), timeoutMs);
  }

  async expectExportDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetPage.L.export), timeoutMs);
  }

  async expectExportChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetPage.L.export), timeoutMs);
  }

  async expectExportUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetPage.L.export), timeoutMs);
  }

  async expectExportFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetPage.L.export), timeoutMs);
  }

  async expectExportCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetPage.L.export), count, timeoutMs);
  }

  async scrollExportIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetPage.L.export));
  }

  async expectProjectIdHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetPage.L.projectId), timeoutMs);
  }

  async expectProjectIdText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetPage.L.projectId), expected, timeoutMs);
  }

  async expectProjectIdContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetPage.L.projectId), substring, timeoutMs);
  }

  async expectProjectIdValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetPage.L.projectId), value, timeoutMs);
  }

  async expectProjectIdEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetPage.L.projectId), timeoutMs);
  }

  async expectProjectIdDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetPage.L.projectId), timeoutMs);
  }

  async expectProjectIdChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetPage.L.projectId), timeoutMs);
  }

  async expectProjectIdUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetPage.L.projectId), timeoutMs);
  }

  async expectProjectIdFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetPage.L.projectId), timeoutMs);
  }

  async expectProjectIdCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetPage.L.projectId), count, timeoutMs);
  }

  async scrollProjectIdIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetPage.L.projectId));
  }

  async doubleClickSelectProject(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetPage.L.selectProject));
  }

  async longPressSelectProject(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetPage.L.selectProject));
  }

  async expectSelectProjectHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetPage.L.selectProject), timeoutMs);
  }

  async expectSelectProjectText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetPage.L.selectProject), expected, timeoutMs);
  }

  async expectSelectProjectContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetPage.L.selectProject), substring, timeoutMs);
  }

  async expectSelectProjectValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetPage.L.selectProject), value, timeoutMs);
  }

  async expectSelectProjectEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetPage.L.selectProject), timeoutMs);
  }

  async expectSelectProjectDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetPage.L.selectProject), timeoutMs);
  }

  async expectSelectProjectChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetPage.L.selectProject), timeoutMs);
  }

  async expectSelectProjectUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetPage.L.selectProject), timeoutMs);
  }

  async expectSelectProjectFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetPage.L.selectProject), timeoutMs);
  }

  async expectSelectProjectCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetPage.L.selectProject), count, timeoutMs);
  }

  async scrollSelectProjectIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetPage.L.selectProject));
  }

  async doubleClickSelectProjectSelectProject(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetPage.L.selectProjectSelectProject));
  }

  async longPressSelectProjectSelectProject(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetPage.L.selectProjectSelectProject));
  }

  async expectSelectProjectSelectProjectHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetPage.L.selectProjectSelectProject), timeoutMs);
  }

  async expectSelectProjectSelectProjectText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetPage.L.selectProjectSelectProject), expected, timeoutMs);
  }

  async expectSelectProjectSelectProjectContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetPage.L.selectProjectSelectProject), substring, timeoutMs);
  }

  async expectSelectProjectSelectProjectValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetPage.L.selectProjectSelectProject), value, timeoutMs);
  }

  async expectSelectProjectSelectProjectEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetPage.L.selectProjectSelectProject), timeoutMs);
  }

  async expectSelectProjectSelectProjectDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetPage.L.selectProjectSelectProject), timeoutMs);
  }

  async expectSelectProjectSelectProjectChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetPage.L.selectProjectSelectProject), timeoutMs);
  }

  async expectSelectProjectSelectProjectUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetPage.L.selectProjectSelectProject), timeoutMs);
  }

  async expectSelectProjectSelectProjectFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetPage.L.selectProjectSelectProject), timeoutMs);
  }

  async expectSelectProjectSelectProjectCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetPage.L.selectProjectSelectProject), count, timeoutMs);
  }

  async scrollSelectProjectSelectProjectIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetPage.L.selectProjectSelectProject));
  }

  async typeTextFromDate(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, TimesheetPage.L.fromDate), value);
  }

  async expectFromDateHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetPage.L.fromDate), timeoutMs);
  }

  async expectFromDateText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetPage.L.fromDate), expected, timeoutMs);
  }

  async expectFromDateContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetPage.L.fromDate), substring, timeoutMs);
  }

  async expectFromDateValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetPage.L.fromDate), value, timeoutMs);
  }

  async expectFromDateEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetPage.L.fromDate), timeoutMs);
  }

  async expectFromDateDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetPage.L.fromDate), timeoutMs);
  }

  async expectFromDateChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetPage.L.fromDate), timeoutMs);
  }

  async expectFromDateUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetPage.L.fromDate), timeoutMs);
  }

  async expectFromDateFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetPage.L.fromDate), timeoutMs);
  }

  async expectFromDateCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetPage.L.fromDate), count, timeoutMs);
  }

  async scrollFromDateIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetPage.L.fromDate));
  }

  async typeTextToDate(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, TimesheetPage.L.toDate), value);
  }

  async expectToDateHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetPage.L.toDate), timeoutMs);
  }

  async expectToDateText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetPage.L.toDate), expected, timeoutMs);
  }

  async expectToDateContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetPage.L.toDate), substring, timeoutMs);
  }

  async expectToDateValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetPage.L.toDate), value, timeoutMs);
  }

  async expectToDateEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetPage.L.toDate), timeoutMs);
  }

  async expectToDateDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetPage.L.toDate), timeoutMs);
  }

  async expectToDateChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetPage.L.toDate), timeoutMs);
  }

  async expectToDateUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetPage.L.toDate), timeoutMs);
  }

  async expectToDateFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetPage.L.toDate), timeoutMs);
  }

  async expectToDateCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetPage.L.toDate), count, timeoutMs);
  }

  async scrollToDateIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetPage.L.toDate));
  }

  async doubleClickSelectStatus(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetPage.L.selectStatus));
  }

  async longPressSelectStatus(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetPage.L.selectStatus));
  }

  async expectSelectStatusHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetPage.L.selectStatus), timeoutMs);
  }

  async expectSelectStatusText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetPage.L.selectStatus), expected, timeoutMs);
  }

  async expectSelectStatusContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetPage.L.selectStatus), substring, timeoutMs);
  }

  async expectSelectStatusValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetPage.L.selectStatus), value, timeoutMs);
  }

  async expectSelectStatusEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetPage.L.selectStatus), timeoutMs);
  }

  async expectSelectStatusDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetPage.L.selectStatus), timeoutMs);
  }

  async expectSelectStatusChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetPage.L.selectStatus), timeoutMs);
  }

  async expectSelectStatusUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetPage.L.selectStatus), timeoutMs);
  }

  async expectSelectStatusFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetPage.L.selectStatus), timeoutMs);
  }

  async expectSelectStatusCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetPage.L.selectStatus), count, timeoutMs);
  }

  async scrollSelectStatusIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetPage.L.selectStatus));
  }

  async doubleClickSelectStatusSelectStatus(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetPage.L.selectStatusSelectStatus));
  }

  async longPressSelectStatusSelectStatus(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetPage.L.selectStatusSelectStatus));
  }

  async expectSelectStatusSelectStatusHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetPage.L.selectStatusSelectStatus), timeoutMs);
  }

  async expectSelectStatusSelectStatusText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetPage.L.selectStatusSelectStatus), expected, timeoutMs);
  }

  async expectSelectStatusSelectStatusContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetPage.L.selectStatusSelectStatus), substring, timeoutMs);
  }

  async expectSelectStatusSelectStatusValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetPage.L.selectStatusSelectStatus), value, timeoutMs);
  }

  async expectSelectStatusSelectStatusEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetPage.L.selectStatusSelectStatus), timeoutMs);
  }

  async expectSelectStatusSelectStatusDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetPage.L.selectStatusSelectStatus), timeoutMs);
  }

  async expectSelectStatusSelectStatusChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetPage.L.selectStatusSelectStatus), timeoutMs);
  }

  async expectSelectStatusSelectStatusUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetPage.L.selectStatusSelectStatus), timeoutMs);
  }

  async expectSelectStatusSelectStatusFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetPage.L.selectStatusSelectStatus), timeoutMs);
  }

  async expectSelectStatusSelectStatusCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetPage.L.selectStatusSelectStatus), count, timeoutMs);
  }

  async scrollSelectStatusSelectStatusIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetPage.L.selectStatusSelectStatus));
  }

  async doubleClickOption(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, TimesheetPage.L.option));
  }

  async longPressOption(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, TimesheetPage.L.option));
  }

  async expectOptionHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, TimesheetPage.L.option), timeoutMs);
  }

  async expectOptionText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, TimesheetPage.L.option), expected, timeoutMs);
  }

  async expectOptionContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, TimesheetPage.L.option), substring, timeoutMs);
  }

  async expectOptionValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, TimesheetPage.L.option), value, timeoutMs);
  }

  async expectOptionEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, TimesheetPage.L.option), timeoutMs);
  }

  async expectOptionDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, TimesheetPage.L.option), timeoutMs);
  }

  async expectOptionChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, TimesheetPage.L.option), timeoutMs);
  }

  async expectOptionUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, TimesheetPage.L.option), timeoutMs);
  }

  async expectOptionFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, TimesheetPage.L.option), timeoutMs);
  }

  async expectOptionCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, TimesheetPage.L.option), count, timeoutMs);
  }

  async scrollOptionIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, TimesheetPage.L.option));
  }
}

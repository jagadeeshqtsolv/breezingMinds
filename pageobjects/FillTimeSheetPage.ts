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

export class FillTimeSheetPage {
  private static readonly L = {
    requestToUnlock: { strategy: 'css' as const, value: '#openTimesheetUnlockRequest', role: 'button', actionKind: 'button' as const },
    date: { strategy: 'css' as const, value: '#date[name="date"]', role: 'textbox', actionKind: 'textbox' as const },
    timesheet1CategoryId: { strategy: 'css' as const, value: '#categoryId[name="timesheet[1][categoryId]"]', role: 'combobox', actionKind: 'combobox' as const },
    selectCategory: { strategy: 'role' as const, value: 'Select Category', role: 'combobox', actionKind: 'generic' as const },
    selectCategorySelectCategory: { strategy: 'css' as const, value: '#select2-categoryId-container', role: 'textbox', actionKind: 'generic' as const },
    timesheet1TotalHours: { strategy: 'css' as const, value: '#total_hours[name="timesheet[1][total_hours]"]', role: 'textbox', actionKind: 'textbox' as const },
    timesheet1TaskDetail: { strategy: 'css' as const, value: '#task_detail[name="timesheet[1][task_detail]"]', role: 'textbox', actionKind: 'textbox' as const },
    addmoretimesheet: { strategy: 'css' as const, value: '#addMoreTimesheetBtn', role: 'button', actionKind: 'button' as const },
    submit: { strategy: 'css' as const, value: '#bntSaveOfficialInfo', role: 'button', actionKind: 'button' as const },
  } as const;

  constructor(private readonly page: Page) {}

  async clickRequestToUnlock(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, FillTimeSheetPage.L.requestToUnlock));
  }

  async doubleClickRequestToUnlock(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, FillTimeSheetPage.L.requestToUnlock));
  }

  async expectRequestToUnlockVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, FillTimeSheetPage.L.requestToUnlock), timeoutMs, soft);
  }

  async fillDate(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, FillTimeSheetPage.L.date), value);
  }

  async clearDate(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, FillTimeSheetPage.L.date));
  }

  async getDateValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, FillTimeSheetPage.L.date));
  }

  async expectDateVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, FillTimeSheetPage.L.date), timeoutMs, soft);
  }

  async selectTimesheet1CategoryId(value: string): Promise<void> {
    await selectOptionWhenVisible(webLocator(this.page, FillTimeSheetPage.L.timesheet1CategoryId), value);
  }

  async expectTimesheet1CategoryIdVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, FillTimeSheetPage.L.timesheet1CategoryId), timeoutMs, soft);
  }

  async clickSelectCategory(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, FillTimeSheetPage.L.selectCategory));
  }

  async expectSelectCategoryVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, FillTimeSheetPage.L.selectCategory), timeoutMs, soft);
  }

  async clickSelectCategorySelectCategory(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, FillTimeSheetPage.L.selectCategorySelectCategory));
  }

  async expectSelectCategorySelectCategoryVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, FillTimeSheetPage.L.selectCategorySelectCategory), timeoutMs, soft);
  }

  async fillTimesheet1TotalHours(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, FillTimeSheetPage.L.timesheet1TotalHours), value);
  }

  async clearTimesheet1TotalHours(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, FillTimeSheetPage.L.timesheet1TotalHours));
  }

  async getTimesheet1TotalHoursValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, FillTimeSheetPage.L.timesheet1TotalHours));
  }

  async expectTimesheet1TotalHoursVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, FillTimeSheetPage.L.timesheet1TotalHours), timeoutMs, soft);
  }

  async fillTimesheet1TaskDetail(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, FillTimeSheetPage.L.timesheet1TaskDetail), value);
  }

  async clearTimesheet1TaskDetail(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, FillTimeSheetPage.L.timesheet1TaskDetail));
  }

  async getTimesheet1TaskDetailValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, FillTimeSheetPage.L.timesheet1TaskDetail));
  }

  async expectTimesheet1TaskDetailVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, FillTimeSheetPage.L.timesheet1TaskDetail), timeoutMs, soft);
  }

  async clickAddmoretimesheet(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, FillTimeSheetPage.L.addmoretimesheet));
  }

  async doubleClickAddmoretimesheet(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, FillTimeSheetPage.L.addmoretimesheet));
  }

  async expectAddmoretimesheetVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, FillTimeSheetPage.L.addmoretimesheet), timeoutMs, soft);
  }

  async clickSubmit(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, FillTimeSheetPage.L.submit));
  }

  async doubleClickSubmit(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, FillTimeSheetPage.L.submit));
  }

  async expectSubmitVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, FillTimeSheetPage.L.submit), timeoutMs, soft);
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

  async longPressRequestToUnlock(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, FillTimeSheetPage.L.requestToUnlock));
  }

  async expectRequestToUnlockHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, FillTimeSheetPage.L.requestToUnlock), timeoutMs);
  }

  async expectRequestToUnlockText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, FillTimeSheetPage.L.requestToUnlock), expected, timeoutMs);
  }

  async expectRequestToUnlockContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, FillTimeSheetPage.L.requestToUnlock), substring, timeoutMs);
  }

  async expectRequestToUnlockValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, FillTimeSheetPage.L.requestToUnlock), value, timeoutMs);
  }

  async expectRequestToUnlockEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, FillTimeSheetPage.L.requestToUnlock), timeoutMs);
  }

  async expectRequestToUnlockDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, FillTimeSheetPage.L.requestToUnlock), timeoutMs);
  }

  async expectRequestToUnlockChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, FillTimeSheetPage.L.requestToUnlock), timeoutMs);
  }

  async expectRequestToUnlockUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, FillTimeSheetPage.L.requestToUnlock), timeoutMs);
  }

  async expectRequestToUnlockFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, FillTimeSheetPage.L.requestToUnlock), timeoutMs);
  }

  async expectRequestToUnlockCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, FillTimeSheetPage.L.requestToUnlock), count, timeoutMs);
  }

  async scrollRequestToUnlockIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, FillTimeSheetPage.L.requestToUnlock));
  }

  async typeTextDate(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, FillTimeSheetPage.L.date), value);
  }

  async expectDateHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, FillTimeSheetPage.L.date), timeoutMs);
  }

  async expectDateText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, FillTimeSheetPage.L.date), expected, timeoutMs);
  }

  async expectDateContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, FillTimeSheetPage.L.date), substring, timeoutMs);
  }

  async expectDateValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, FillTimeSheetPage.L.date), value, timeoutMs);
  }

  async expectDateEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, FillTimeSheetPage.L.date), timeoutMs);
  }

  async expectDateDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, FillTimeSheetPage.L.date), timeoutMs);
  }

  async expectDateChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, FillTimeSheetPage.L.date), timeoutMs);
  }

  async expectDateUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, FillTimeSheetPage.L.date), timeoutMs);
  }

  async expectDateFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, FillTimeSheetPage.L.date), timeoutMs);
  }

  async expectDateCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, FillTimeSheetPage.L.date), count, timeoutMs);
  }

  async scrollDateIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, FillTimeSheetPage.L.date));
  }

  async expectTimesheet1CategoryIdHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, FillTimeSheetPage.L.timesheet1CategoryId), timeoutMs);
  }

  async expectTimesheet1CategoryIdText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, FillTimeSheetPage.L.timesheet1CategoryId), expected, timeoutMs);
  }

  async expectTimesheet1CategoryIdContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, FillTimeSheetPage.L.timesheet1CategoryId), substring, timeoutMs);
  }

  async expectTimesheet1CategoryIdValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, FillTimeSheetPage.L.timesheet1CategoryId), value, timeoutMs);
  }

  async expectTimesheet1CategoryIdEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, FillTimeSheetPage.L.timesheet1CategoryId), timeoutMs);
  }

  async expectTimesheet1CategoryIdDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, FillTimeSheetPage.L.timesheet1CategoryId), timeoutMs);
  }

  async expectTimesheet1CategoryIdChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, FillTimeSheetPage.L.timesheet1CategoryId), timeoutMs);
  }

  async expectTimesheet1CategoryIdUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, FillTimeSheetPage.L.timesheet1CategoryId), timeoutMs);
  }

  async expectTimesheet1CategoryIdFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, FillTimeSheetPage.L.timesheet1CategoryId), timeoutMs);
  }

  async expectTimesheet1CategoryIdCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, FillTimeSheetPage.L.timesheet1CategoryId), count, timeoutMs);
  }

  async scrollTimesheet1CategoryIdIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, FillTimeSheetPage.L.timesheet1CategoryId));
  }

  async doubleClickSelectCategory(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, FillTimeSheetPage.L.selectCategory));
  }

  async longPressSelectCategory(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, FillTimeSheetPage.L.selectCategory));
  }

  async expectSelectCategoryHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, FillTimeSheetPage.L.selectCategory), timeoutMs);
  }

  async expectSelectCategoryText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, FillTimeSheetPage.L.selectCategory), expected, timeoutMs);
  }

  async expectSelectCategoryContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, FillTimeSheetPage.L.selectCategory), substring, timeoutMs);
  }

  async expectSelectCategoryValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, FillTimeSheetPage.L.selectCategory), value, timeoutMs);
  }

  async expectSelectCategoryEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, FillTimeSheetPage.L.selectCategory), timeoutMs);
  }

  async expectSelectCategoryDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, FillTimeSheetPage.L.selectCategory), timeoutMs);
  }

  async expectSelectCategoryChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, FillTimeSheetPage.L.selectCategory), timeoutMs);
  }

  async expectSelectCategoryUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, FillTimeSheetPage.L.selectCategory), timeoutMs);
  }

  async expectSelectCategoryFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, FillTimeSheetPage.L.selectCategory), timeoutMs);
  }

  async expectSelectCategoryCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, FillTimeSheetPage.L.selectCategory), count, timeoutMs);
  }

  async scrollSelectCategoryIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, FillTimeSheetPage.L.selectCategory));
  }

  async doubleClickSelectCategorySelectCategory(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, FillTimeSheetPage.L.selectCategorySelectCategory));
  }

  async longPressSelectCategorySelectCategory(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, FillTimeSheetPage.L.selectCategorySelectCategory));
  }

  async expectSelectCategorySelectCategoryHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, FillTimeSheetPage.L.selectCategorySelectCategory), timeoutMs);
  }

  async expectSelectCategorySelectCategoryText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, FillTimeSheetPage.L.selectCategorySelectCategory), expected, timeoutMs);
  }

  async expectSelectCategorySelectCategoryContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, FillTimeSheetPage.L.selectCategorySelectCategory), substring, timeoutMs);
  }

  async expectSelectCategorySelectCategoryValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, FillTimeSheetPage.L.selectCategorySelectCategory), value, timeoutMs);
  }

  async expectSelectCategorySelectCategoryEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, FillTimeSheetPage.L.selectCategorySelectCategory), timeoutMs);
  }

  async expectSelectCategorySelectCategoryDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, FillTimeSheetPage.L.selectCategorySelectCategory), timeoutMs);
  }

  async expectSelectCategorySelectCategoryChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, FillTimeSheetPage.L.selectCategorySelectCategory), timeoutMs);
  }

  async expectSelectCategorySelectCategoryUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, FillTimeSheetPage.L.selectCategorySelectCategory), timeoutMs);
  }

  async expectSelectCategorySelectCategoryFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, FillTimeSheetPage.L.selectCategorySelectCategory), timeoutMs);
  }

  async expectSelectCategorySelectCategoryCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, FillTimeSheetPage.L.selectCategorySelectCategory), count, timeoutMs);
  }

  async scrollSelectCategorySelectCategoryIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, FillTimeSheetPage.L.selectCategorySelectCategory));
  }

  async typeTextTimesheet1TotalHours(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, FillTimeSheetPage.L.timesheet1TotalHours), value);
  }

  async expectTimesheet1TotalHoursHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, FillTimeSheetPage.L.timesheet1TotalHours), timeoutMs);
  }

  async expectTimesheet1TotalHoursText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, FillTimeSheetPage.L.timesheet1TotalHours), expected, timeoutMs);
  }

  async expectTimesheet1TotalHoursContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, FillTimeSheetPage.L.timesheet1TotalHours), substring, timeoutMs);
  }

  async expectTimesheet1TotalHoursValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, FillTimeSheetPage.L.timesheet1TotalHours), value, timeoutMs);
  }

  async expectTimesheet1TotalHoursEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, FillTimeSheetPage.L.timesheet1TotalHours), timeoutMs);
  }

  async expectTimesheet1TotalHoursDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, FillTimeSheetPage.L.timesheet1TotalHours), timeoutMs);
  }

  async expectTimesheet1TotalHoursChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, FillTimeSheetPage.L.timesheet1TotalHours), timeoutMs);
  }

  async expectTimesheet1TotalHoursUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, FillTimeSheetPage.L.timesheet1TotalHours), timeoutMs);
  }

  async expectTimesheet1TotalHoursFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, FillTimeSheetPage.L.timesheet1TotalHours), timeoutMs);
  }

  async expectTimesheet1TotalHoursCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, FillTimeSheetPage.L.timesheet1TotalHours), count, timeoutMs);
  }

  async scrollTimesheet1TotalHoursIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, FillTimeSheetPage.L.timesheet1TotalHours));
  }

  async typeTextTimesheet1TaskDetail(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, FillTimeSheetPage.L.timesheet1TaskDetail), value);
  }

  async expectTimesheet1TaskDetailHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, FillTimeSheetPage.L.timesheet1TaskDetail), timeoutMs);
  }

  async expectTimesheet1TaskDetailText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, FillTimeSheetPage.L.timesheet1TaskDetail), expected, timeoutMs);
  }

  async expectTimesheet1TaskDetailContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, FillTimeSheetPage.L.timesheet1TaskDetail), substring, timeoutMs);
  }

  async expectTimesheet1TaskDetailValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, FillTimeSheetPage.L.timesheet1TaskDetail), value, timeoutMs);
  }

  async expectTimesheet1TaskDetailEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, FillTimeSheetPage.L.timesheet1TaskDetail), timeoutMs);
  }

  async expectTimesheet1TaskDetailDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, FillTimeSheetPage.L.timesheet1TaskDetail), timeoutMs);
  }

  async expectTimesheet1TaskDetailChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, FillTimeSheetPage.L.timesheet1TaskDetail), timeoutMs);
  }

  async expectTimesheet1TaskDetailUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, FillTimeSheetPage.L.timesheet1TaskDetail), timeoutMs);
  }

  async expectTimesheet1TaskDetailFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, FillTimeSheetPage.L.timesheet1TaskDetail), timeoutMs);
  }

  async expectTimesheet1TaskDetailCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, FillTimeSheetPage.L.timesheet1TaskDetail), count, timeoutMs);
  }

  async scrollTimesheet1TaskDetailIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, FillTimeSheetPage.L.timesheet1TaskDetail));
  }

  async longPressAddmoretimesheet(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, FillTimeSheetPage.L.addmoretimesheet));
  }

  async expectAddmoretimesheetHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, FillTimeSheetPage.L.addmoretimesheet), timeoutMs);
  }

  async expectAddmoretimesheetText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, FillTimeSheetPage.L.addmoretimesheet), expected, timeoutMs);
  }

  async expectAddmoretimesheetContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, FillTimeSheetPage.L.addmoretimesheet), substring, timeoutMs);
  }

  async expectAddmoretimesheetValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, FillTimeSheetPage.L.addmoretimesheet), value, timeoutMs);
  }

  async expectAddmoretimesheetEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, FillTimeSheetPage.L.addmoretimesheet), timeoutMs);
  }

  async expectAddmoretimesheetDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, FillTimeSheetPage.L.addmoretimesheet), timeoutMs);
  }

  async expectAddmoretimesheetChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, FillTimeSheetPage.L.addmoretimesheet), timeoutMs);
  }

  async expectAddmoretimesheetUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, FillTimeSheetPage.L.addmoretimesheet), timeoutMs);
  }

  async expectAddmoretimesheetFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, FillTimeSheetPage.L.addmoretimesheet), timeoutMs);
  }

  async expectAddmoretimesheetCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, FillTimeSheetPage.L.addmoretimesheet), count, timeoutMs);
  }

  async scrollAddmoretimesheetIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, FillTimeSheetPage.L.addmoretimesheet));
  }

  async longPressSubmit(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, FillTimeSheetPage.L.submit));
  }

  async expectSubmitHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, FillTimeSheetPage.L.submit), timeoutMs);
  }

  async expectSubmitText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, FillTimeSheetPage.L.submit), expected, timeoutMs);
  }

  async expectSubmitContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, FillTimeSheetPage.L.submit), substring, timeoutMs);
  }

  async expectSubmitValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, FillTimeSheetPage.L.submit), value, timeoutMs);
  }

  async expectSubmitEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, FillTimeSheetPage.L.submit), timeoutMs);
  }

  async expectSubmitDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, FillTimeSheetPage.L.submit), timeoutMs);
  }

  async expectSubmitChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, FillTimeSheetPage.L.submit), timeoutMs);
  }

  async expectSubmitUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, FillTimeSheetPage.L.submit), timeoutMs);
  }

  async expectSubmitFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, FillTimeSheetPage.L.submit), timeoutMs);
  }

  async expectSubmitCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, FillTimeSheetPage.L.submit), count, timeoutMs);
  }

  async scrollSubmitIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, FillTimeSheetPage.L.submit));
  }
}

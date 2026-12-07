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

export class CommonPage {
  private static readonly L = {
    atLeastOnePolicyRowIsShown: { strategy: 'css' as const, value: 'table tbody tr', actionKind: 'generic' as const },
  } as const;

  constructor(private readonly page: Page) {}


  async clickAtLeastOnePolicyRowIsShown(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CommonPage.L.atLeastOnePolicyRowIsShown));
  }

  async doubleClickAtLeastOnePolicyRowIsShown(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CommonPage.L.atLeastOnePolicyRowIsShown));
  }

  async longPressAtLeastOnePolicyRowIsShown(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CommonPage.L.atLeastOnePolicyRowIsShown));
  }

  async expectAtLeastOnePolicyRowIsShownVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, CommonPage.L.atLeastOnePolicyRowIsShown), timeoutMs);
  }

  async expectAtLeastOnePolicyRowIsShownHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CommonPage.L.atLeastOnePolicyRowIsShown), timeoutMs);
  }

  async expectAtLeastOnePolicyRowIsShownText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CommonPage.L.atLeastOnePolicyRowIsShown), expected, timeoutMs);
  }

  async expectAtLeastOnePolicyRowIsShownContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CommonPage.L.atLeastOnePolicyRowIsShown), substring, timeoutMs);
  }

  async expectAtLeastOnePolicyRowIsShownValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CommonPage.L.atLeastOnePolicyRowIsShown), value, timeoutMs);
  }

  async expectAtLeastOnePolicyRowIsShownEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CommonPage.L.atLeastOnePolicyRowIsShown), timeoutMs);
  }

  async expectAtLeastOnePolicyRowIsShownDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CommonPage.L.atLeastOnePolicyRowIsShown), timeoutMs);
  }

  async expectAtLeastOnePolicyRowIsShownChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CommonPage.L.atLeastOnePolicyRowIsShown), timeoutMs);
  }

  async expectAtLeastOnePolicyRowIsShownUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CommonPage.L.atLeastOnePolicyRowIsShown), timeoutMs);
  }

  async expectAtLeastOnePolicyRowIsShownFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CommonPage.L.atLeastOnePolicyRowIsShown), timeoutMs);
  }

  async expectAtLeastOnePolicyRowIsShownCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CommonPage.L.atLeastOnePolicyRowIsShown), count, timeoutMs);
  }

  async scrollAtLeastOnePolicyRowIsShownIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CommonPage.L.atLeastOnePolicyRowIsShown));
  }

}

import { Page, Locator, expect } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly heading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('h1');
  }

  async goto() {
    await this.page.goto('https://automationexercise.com/');
  }

  async verifyTitle(expected: string) {
    await expect(this.page).toHaveTitle(new RegExp(expected));
  }
}
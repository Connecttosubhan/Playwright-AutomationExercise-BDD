import { Page, Locator, expect } from '@playwright/test';

export class RegistrationPage {
  readonly page: Page;
  readonly heading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('h1');
  }

  async goto() {
    await this.page.goto('https://automationexercise.com/login');
  }

  async verifyTitle(expected: string) {
    await expect(this.page).toHaveTitle(new RegExp(expected));
  }

  async fillRegistrationForm(name: string, email: string) {
    await this.page.fill('input[name="name"][data-qa="signup-name"]', name);
    await this.page.fill('input[name="email"][data-qa="signup-email"]', email);
    //await this.page.click('button[type="submit"][data-qa="signup-button"]');
  }
  async validateSignupURL(){
    await expect(this.page).toHaveURL(/.*signup/)
  }

  async errorMessageValidate(msg : string){
    await expect(this.page.locator("form[action='/signup'] p")).toHaveText(msg)
  }

  async clickingOnRegistartionSubmit(){
    await this.page.click('button[type="submit"][data-qa="signup-button"]');
  }
}
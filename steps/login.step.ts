import { Given, Then } from './fixtures.js';

Given('I open the Playwright homepage', async ({ loginPage }) => {
  await loginPage.goto();
});

Then('the page title should contain {string}', async ({ loginPage }, title: string) => {
  await loginPage.verifyTitle(title);
});

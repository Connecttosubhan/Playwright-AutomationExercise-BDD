import {Given,  When, Then} from './fixtures.js';
import {expect} from "@playwright/test"

const timestamp = Date.now();
const randomName = `TestUser_${timestamp}`;
const randomEmail = `testuser_${timestamp}@example.com`;

Given('I am on the registration page', async ({ registrationPage }) => {
  await registrationPage.goto();
});

When('I fill in the registration form with valid details', async ({ registrationPage }) => {
  await registrationPage.fillRegistrationForm(randomName, randomEmail);
});

When('I submit the registration form', async ({ registrationPage }) => {
  await registrationPage.page.click('button[type="submit"][data-qa="signup-button"]');
});

Then('I should land on a sign up page', async ({ registrationPage }) => {
  await expect(registrationPage.page).toHaveURL(/.*signup/);
});

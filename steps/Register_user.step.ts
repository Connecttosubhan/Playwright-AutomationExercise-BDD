import { RegistrationPage } from '../pages/Registrationpage.js';
import {Given,  When, Then} from './fixtures.js';
import {expect} from "@playwright/test"

const timestamp = Date.now();
const randomName = `TestUser_${timestamp}`;
const randomEmail = `testuser_${timestamp}@example.com`;
const invalidName = "assd"
const invalidEmail = "assd@gmail.com"

Given('I am on the registration page', async ({ registrationPage }) => {
  await registrationPage.goto();
});

When('I fill in the registration form with valid details', async ({ registrationPage }) => {
  await registrationPage.fillRegistrationForm(randomName, randomEmail);
});

When('I submit the registration form', async ({ registrationPage }) => {
  await registrationPage.clickingOnRegistartionSubmit()
});

Then('I should land on a sign up page', async ({ registrationPage }) => {
  await registrationPage.validateSignupURL();
});


When('I fill in the registration form with Existing mail id', async ({registrationPage})=> {
  await registrationPage.fillRegistrationForm(invalidName, invalidEmail)
})

Then('I should show an Error Message {string}', async ({registrationPage}, title: string)=>{
  await registrationPage.errorMessageValidate(title)
})

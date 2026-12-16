import { test as base, createBdd } from 'playwright-bdd';
import { LoginPage } from '../pages/Loginpage';
import { HomePage  } from '../pages/Homepage';
import { RegistrationPage } from '../pages/Registrationpage';

type MyFixtures = {
  loginPage: LoginPage;
  homePage: HomePage;
  registrationPage: RegistrationPage;
};

export const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  registrationPage: async ({ page }, use) => {
    await use(new RegistrationPage(page));
  },
});

export const { Given, When, Then } = createBdd(test);

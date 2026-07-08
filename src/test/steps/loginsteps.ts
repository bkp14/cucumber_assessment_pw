import { Given, When, Then } from "@cucumber/cucumber";
import { demoworld } from "../world/world";
import { expect } from "@playwright/test";

Given('the user clicks on the login link', async function (this: demoworld) {
     await this.rp.clickloglink()
});
Given('the user enter {string} and {string}', async function (this: demoworld, email: string, password: string) {
       await this.logp.fillemail(email)
        await this.logp.fillpword(password)
});

Given('the user clicks on the login button', async function () {
       await this.logp.clicklogbut()
});


Then('the user should be able to see {string}', async function (this: demoworld, expectedResult: string) {
  if (expectedResult === "Log out") {
    await expect(this.res.logsucmsg()).toBeVisible();
  } else if (expectedResult === "No customer account found") {
    await expect(this.logp.invalidpwordmsg).toHaveText("No customer account found");
  } else if (expectedResult === "Please enter a valid email address.") {
    await expect(this.logp.invalidemailmsg).toHaveText("Please enter a valid email address.");
  }

});
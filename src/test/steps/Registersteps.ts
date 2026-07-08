import { Given, When, Then } from "@cucumber/cucumber";
import { type RegisterData, getregData } from "../utilities/csvReader";
import { demoworld } from "../world/world";
import { expect } from "@playwright/test";

const data: RegisterData[] = getregData();

Given('the user is on the Register page', async function (this: demoworld) {
    await this.bp.navigate();
});

Given('the user enters the personal details and password', async function (this: demoworld) {
    const d = data[0];
    if (!d) {
        throw new Error('no data in csv file');
    }

    await this.rp.filluname(d.fname);
    await this.rp.fillLname(d.lname);
    await this.rp.fillemail(d.email);
    await this.rp.fillpword(d.pword);
    await this.rp.fillcpword(d.cpword);
    await this.rp.regclick();
});

Then('the user should see a success message', async function (this: demoworld) {
    await expect(this.res.sucmsg()).toContainText("Your registration completed");
});
import { Before, BeforeAll, After, AfterAll, Status, setDefaultTimeout } from "@cucumber/cucumber";
import { demoworld } from "../world/world";
import { Browser, chromium } from "playwright";
import { registerpage } from "../pages/registerpage";
import { basepage } from "../pages/basepage";
import { regresultpage } from "../pages/regresultpage";
import { loginpage } from "../pages/loginpage";

setDefaultTimeout(60 * 1000);
let browser:Browser
BeforeAll(async()=>{
   browser=await chromium.launch({headless:false})
})
Before(async function (this: demoworld) {
    this.browser = browser;
    this.context = await browser.newContext();
    this.page = await this.context.newPage();
    this.rp = new registerpage(this.page)
    this.bp = new basepage(this.page)
    this.res = new regresultpage(this.page)
    this.logp= new loginpage(this.page)
 
});

After(async function (this: demoworld, { result, pickle }) {

    console.log(result?.status);

    if (result?.status === Status.FAILED) {

        const img = await this.page.screenshot({path: `test-results/screenshots/${pickle.name}.png`,type: "png"});

        await this.attach(img, "image/png");
    }
    await this.page.close();
    await this.context.close();
});

AfterAll(async () => {
    await browser.close();
});
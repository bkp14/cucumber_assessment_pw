import { Locator, Page } from "playwright";
import { getEnv } from "../utilities/envreader";
export class basepage {
    
    constructor(protected page:Page){
    }
      async click(locator: Locator) {
      await locator.click();
  }
  async fill(locator: Locator, value: string) {
    await locator.fill(value)
  }
  async navigate(){
    await this.page.goto(getEnv())
  }


}
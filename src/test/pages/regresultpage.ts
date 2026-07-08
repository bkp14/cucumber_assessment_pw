import { Locator, Page } from "playwright";
import { basepage } from "./basepage";


export class regresultpage extends basepage{
    readonly page:Page
    readonly msg:Locator
    readonly logsuc :Locator

    constructor(page:Page){
        super(page)
        this.page=page
        this.msg = this.page.locator("//div[@class='result']")
        this.logsuc=this.page.locator("//a[text()='Log out']")

    }
    sucmsg(){
        return this.msg
    }
    logsucmsg(){
        return this.logsuc
    }
}
import {Page,Locator} from "@playwright/test"
import { basepage } from "./basepage";


export class loginpage extends basepage{
    readonly page:Page
    readonly email:Locator
    readonly password:Locator
    readonly logbut:Locator
    readonly invalidemailmsg :Locator
    readonly invalidpwordmsg :Locator

    constructor(page:Page){
        super(page)
        this.page=page
        this.email=this.page.locator("//input[@id='Email']")
        this.password=this.page.locator("//input[@id='Password']")
        this.logbut= this.page.locator("//input[@value='Log in']")
        this.invalidemailmsg=this.page.locator("//span[@id='Email-error']")
        this.invalidpwordmsg=this.page.locator("//div[@class='validation-summary-errors']/descendant::li")
    }
              async fillemail(email:string){
        await this.fill(this.email,email)
     }
          async fillpword(pword:string){
        await this.fill(this.password,pword)
     }
     async clicklogbut() {
         await this.click(this.logbut)
     }
     
}
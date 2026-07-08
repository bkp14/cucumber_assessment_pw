import { Page,Locator } from "playwright"
import { basepage } from "./basepage"

export class registerpage extends basepage{
    readonly page:Page
    readonly firstname:Locator
    readonly lastname:Locator
    readonly email:Locator
    readonly password:Locator
    readonly cpassword:Locator
    readonly registerbutton:Locator
    readonly loglink:Locator
    constructor(page:Page){
        super(page)
        this.page=page
        this.firstname=this.page.locator("//input[@id='FirstName']")
        this.lastname=this.page.locator("//input[@id='LastName']")
        this.email=this.page.locator("//input[@id='Email']")
        this.password=this.page.locator("//input[@id='Password']")
        this.cpassword=this.page.locator("//input[@id='ConfirmPassword']")
        this.registerbutton=this.page.locator("//input[@id='register-button']")
        this.loglink=this.page.locator("//a[text()='Log in']")

    }
     async filluname(uname:string){
        await this.fill(this.firstname,uname)
     }
         async fillLname(lname:string){
        await this.fill(this.lastname,lname)
     }
          async fillemail(email:string){
        await this.fill(this.email,email)
     }
          async fillpword(pword:string){
        await this.fill(this.password,pword)
     }
          async fillcpword(cpword:string){
        await this.fill(this.cpassword,cpword)
     }
        async regclick(){
            await this.click(this.registerbutton)
        }
        async clickloglink(){
            await this.click(this.loglink)
        }
}
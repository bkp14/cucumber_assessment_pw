import {setWorldConstructor, World} from "@cucumber/cucumber"
import { Browser,Page,BrowserContext } from "playwright"
import { registerpage } from "../pages/registerpage"
import { basepage } from "../pages/basepage"
import { regresultpage } from "../pages/regresultpage"
import { loginpage } from "../pages/loginpage"
export class demoworld extends World{

    browser!:Browser
    page!:Page
    context!:BrowserContext
    rp!:registerpage
    bp!:basepage
    res!:regresultpage
    logp!:loginpage
}
setWorldConstructor(demoworld)
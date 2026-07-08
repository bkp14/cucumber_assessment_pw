import fs from 'fs'
import path from 'path';
import { parse } from 'csv-parse/sync';
export interface RegisterData{
    fname:string
    lname:string
    email:string
    pword:string
    cpword:string

}
export function getregData():RegisterData[]{
    const filepath =path.resolve(__dirname,'../test-data/RegisterData.csv')
    const filecontent=fs.readFileSync(filepath,'utf-8');
    return parse(filecontent,{columns:true,skip_empty_lines:true,trim:true}) as RegisterData[];
}
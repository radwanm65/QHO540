import sqlite3 from "sqlite3";


export const db =
new sqlite3.Database(
"./discoverhealth.db",
(error)=>{

if(error)
{
console.error(error.message);
}
else
{
console.log("SQLite connected");
}

});
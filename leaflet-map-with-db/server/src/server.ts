import express from "express";
import cors from "cors";

import {db} from "./database";

import {HealthResource} from "./types";


const app = express();


app.use(cors());

app.use(express.json());



app.get(
"/api/resources",
(req,res)=>{


db.all<HealthResource>(

"SELECT * FROM healthcare_resources",

[],


(error,rows)=>{


if(error)
{
res.status(500)
.json(
{
error:error.message
}
);

return;
}


res.json(rows);


});


});



app.listen(
3000,
()=>{

console.log(
"API running at http://localhost:3000"
);

});
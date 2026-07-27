//index.js the door to the app starts configure the app
//npm init -> npm install express
require("dotenv").config();
const express = require("express"); //calling express.
const app = express(); //creating the app
const port = 3000; // this is just a #
const mongoose = require("mongoose");
const pokeRoutes = require("./routes/poke");
app.use("/",pokeRoutes);


mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("Connected to MongoDB!");
});
app.listen(port,()=>{
    console.log(`Server is running on port ${port}`); //starting server
});




/* we dont need this anymore it was for example:
app.get("/hello",(req,res)=>{ //creating route when visted 
    res.send("Hello"); // this will happen
} );

moved to poke.js
app.get("/pokemon/:name",async(req,res)=>{
    const response = await fetch("https://pokeapi.co/api/v2/pokemon/"+req.params.name);//sending a request a pokemon :name
    const data = await response.json();//converting data to json
    res.json(data); //sending the data to browser
});
*/

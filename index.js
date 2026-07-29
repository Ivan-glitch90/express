//index.js the door to the app starts configure the app
//npm init -> npm install express
require("dotenv").config();
const express = require("express"); //calling express.
const app = express(); //creating the app
app.set("view engine","ejs");

const port = 3000; // this is just a #
const mongoose = require("mongoose");
const pokeRoutes = require("./routes/poke");
//added in class 28/07/2026:
const session = require("express-session");
const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;


//added in class 28/07/2026:
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false
}));
app.use(passport.initialize());
app.use(passport.session());

app.use(logger);
app.use("/", pokeRoutes);

app.use(express.json());//added 28th July - This lets your server read JSON request bodies.
//Step 2 - Create Logger Middleware:
function logger(req, res, next) {
  console.log(req.method, req.url)
  next()
};



//Step 3 - Create Auth Middleware: What It Does This blocks users who do not send a token… You can’t send requests without one for now.


function auth(req, res, next) {

  if (!req.headers.token) {

    return res.status(401).send("Unauthorized");

  }

  next();

};

app.get("/admin", auth, (req, res) => {

  res.send("Welcome Admin")

});

//Crash route:
app.get("/crash",(req, res)=>{
    throw new Error("Something broke");
});

//adding this from exercise:

app.use((err, req, res, next) => {

  res.status(500).json({

    message: err.message

  })

});



mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("Connected to MongoDB!");
});




//added 28/07/2026:
//actual google strategy:
passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: "/auth/google/callback"
}, (accessToken, refreshToken, profile, done) => {
  return done(null, profile);
}));

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((user, done) => {
  console.log("deserializeUser ran!:", user);
  done(null, user);
});


app.get("/",(req,res)=>{
    res.render("index",{
        user:req.user||null
    });
});
//Added 28/07/2026:
//authorization routes:
app.get("/auth/google", passport.authenticate("google", {
  scope: ["profile", "email"]
}));

app.get("/auth/google/callback",
  passport.authenticate("google", { failureRedirect: "/" }),
  (req, res) => res.redirect("/")
);

app.get("/logout", (req, res) => {
  req.logout(() => res.redirect("/"));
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

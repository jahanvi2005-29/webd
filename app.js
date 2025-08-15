require('dotenv').config()
var express = require('express');
var bodyParser = require('body-parser');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const saltRounds = 10;

const ejs = require("ejs");
const app = express();
const port = 3000;
app.use(express.static("public"));
app.set('view engine','ejs');
app.use(bodyParser.urlencoded({extended:true}));

mongoose.connect("mongodb+srv://admin_vaibhav:Vaibhav123@cluster0.8fxi6b7.mongodb.net/loginDB");

const userSchema = new mongoose.Schema({
    email: String,
    password: String
});

const User = new mongoose.model("User",userSchema);

app.get("/",(req,res)=>{
    res.render("home");
});

app.get("/login",(req,res)=>{
    res.render("login");
});

app.get("/register",(req,res)=>{
    res.render("register");
});


app.get("/logout",(req,res)=>{
    res.redirect("/");
})

app.post("/register",(req,res)=>{
    
    bcrypt.hash(req.body.password, saltRounds, function(err, hash) {
           
    const newUser = new User({
        email: req.body.username,
        password: hash
    });

    User.findOne({email:req.body.username}).then((oldUser) => {
        if(oldUser)
        {
            res.send("User Exist");
        }else {
            newUser.save();
            res.redirect("/");
        }
    }); 
    });
});

app.post("/login",(req,res)=>{
    const username = req.body.username
    const password = req.body.password

    User.findOne({email:username}).then((founduser)=>{
        if(!founduser){
            res.send("No User Exist");
            
        }else{
            if(founduser){
                bcrypt.compare(password, founduser.password, function(err, result) {
                    if(result == true){
                        res.render("secrets");
                    }else {
                        res.send("Password is Wrong")
                    }
                });   
            }
        }
    });
});

app.listen(port,(req,res)=>{
    console.log(`server is running at ${port}.`);
});

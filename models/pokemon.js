//Creating the rules for the db

const mongoose = require("mongoose");

const pokemonSchema = new mongoose.Schema({
    name:{
        type:String, required: true, trim: true, lowercase:true
    },

    pokedexId:{
        type:Number, required: true, unique: true, min:1
    },

    types:{
        type:[String]
    },

    height:{
        type:Number
    },

    weight:{
        type:Number
    },

    abilities:{
        type:[String]
    }

});

//creating the model to then export and use "Pokemon" <- name -> pokemonSchema is where the rules/schema is saved
module.exports=mongoose.model("Pokemon",pokemonSchema); //this goes to routes. the specific model
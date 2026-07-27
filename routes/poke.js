//Routes, what to when data is requested

const express = require("express");
const router = express.Router();
const Pokemon = require("../models/pokemon");//..go out of routes to main folder then -> models and find pokemon.js


//Order is important, moving this up, express checks routes top to bottom
router.get("/pokemon/all",async(req,res)=>{
    const allPokemon = await Pokemon.find();
    res.json(allPokemon);
});

router.get("/pokemon/type/:type",async(req,res)=>{
    const pokemonType = await Pokemon.find({types:req.params.type});
    res.json(pokemonType);
});

router.get("/pokemon/sorted/weight",async(req,res)=>{
    const pokemonbyWeight = await Pokemon.find().sort({weight:1});
    res.json(pokemonbyWeight);
});

router.get("/pokemon/count",async(req,res)=>{
    const pokemonAmount = await Pokemon.countDocuments();
    res.json({count:pokemonAmount});
});

router.get("/pokemon/:name",async(req,res)=>{
    const response = await fetch("https://pokeapi.co/api/v2/pokemon/"+req.params.name);//sending a request a pokemon :name
    const data = await response.json();//converting data to json
    res.json(data); //sending the data to browser
});

router.post("/pokemon/save/:name",async(req,res)=>{
    const response = await fetch("https://pokeapi.co/api/v2/pokemon/"+req.params.name);//sending a request a pokemon :name
    const data = await response.json();//converting data to json
    const newPokemon={ //reaching for the info that I want instead of the whole raw data
        name:data.name,
        pokedexId:data.id,
        types:data.types.map(t => t.type.name),      // for types - .map is new,
        height:data.height,
        weight:data.weight,
        abilities:data.abilities.map(t => t.ability.name),  // for abilities
    };
const saved = await Pokemon.create(newPokemon);
res.json(saved);
});



module.exports = router;


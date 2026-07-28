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


//stretch goal #2 route to get heaviest pokemon:
router.get("/pokemon/heaviest", async(req,res)=>{
    const pokemonHeaviest = await Pokemon.findOne().sort({weight:-1}); //using option b so we can get a single object no array:[{}] yes:{} <- single object 
    res.json(pokemonHeaviest);
});

//stretch #3:
router.get("/pokemon/search",async(req,res)=>{
    const pokemonSearch = await Pokemon.find({height:{$gte:Number(req.query.minHeight),$lte:Number(req.query.maxHeight)}});
    res.json(pokemonSearch);
});


//Stretch #5: favorite toggle
router.post("/pokemon/favorite/:pokedexId",async(req,res)=>{
    const pokemon = await Pokemon.findOne({pokedexId:Number(req.params.pokedexId)});
    pokemon.favorite = !pokemon.favorite;
   await pokemon.save();
    res.json(pokemon);
});


router.get("/pokemon/:name",async(req,res)=>{
    const response = await fetch("https://pokeapi.co/api/v2/pokemon/"+req.params.name);//sending a request a pokemon :name
    const data = await response.json();//converting data to json
    res.json(data); //sending the data to browser
});


//stretch goal#1 -> using upsert: if a pokemon with this pokedexId already exists, update its fields with the new data; if not, create a new document
router.post("/pokemon/save/:name",async(req,res)=>{
    const response = await fetch("https://pokeapi.co/api/v2/pokemon/"+req.params.name);//sending a request a pokemon :name
    const data = await response.json();//converting data to json
    const newPokemon={ //reaching for the info that I want instead of the whole raw data
        name:data.name,
        pokedexId:data.id,
        types:data.types.map(t => t.type.name),      // for types - .map is new - this helps just select the name .name so i can pull only that
        height:data.height,
        weight:data.weight,
        abilities:data.abilities.map(t => t.ability.name),  // for abilities
    };
//const saved = await Pokemon.create(newPokemon); <- old version; does not handle duplicates
const saved = await Pokemon.findOneAndUpdate({pokedexId:newPokemon.pokedexId},newPokemon,{upsert:true,new:true}); //<- new version updates existing doc if found, creates new document if not
//pokedexId appears first now because MongoDB builds the doc starting from the filter used to find it; field order is cosmetic, doesn't affect functionality, as far as i can tell.
res.json(saved);
});



module.exports = router; //<- to export the module.




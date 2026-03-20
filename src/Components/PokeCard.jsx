import React, { useContext, useEffect, useState } from "react";
import PokeContext from "../Context/PokeContext";
import { fetchPokemon } from "../Context/PokeService";
import { useWindowSize } from 'react-use'
import Confetti from 'react-confetti'

const PokeCard = () => {

  const {pokemon, dispatch,visibility,score}= useContext(PokeContext)

  const [answer , setAnswer]=useState("")

  const { width, height } = useWindowSize()

  const checkAnswer = (e)=> {
    e.preventDefault()


   if(answer === pokemon.name){
    // Increase Score
    dispatch({
      type: "INCREASE_SCORE"
    })
    getPokemon()
   } else {
  //  decrease Life
      dispatch({type:'DECREASE_LIFE'})
      getPokemon()
   }
   setAnswer("")
  }


  // to getting api and connected to pokeservice.jsx
  const getPokemon = async()=>{
    dispatch({type : "CHANGE_VISIBILITY"})
    setTimeout(() => {
      dispatch({type: "CHANGE_VISIBILITY"})
    },2000);
    const data = await fetchPokemon()
      
   setTimeout(() => {
     // getting pokemon
    dispatch({
      type:"GET_POKEMON",
      payload:{name : data.name, imageURL: data.sprites.other.dream_world.front_default}
    })
   },2100);
  }

  useEffect(()=>{
     getPokemon()
  },[])

  if (score === 100){
    return <>
    <Confetti
      width={width}
      height={height}
    />
    <h1 className=" text-center font-bold text-3xl text-green-500 border border-gray-300 py-4 rounded-md ">You are Winner 🏆 </h1>
    <button onClick={()=> window.location.reload()} className="bg-blue-400 text-white cursor-pointer p-4 text-xl font-bold rounded-md w-full mt-5 hover:bg-blue-500 transition duration-200 hover:scale-102 delay-150 border border-yellow-500">Play Again  😎</button>
    </>
    
    
  }

  if(!pokemon){
    return (
      <h1 className="text-center text-gray-400 text-2xl font-bold">Loading...</h1>
    )
  }

  return (
    <div className="  border border-gray-300 p-4 rounded-md flex flex-col justify-center items-center">
      <img
        src={pokemon.imageURL}
        // brightness-0
        className={visibility ? 'h-59' : 'h-59 brightness-0'}
      ></img>

      <form className="flex flex-col "onSubmit={checkAnswer}>
        <input value={answer} onChange={e =>setAnswer(e.target.value)} className="my-4  p-1  border-b-1 border-gray-400 w-80  focus:outline-none"
        placeholder="Enter Pokemon Name"
      ></input>

      <button className=" w-80 border border-blue-300 cursor-pointer mt-3 bg-yellow-300 p-4 rounded-xl font-bold text-l hover:bg-orange-400 transition duration-200 hover:scale-105 delay-150">
        Submit Answer
      </button>
      </form>
    </div>
  );
};

export default PokeCard;

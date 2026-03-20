import React from "react";
import Navbar from "./Components/Navbar";
import PokeCard from "./Components/PokeCard";
import ScoreBoard from "./Components/ScoreBoard";

const App = () => {
  return (
    <>
      <Navbar />
      <div className="p-16">
        <h1 className="mb-4 text-2xl">Guess The Pokemon?</h1>
        
        <ScoreBoard/>
        <PokeCard />
      </div>
    </>
  );
};

export default App;

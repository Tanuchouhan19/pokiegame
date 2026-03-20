import { useContext, useEffect } from "react";
import pokeBall from "../assets/pokeball.png";
import PokeContext from "../Context/PokeContext";

const ScoreBoard = () => {

  const  {score,life}=useContext(PokeContext)

        useEffect(()=>{
          if (score ===100){
            setTimeout(() => {
               window.location.reload()
            },10000);
            
            // window.alert('You are Winner!!!')
            // window.location.reload()
          }
         else if (life <= 0){
            window.alert('You are loser!!!')
            window.location.reload()
          }
        },[score,life])   
            //use effect will work two times ,when score have any changes and life have any changes.                                                           

  return (
    <div className="flex justify-between items-center  border border-gray-200 p-4 mb-4 rounded-md ">
      <h2 className="font-bold ">Score {score} </h2>
      <div className="flex space-x-2">
        {
          life === 3?(<>
               <img className="h-8 transition duration-200 hover:scale-105 delay-150" src={pokeBall}></img>
               <img className="h-8 transition duration-200 hover:scale-105 delay-150" src={pokeBall}></img>
               <img className="h-8 transition duration-200 hover:scale-105 delay-150" src={pokeBall}></img>
          </>):life === 2?(<>
                <img className="h-8 transition duration-200 hover:scale-105 delay-150" src={pokeBall}></img>
                <img className="h-8 transition duration-200 hover:scale-105 delay-150" src={pokeBall}></img>
          </>):(<>
               <img className="h-8 transition duration-200 hover:scale-105 delay-150" src={pokeBall}></img>
           </>)
        }
      </div>
    </div>
  );
};

export default ScoreBoard;

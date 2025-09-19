import { useState } from "react";

const FoodItem = ({ food,handleAddCount }) => {
  // console.log(food.strMealThumb)
const [item, setItem] = useState(0)
const [add, setAdd] = useState(false)

  const handleItem = () => { 
    const newItems = item + 1;
    setItem(newItems)
    setAdd(true)
    setTimeout(()=> setAdd(false), 1000); // newTry ami jokhon setTimeout kora time set kortaci tokhon food add hoya abr text change hoya  jasci
    handleAddCount(food)
  }




  return (
   <>
    <div className="border-2 p-5 rounded-4xl drop-shadow-2xl">
      <div>
        <img
          src={food.strMealThumb}
          alt=""
          className="border-4 rounded-4xl mb-2"
        />
        <div className="my-14">
          <h3 className="text-center text-4xl  font-semibold h-9">
            {' '}
            {food.strMeal}
          </h3>
        </div>
      </div>
      <button
        onClick={handleItem}
        className="flex justify-center bg-black text-white rounded-4xl w-full p-4 font-bold"
      >
        {add ? 'ADD Successfully' : 'ADD FOOD'}
      </button>
    </div>
   
   </>
  );
};

export default FoodItem;

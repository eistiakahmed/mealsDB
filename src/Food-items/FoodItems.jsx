import { use, useState } from 'react';
import FoodItem from './FoodItem';

const FoodItems = ({ mealItems }) => {
  // console.log(mealItems)
  const [addCount, setAddCount] = useState([]);
  const handleAddCount = (food) => {
    const newAddCount = [...addCount, food];
    setAddCount(newAddCount);
  };
  const food = use(mealItems);
  const foodsCollection = food.meals;
  return (
    <div>
      <div className="flex justify-center items-center gap-2.5">
        <h2 className="text-3xl font-bold text-center my-8 bg-cyan-400 w-52 p-2 rounded-4xl">
          Food List : {foodsCollection.length}
        </h2>
        <h2 className="text-3xl font-bold text-center my-8 bg-cyan-400 w-52 p-2 rounded-4xl">
          {' '}
          Add Food: {addCount.length}{' '}
        </h2>
        
      </div>
      <ol className="list-decimal ml-6 flex  justify-center gap-5 my-5 flex-wrap">
          {addCount.map((food, index) => (
            <li key={index} className="flex items-center gap-2">
              <img
                src={food.strMealThumb}
                alt={food.strMeal}
                className="w-10 h-10 rounded"
              />
              <span>{food.strMeal}</span>
            </li>
          ))}
        </ol>
      <div className="grid grid-cols-4 gap-5 mx-8">
        {foodsCollection.map((food) => (
          <FoodItem
            key={food.idMeal}
            food={food}
            handleAddCount={handleAddCount}
          ></FoodItem>
        ))}
      </div>
    </div>
  );
};

export default FoodItems;

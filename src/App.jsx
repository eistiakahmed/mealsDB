import { Suspense } from 'react';
import './App.css';
import FoodItems from './Food-items/FoodItems';



const mealItems = fetch("https://www.themealdb.com/api/json/v1/1/filter.php?i=chicken_breast")
.then(res => res.json())
function App() {
  return (
  <>
  <div>
    <h1 className='text-5xl font-bold mt-3.5 text-center '>The Meal DB</h1>
    <Suspense>
      <FoodItems mealItems={mealItems}></FoodItems>
    </Suspense>
  </div>
  </>
);
}

export default App;

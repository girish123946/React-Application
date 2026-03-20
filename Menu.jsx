import useFetch from "./useFetch";
import { useContext } from "react";
import { AppContext } from "./AppContext";

export default function Menu() {
  const meals = useFetch("https://www.themealdb.com/api/json/v1/1/search.php?s=");
  const { addToCart } = useContext(AppContext);

  if (!meals || meals.length === 0) {
    return <h2 style={{color:"white"}}>Loading...</h2>;
  }

  return (
    <div className="menu">
      {meals.slice(0, 8).map((meal) => (
        <div key={meal.idMeal} className="card">
          <img src={meal.strMealThumb} alt="" />
          <h3>{meal.strMeal}</h3>

          <button onClick={() => addToCart({ name: meal.strMeal, price: 200 })}>
            Add
          </button>
        </div>
      ))}
    </div>
  );
}
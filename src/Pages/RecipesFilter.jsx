import React, { useState } from 'react'
import { recipesData } from './RecipeData'

const RecipesFilter = () => {
  const [selectedRating , setSelectedRating] = useState(4.0);
  let [cartCount , setCartCount] = useState(0);

  const filteredRating = recipesData.filter((recipe) => {
    return recipe.rating >= selectedRating;
  });

  const averageRating = filteredRating.length > 0 ? (filteredRating.reduce((sum , currRecipe) => sum + currRecipe.rating , 0) / filteredRating.length).toFixed(2) : 0.00;

  return (
    <div className='p-5 flex flex-col justify-center items-center'>
      <h2 className='text-5xl font-medium '>🍽️ Recipe Explorer</h2>
      <div className='w-full flex justify-between items-center mt-10 px-15'>
        <div className=''>
          <label htmlFor="ratingFilter" className='text-xl font-medium'>Filter by Rating</label>
          <select
            id="ratingFilter"
            className='ml-2 outline-none border py-1 px-2 pr-1 rounded-lg'
            value={selectedRating}
            onChange={(e) => setSelectedRating(parseFloat(e.target.value))}
          >
            <option value="4.0">4.0+</option>
            <option value="4.3">4.3+</option>
            <option value="4.5">4.5+</option>
            <option value="4.7">4.7+</option>
            <option value="4.9">4.9</option>
          </select>
        </div>

        <h3 className='text-xl font-medium'>🛒 Cart Items : {cartCount}</h3>
      </div>
      <h3 className='text-xl font-medium mt-10'>Average Rating : {averageRating} ({filteredRating.length} recipes)</h3>

      <div className='flex flex-wrap mt-15 gap-8 items-center justify-center max-w-[1300px]'>
        {
          filteredRating.map((recipe) => (
            <div key={recipe.id} className='sh w-60 p-4  rounded-lg flex flex-col gap-2 justify-center items-center'>
              <img className='w-full h-25 object-cover rounded-md' src={recipe.image} alt={recipe.name} />
              <h4>{recipe.name}</h4>
              <p>🍽️cuisine : {recipe.cuisine}</p>
              <p>⭐Rating : {recipe.rating} ({recipe.reviewCount} reviews)</p>
              <button
               className='bg-green-400 px-4 py-2 mt-4 rounded-lg text-white active:bg-green-300'
               onClick={() => setCartCount(cartCount + 1)}
              >
                Add to cart
              </button>

            </div>
          ))
        }
      </div>
    </div>

    
  )
}

export default RecipesFilter

import React from 'react'
import Data from '../Data'

const Food = () => {
  const FoodData = Data.filter((item) => item.category === "Food")
  console.log(FoodData)
  return (
    <div>
      {FoodData.map((fooddata) => {
        return (
          <div key={fooddata.id}>
            <h1>{fooddata.title}</h1>
            <img src={fooddata.img_url} alt={fooddata.title} />
          </div>
        )
      })}
    </div>
  )
}

export default Food
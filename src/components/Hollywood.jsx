import React from 'react'
import Data from '../Data'

const Hollywood = () => {
  const HollywoodData = Data.filter((item) => item.category === "Hollywood")
  console.log(HollywoodData)
  return (
    <div>
      {HollywoodData.map((hollywooddata) => {
        return (
          <div key={hollywooddata.id}>
            <h1>{hollywooddata.title}</h1>
            <img src={hollywooddata.img_url} alt={hollywooddata.title} />
          </div>
        )
      })}
    </div>
  )
}

export default Hollywood
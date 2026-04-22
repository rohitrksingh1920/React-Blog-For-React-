

import React from 'react'
import Data from '../Data'

const Bollywood = () => {

  const BollywoodData = Data.filter((item) => item.category === "Bollywood")
  console.log(BollywoodData)

  return (
    <div>
      {BollywoodData.map((bollydata) => {
        return (
          <div key={bollydata.id}>
            <h1>{bollydata.title}</h1>
            <img src={bollydata.img_url} alt={bollydata.title} />
          </div>
        )
      })}
    </div>
  )
}

export default Bollywood
import React from 'react'
import Data from '../Data'

const Home = () => {
  const HomeData = Data.filter((item) => item.category === "Home")
  console.log(HomeData)

  return (
    <div>
      {HomeData.map((homedata) => {
        return (
          <div key={homedata.id}>
            <h1>{homedata.title}</h1>
            <img src={homedata.img_url} alt={homedata.title} />
          </div>
        )
      })}
    </div>
  )
}

export default Home
import React from 'react'
// import {} from 'lucide-react'
import HeroSection from '../Pages/Herosection';
import Groupsection from '../Pages/Groupsection';
import Collections from '../Pages/Collections';
import Featured from '../Pages/Featured';
import NewArrival from '../Pages/NewArrival';
// import FeaturedPieces from '../Pages/FeaturedPieces';
function Home() {
  return (
    <div>
      <HeroSection />
      <Groupsection />
      <Featured />
      <Collections />
      <NewArrival />
      {/* <FeaturedPieces /> */}
    </div>
  )
}

export default Home
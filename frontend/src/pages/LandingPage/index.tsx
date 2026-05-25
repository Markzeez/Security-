import React from 'react'
import Hero from './Hero'
// import ScrollingStreet from './ScrollingStreet'
import LandingPage from './LandingPage';
import Feature from './Feature';


function index() {
  return (
    <div className='overflow-auto'>
        <Hero/>
        {/* <ScrollingStreet/> */}
        <LandingPage/>
        <Feature/>
    </div>
  )
}

export default index
import React from 'react'
import './Home.css'
import Navbar from '../../components/Navbar'
import heroBanner from '../../../netflix-assets/hero_banner.jpg';

import hero_title from '../../../netflix-assets/hero_title.png'
import play from '../../../netflix-assets/play_icon.png'
import more_info from '../../../netflix-assets/info_icon.png'
import Titlecards from '../../components/Titlecards.jsx';
import Footer from '../../components/Footer.jsx';
const Home = () => {
  return (
    <div className='home'>
       <Navbar/>
       <div className="hero-banner">
        <img src={heroBanner} alt="" className='banner_img' />
        <div className="hero-caption">
            <img src={hero_title} alt=""  className='caption_img'/>
            <p>
                "In a futuristic world where memories can be stolen, a young hacker must team up with a rogue detective to uncover a conspiracy that could change reality forever."

            </p>
            <div className="hero-btn">
                <button className='btn'><img src={play}alt="" />Play</button>
                <button className='btn dark-btn'><img src={more_info} alt="" />More info</button>
            </div>
            <div className="title-cards">
              <Titlecards category={"popular"} />

            </div>
            
        </div>
       </div>
       <div className="more-cards">
        <Titlecards title={"Blockbuster Movies"} category={"top_rated"}/>
        <Titlecards title={"Only on Netflix"} category={"now_playing"}/>
        <Titlecards  title={"Upcoming "} category={"upcoming"}/>
        <Titlecards title={"Top Pics for You"} category={"top_rated"}/>

       </div>
       <div className="footer">
         <Footer/>
       </div>
    </div>
  )
}

export default Home

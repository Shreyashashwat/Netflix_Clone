import React, { useEffect, useRef, useState } from 'react'
import './Titlecards.css'
import cards_data from '../../netflix-assets/cards/Cards_data.js';
import { Link } from 'react-router-dom';

const Titlecards = ({title,category}) => {
  const[apiData,setapiData]=useState([])
  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyZjE2NjcxOWYxMDAyZTcyNzkyZjFhMzdiOGE0OWQ4ZiIsIm5iZiI6MTc1NDgzMTcyMC4wNjQsInN1YiI6IjY4OTg5YjY4ZjYxYWQ0N2U0MDVkMGY2NCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.vZHfU06KfMx_BHBo0b9N1Rj5ndvg7MvIz7YJkfQ0sww'
  }
};


  const cardref=useRef();
  const handlewheel=(e)=>{
    e.preventDefault();
    cardref.current.scrollLeft+=e.deltaY;

  }
  useEffect(()=>{
    fetch(`https://api.themoviedb.org/3/movie/${category}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setapiData(res.results))
  .catch(err => console.error(err));
    cardref.current.addEventListener('wheel',handlewheel)
  },[])
  return (
    <div className='titlecards'>
        <h2>{title?title:"Popular on Netflix"}</h2>
        <div className="card-list" ref={cardref}>
            {apiData.map((card,index)=>{
                return <Link  to={`/player/${card.id}`} className="card" key={index}  >
                    <img src={`https://image.tmdb.org/t/p/w500`+card.backdrop_path} alt="" />
                    <p>{card.original_title}</p>
                </Link>
            })}
        </div>
      
    </div>
  )
}

export default Titlecards

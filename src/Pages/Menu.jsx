import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import './menu.css'

function Menu() {

  const a=useParams()

  const [state,setState]=useState()

  async function display(){
 const res=await axios.get(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${a.foodname}`)
 console.log("",res.data.meals);
 setState(res.data.meals)
  }

  useEffect(()=>{
  display()
  },[])

  
  return (
    <div className='main'>
    {state?.map((li)=>(
      <Link to={`/Detail/${li.idMeal}`}>
        <div className='sub'>
      <h3>{li.strMeal}</h3>
      <img src={li.strMealThumb} alt="" />
        </div>
        </Link>
      ))}
    </div>
  )
}

export default Menu
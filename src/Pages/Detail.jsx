import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import './Detail.css'

function Detailpage() {

  const [state,setState]=useState()

  const a=useParams()

  console.log(a.id);

 async function display(){
  const res=await axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${a.id}`)
  console.log("-------------------",res.data.meals);
  setState(res.data.meals)
  }

  useEffect(()=>{
  display()
  },[])



  
  return (
    <div className='main'>
      {state?.map((li)=>(
        <>
        <img src={li.strMealThumb} alt="" />
        <h3>This meal is called {li.strMeal}</h3>

        </>
      ))}
    </div>
  )
}

export default Detailpage
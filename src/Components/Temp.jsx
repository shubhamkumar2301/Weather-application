import React, { useEffect, useState } from 'react'
// import "./Style.css";
import "./Temp.css";
import Weathercard from "./Weathercard";

const Temp = () => {
    const [searchVlaue, setSearchVlaue] = useState("Ghaziabad");
    const [tempInfo ,setTempInfo] = useState({});
    const getWeatherInfo = async() =>{
       try {
        let url = `https://api.openweathermap.org/data/2.5/weather?q=${searchVlaue}&units=metric&appid=17cc1683230e561bd3aec99fc2ab5f5a`;
        const response =await fetch(url);
        const data =await response.json();

        const { temp, pressure, humidity } = data.main || {};
        const { main: weathermood } = data.weather[0] || {};
        const{name}=data;
        const{speed} = data.wind;
        const{country , sunset} = data.sys;

        const myNewWeatherInfo = {
            temp,
            humidity,
            pressure,
            weathermood,
            name,
            speed,
            country,
            sunset
        };
         setTempInfo(myNewWeatherInfo);
       } catch (error) {
       console.log(error);
       
        
       }
    };
    useEffect(()=>{
   getWeatherInfo();
},[]);
  return (
    <>
      <div className='wrap'>
        <div className='search'>
         <input type="text" placeholder='search' autoFocus id = "search" className='searchTerm' value={searchVlaue} onChange={(e)=>setSearchVlaue(e.target.value)}/>
         <button className='searchbtn' type='button' onClick={getWeatherInfo}>Search</button>
        </div>
      </div>

     <Weathercard  tempInfo = {tempInfo}/>
    </>
  )
}

export default Temp

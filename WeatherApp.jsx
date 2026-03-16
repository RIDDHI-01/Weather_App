import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";
import { useState } from "react";

export default function WeatherApp(){
    const [weatherInfo, setWeatherinfo]=useState({
        city: "Jaipur",
        feelsLike: 32.48,
        humidity: 13,
        maxTemp: 35.03,
        minTemp: 35.03,
        temp: 35.03,
        weather: "clear sky"
    });
    let updateInfo=(newInfo)=>{
        setWeatherinfo(newInfo);
    }
    return(
        <div>
            <h2>Weather App</h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
}
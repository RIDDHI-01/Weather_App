import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";
import { useState } from 'react';

export default function SearchBox({updateInfo}){
    let [city,setCity]=useState("");
    let [error, setError]=useState(false);
    const API_URL="https://api.openweathermap.org/data/2.5/weather";
    const API_KEY="e0d461bc416cda6e206da9e5fd55f118";

    let getWeatherInfo=async ()=>{
        try{
            let response=await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            let jsonRes=await response.json();
            console.log(jsonRes);
            let result={
                city: city,
                temp: jsonRes.main.temp,
                minTemp: jsonRes.main.temp_min,
                maxTemp: jsonRes.main.temp_max,
                humidity: jsonRes.main.humidity,
                feelsLike: jsonRes.main.feels_like,
                weather: jsonRes.weather[0].description,
            };
            console.log(result);
            return result;
        }
        catch(err){
            throw err;
        }
        };
    let handleChange=(event)=>{
        setCity(event.target.value);
    }

    let handleSubmit=async(event)=>{
        try{
            event.preventDefault();
        console.log(city);
        setCity("");
        let newInfo=await getWeatherInfo();
        updateInfo(newInfo);
        }
        catch(err){
            setError(true);
        }
    }

    return(
        <div className='SearchBox'>
            <form onSubmit={handleSubmit}>
                <TextField id="city" label="City Name" variant="outlined" required value={city}
                onChange={handleChange} />
                &nbsp; &nbsp;
                <Button variant="contained" type='submit'>Search</Button>
                <br></br>
                {error && <p style={{color:"red"}}>No such place exists!</p>}
            </form>
        </div>
    )
}
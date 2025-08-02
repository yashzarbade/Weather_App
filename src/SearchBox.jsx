import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import "./SearchBox.css"
import { useState } from 'react';
import InfoBox from './infoBox';

export default function SearchBox({updateInfo}){

    let[city,setCity] = useState("bhopal");
    let[error, setError] = useState(false);

    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "5864f20e4852f9cf574fa1b1fcaae6d7";

    let getWeatherInfo = async () =>{
        try{
            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            let jsonResponse = await response.json();
            console.log(jsonResponse);
            let result = {
            city:city,
            temp: jsonResponse.main.temp,
            tempMin: jsonResponse.main.temp_min,
            tempMax : jsonResponse.main.temp_max,
            humidity : jsonResponse.main.humidity,
            feelsLike : jsonResponse.main.feels_like,
            weather : jsonResponse.weather[0].description,
        }

        console.log(result);
        return result;
    } catch(err){
        throw err;
    }
        }
    function handleInput(event){
        event.preventDefault();
        setCity(event.target.value);
        
    }

   async function handleSubmit(event){
        try{
        console.log(city);
        event.preventDefault();
        setCity("");
        let newInfo = await getWeatherInfo();
        updateInfo(newInfo);
        }catch(err){
            setError(true);
        }
    }
    return (
        <>
        <div className='SearchBox'>

            <form onSubmit={handleSubmit}>
                <TextField id="city" label="City Name" value={city} onChange={handleInput} variant="outlined" required />
                <br></br><br></br>
                <Button variant='contained' type='submit'>search</Button>
                {error && <p style={{color:"red"}}>No such city is available on our API</p>}
            </form>

        </div>

    </>
    )
}
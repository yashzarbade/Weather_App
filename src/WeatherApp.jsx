import { useState } from "react"
import SearchBox from "./SearchBox"
import InfoBox from "./infoBox"

export default function WeatherApp(){

    let[weatherInfo, setWeatherInfo] = useState({
        city:"bhopal",
        feelslike: 24.84,
        temp : 25.05,
        tempmin : 25.05,
        tempmax : 25.05,
        humidity: 47,
        weather : "haze",})


        function updateInfo(result){
            setWeatherInfo(result);
        }

    return (
        <div style={{textAlign:"center"}}>
            <h2>Weather app by yash</h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo} />
        </div>
    )
}
import Card from "@mui/material/Card"
import CardContent from "@mui/material/CardContent"
import CardMedia from "@mui/material/CardMedia"
import Typography from "@mui/material/Typography"
import "./Infobox.css"
import { useState } from "react"
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';

export default function InfoBox({info}){
    
    const RAIN_URL = "https://images.unsplash.com/photo-1498847559558-1e4b1a7f7a2f?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHJhaW58ZW58MHx8MHx8fDA%3D"

    const COLD_URL = "https://images.unsplash.com/photo-1612208695882-02f2322b7fee?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"

    let HOT_URL = "https://tse4.mm.bing.net/th/id/OIP.Jwj63N3HG0IyhI_hqGYPygHaFS?pid=Api&P=0&h=180";
    return(
        <div className="infoBox">
            <div className="cardContainer">
                <Card sx={{maxWidth:345}}>
                    <CardMedia sx={{height:140}} image={info.humidity > 80? RAIN_URL : (info.temp > 20)?HOT_URL : COLD_URL} title="green iguana"/>
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">{info.city} {info.humidity > 80? <ThunderstormIcon/> : (info.temp > 20)? <WbSunnyIcon/> : <AcUnitIcon/> } </Typography>
                        <Typography variant="body2" color="text.secondary" component={"span"}>
                            <p>temperature = {info.temp}&deg;C</p>
                            <p>Humidity = {info.humidity}</p>
                            <p>Min temp = {info.tempMin}&deg;C</p>
                            <p>Max temp = {info.tempMax}&deg;C</p>
                            <p>
                                The weather can be described as <i>{info.weather}</i> and feels like {info.feelsLike}&deg;C
                            </p>
                        </Typography>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
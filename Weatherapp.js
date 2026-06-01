document.querySelector(".Button").addEventListener("click",() =>{
    let cityname=document.querySelector(".input").value;
    let ApiKey='22e7dae6b8c3873f755e446254840bf7';
     let request= new XMLHttpRequest();
     request.open('GET',`https://api.openweathermap.org/data/2.5/weather?q=${cityname}&appid=${ApiKey}`)
     request.send();
     request.addEventListener("load", () =>{
        let response = request.responseText;
   let data = JSON.parse(response)
   console.log(data); 
   let temperature=data.main.temp;
   let condition=data.weather[0].main;
   let tempmax=data.main.temp_max;
   let tempmin=data.main.temp_min;
   document.querySelector(".Location").textContent=cityname;
   document.querySelector(".Temperature").innerHTML=Math.trunc(temperature-273.15)+"°C";
   document.querySelector(".Condition").textContent=condition;
   if(condition == 'Clear'){
     document.querySelector(".WeatherReport").style.backgroundImage="url('ASSETS/sunny.png')"
   }else if(condition == 'Clouds'){
     document.querySelector(".WeatherReport").style.backgroundImage="url('ASSETS/cloudy.png')"
   }else if(condition == 'Rain'){
     document.querySelector(".WeatherReport").style.backgroundImage="url('ASSETS/rainy.png')"
   }
   document.querySelector(".Temp-lie").innerHTML=`<div class="Temp-lie"><p>${Math.trunc(tempmax-273.15)}°C/${Math.trunc(tempmin-273.15)}°C</p></div>`;
     }) 
})
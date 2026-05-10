
let mainDiv = document.getElementById("main");
let btn = document.getElementById("btn");

btn.addEventListener("click",function(){

     let input = document.getElementById("inputCity");
     let city = input.value.trim();

     if (!city){
          alert("Please enter city");
          return;
     }
          console.log("city - ",city)
          fetch(`http://127.0.0.1:8000/weather/?city=${city}`)
             .then(response => response.json())
             .then(weatherData => {
                  console.log(weatherData)
                  console.log(weatherData.name)
                  console.log(weatherData.main.temp)
                  console.log(weatherData.weather[0].description)

                  let dateTime= new Date();


                  let options = {
                  weekday: 'short', // Sat
                  month: 'short',   // Apr
                  day: 'numeric'    // 25
               };
   
                  let formatted = dateTime.toLocaleDateString('en-US', options);
   
                  // Convert to uppercase
                  let currentDate = formatted.toUpperCase();
                  let currentTime= dateTime.toLocaleTimeString();
   
                  console.log(currentDate);


                  console.log(currentTime)

                  /**mainDiv.innerHTML= "";

                  let innerMain2 = document.createElement("div");
                  innerMain2.className = "innerMain2";


                  let innerMain2P1= document.createElement("p");
                  innerMain2P1.textContent= "TODAY'S WEATHER";

                  let innerMain2Div1= document.createElement("div");
                  innerMain2Div1.className="innerMain2Div1"

                  let innerMain2Div1P1= document.createElement("p");
                  innerMain2Div1P1.textContent= `${currentDate}`

                  let innerMain2Div1P2= document.createElement("p");
                  innerMain2Div1P2.textContent= `${currentTime}`

                  innerMain2Div1.appendChild(innerMain2Div1P1)
                  innerMain2Div1.appendChild(innerMain2Div1P2)

                  innerMain2.appendChild(innerMain2P1)
                  innerMain2.appendChild(innerMain2Div1)
                  mainDiv.appendChild(innerMain2)

                  let innerMain3= document.createElement("div")
                  innerMain3.className= "innerMain3"

                  let innerMain3Div1= document.createElement("div")
                  innerMain3Div1.className= "innerMain3Div1"

                  let innerMain3Div1P1= document.createElement("p")
                  innerMain3Div1P1.textContent= `${weatherData.name}`

                  let innerMain3Div1H1= document.createElement("h1")
                  innerMain3Div1H1.textContent= `${weatherData.main.temp}°`

                  innerMain3Div1.appendChild(innerMain3Div1P1)
                  innerMain3Div1.appendChild(innerMain3Div1H1)
                  innerMain3.appendChild(innerMain3Div1)

                  let innerMain3Div2= document.createElement("div")
                  innerMain3Div2.className= "innerMain3Div2"

                  let innerMain3Div2P1= document.createElement("p")
                  innerMain3Div2P1.textContent= `${weatherData.weather[0].description}`


                  let innerMain3Div2P2= document.createElement("p")
                  innerMain3Div2P2.textContent= `${weatherData.weather[0].description}`

                  innerMain3Div2.appendChild(innerMain3Div2P1)
                  innerMain3Div2.appendChild(innerMain3Div2P2)
                  innerMain3.appendChild(innerMain3Div2)

                  mainDiv.appendChild(innerMain3)**/


             }); 
     
});
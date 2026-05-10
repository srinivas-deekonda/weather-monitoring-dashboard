
let searchBtn= document.getElementById("searchBtn")

function weather(city){
    console.log(city)
    fetch(`http://127.0.0.1:8000/weather/?city=${city}`)
       .then(res => res.json())
       .then(data => {
        console.log(data)
        updateUI(data)
       })

}


function updateUI(data){
    console.log(`${data.name}`)

    let location= document.getElementById("location")
    location.textContent= `${data.name},${''}${data.sys.country}`

    let mainLocation= document.getElementById("mainLocation")
    mainLocation.textContent= `${data.name},${''}${data.sys.country}`

    let date= document.getElementById("date")
    let time= document.getElementById("time")

    let dateTime= new Date()
    let options= {
        weekday : "short",
        day : "numeric",
        month : "short",
        year : "numeric"
    }
    let currentDate= dateTime.toLocaleDateString('en-US', options)
    let currentTime= dateTime.toLocaleTimeString()

    date.textContent= `${currentDate}`
    time.textContent= `${currentTime}`

    let temp= document.getElementById("temp")
    temp.textContent= `${data.main.temp}`

    let description= document.getElementById("description")
    description.textContent= `${data.weather[0].description}`

    let feelLike= document.getElementById("feelLike")
    feelLike.textContent= `${data.main.feels_like}`

    let temperature= document.getElementById("temperature")
    temperature.textContent= `Temperature : ${data.main.temp}`

    let humidity= document.getElementById("humidity")
    humidity.textContent= `Humidity : ${data.main.humidity}`

    let wind= document.getElementById("wind")
    wind.textContent= `Wind : ${data.wind.speed}`

    let visibility= document.getElementById("visibility")
    visibility.textContent= `Visibility : ${data.visibility}`

    let alertMsg;
    let alertDescription;
    let alertMode;
    let alertColor;

    if (data.main.temp > 40){
        alertMsg= "VERY HOT"
        alertDescription= "Stay hydrated and avoid direct sunlight"
        alertMode= "ALERT MODE"
        alertColor= "red"
    }else{
        alertMsg= "NORMAL"
        alertDescription= "Normal hot don't worry"
        alertMode= "SAFE MODE"
        alertColor= "green"
    }

    let status= document.getElementById("status")
    status.textContent= `${alertMsg}`
    status.style.color= alertColor

    let statusDescription= document.getElementById("statusDescription")
    statusDescription.textContent= `${alertDescription}`

    let alertBtn= document.getElementById("alertBtn")
    alertBtn.textContent= `${alertMode}`
    alertBtn.style.backgroundColor= alertColor


}


searchBtn.addEventListener("click",function(){

    let inputCity= document.getElementById("city")
    let city= inputCity.value.trim()

    if (!city){
        alert("Enter the city")
        return
    }
    weather(city)
       
})

const API_KEY="0133cc5316757ac730cc46ae342334e4"
const form=document.querySelector("#weatherForm")
const cityInput=document.querySelector("#city")
const container=document.querySelector(".info")
const historyDiv=document.querySelector("#history")
const consoleLog=document.querySelector("#consoleLog")
let visitedCities=JSON.parse(localStorage.getItem("visitedCities")) || []

function log(msg){
    console.log(msg)
    consoleLog.innerHTML+=`<p>${msg}</p>`
}

function displayHistory(){
    historyDiv.innerHTML=""
    visitedCities.forEach(city=>{
        const span=document.createElement("span")
        span.innerText=city
        span.addEventListener("click",()=>{
            cityInput.value=city
            form.dispatchEvent(new Event("submit"))
        })
        historyDiv.appendChild(span)
    })
}

displayHistory()
form.addEventListener("submit",async(e)=>{
    e.preventDefault()
    const city=cityInput.value
    if(!city) return
    log("[SYNC] Search clicked")
    try{
        log("[ASYNC] Fetch starting")
        const response=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`)
        log("[PROMISE] Response received")
        const weatherData=await response.json()
        log("[ASYNC] Data processed")
        if(weatherData.cod==200){
            container.innerHTML=`
            <p><b>City:</b> ${weatherData.name}</p>
            <p><b>Temp:</b> ${(weatherData.main.temp-273).toFixed(1)} °C</p>
            <p><b>Weather:</b> ${weatherData.weather[0].main}</p>
            <p><b>Humidity:</b> ${weatherData.main.humidity}%</p>
            <p><b>Wind:</b> ${weatherData.wind.speed} km/h</p>
            `
            if(!visitedCities.includes(city)){
                visitedCities.push(city)
                localStorage.setItem("visitedCities",JSON.stringify(visitedCities))
                displayHistory()
            }
        }else{
            container.innerHTML=`<p style="color:red">City not found</p>`
        }
    }catch(error){
        log("[ERROR] Network error")
        container.innerHTML=`<p style="color:red">Network Error</p>`
    }
})

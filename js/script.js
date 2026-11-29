console.log("script.js loaded");

//google maps api
(g=>{var h,a,k,p="The Google Maps JavaScript API",c="google",l="importLibrary",q="__ib__",m=document,b=window;b=b[c]||(b[c]={});var d=b.maps||(b.maps={}),r=new Set,e=new URLSearchParams,u=()=>h||(h=new Promise(async(f,n)=>{await (a=m.createElement("script"));e.set("libraries",[...r]+"");for(k in g)e.set(k.replace(/[A-Z]/g,t=>"_"+t[0].toLowerCase()),g[k]);e.set("callback",c+".maps."+q);a.src=`https://maps.${c}apis.com/maps/api/js?`+e;d[q]=f;a.onerror=()=>h=n(Error(p+" could not load."));a.nonce=m.querySelector("script[nonce]")?.nonce||"";m.head.append(a)}));d[l]?console.warn(p+" only loads once. Ignoring:",g):d[l]=(f,...n)=>r.add(f)&&u().then(()=>d[l](f,...n))})({
    key: "AIzaSyCsiU0cOdTZq9qvPiCpuqLVKLiiLE5wFbU",
    v: "weekly",
    // Use the 'v' parameter to indicate the version to use (weekly, beta, alpha, etc.).
    // Add other bootstrap parameters as needed, using camel case.
});

async function initMap() {
    const mapElement = document.getElementById("map");

    if (!mapElement) {
        return;
    }

    const { Map } = await google.maps.importLibrary("maps");


    const map = new Map(document.getElementById("map"), {
        center: { lat: 40.9115, lng: -90.6474 },
        zoom: 16
    });
}

initMap();

//calendar
const today = new Date();
let currentMonth = today.getMonth();
let currentYear = today.getFullYear();


const prevButton = document.getElementById("prev-month");
const nextButton = document.getElementById("next-month");

if (prevButton && nextButton) {

    document.getElementById("prev-month").addEventListener("click", function() {
        currentMonth--;

        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }

        updateCalendar();
    });

    document.getElementById("next-month").addEventListener("click", function() {
        currentMonth++;

        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }

        updateCalendar();
    });
}

function updateCalendar() {
    const date = new Date(currentYear, currentMonth);

    document.getElementById("month-year").innerHTML =
        date.toLocaleString("en-US", { month: "long" }) +
        "<br><span style='font-size:18px'>" + currentYear + "</span>";

    const daysContainer = document.getElementById("days");

daysContainer.innerHTML = "";

const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

const firstDay = new Date(currentYear, currentMonth, 1).getDay();

const startingPosition = (firstDay + 6) % 7;

for (let i = 0; i < startingPosition; i++) {
    const li = document.createElement("li");
    daysContainer.appendChild(li);
}

for (let day = 1; day <= daysInMonth; day++) {
    const li = document.createElement("li");

    li.textContent = day;

    if (
        today.getDate() === day &&
        today.getMonth() === currentMonth &&
        today.getFullYear() === currentYear
) {
    li.classList.add("today");
}

daysContainer.appendChild(li);
}
}

updateCalendar();
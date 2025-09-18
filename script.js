let myTime = document.querySelector(".time-container");
let myDate = document.querySelector(".date-container");

const totalMonths = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const totalDay = ["Monday","Tuesday","Wednesday","Thurday","Friday","Saturday","Sunday"];

fetchDate();
setInterval(fetchDate, 1000);

function fetchDate(){
    const now = new Date();
    let date = now.getDate();
    let day = now.getDay();
    let mon = now.getMonth();
    let year = now.getFullYear();
    let newDate = `${totalDay[day-1]}, ${totalMonths[mon]} ${date} , ${year}`;
    myDate.innerText = newDate;
    fetchTime();
    
}

function fetchTime(){
    const now = new Date();

    let hr = now.getHours();
    let min = now.getMinutes();
    let sec = now.getSeconds();

    let period = "AM";

    if(hr >= 12){
        hr -= 12;
        period = "PM";
    }
    if(hr === 0){
        hr = 12;
    }
    
     hr  =  hr.toString().padStart(2, '0');
     min = min.toString().padStart(2, '0');
     sec = sec.toString().padStart(2, '0');
    
    let newTime1 = `${hr}:${min}:${sec} ${period}`;
    myTime.innerText = newTime1;
}

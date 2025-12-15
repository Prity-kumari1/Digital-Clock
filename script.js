// const liveTime  = document.getElementById("time");
// const liveDate = document.getElementById("date");
// const timeFunction = ()=>{
//     const time = new Date();
//     const hours = time.getHours();
//     if(hours<12){
//         hours = 12-hours;
//     }
//     const minutes = time.getMinutes()
//     const second = time.getSeconds();
//     const currentTime= `${hours} : ${minutes} : ${second}`
//     liveTime.innerText = currentTime;
//    return currentTime;  

// }
// const day = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
// const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
// const getDays = ()=>{
//     const time = new Date();
//     const days = day[time.getDay()]
//     const month = months[time.getMonth()];
//     const date = time.getDate()
//     const year = time.getFullYear();

//     const currentDate = `${days}, ${month} ${date}, ${year} `;
//     liveDate.innerText = currentDate;
// }
// getDays();
// setInterval(() => {
//     timeFunction();
// }, 1000);

const liveTime  = document.getElementById("time");
const liveDate = document.getElementById("date");

const day = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// 2-digit helper
const padZero = (num) => num < 10 ? "0" + num : num;

const updateClock = () => {
    const time = new Date();

    let hours = time.getHours();
    const minutes = padZero(time.getMinutes());
    const seconds = padZero(time.getSeconds());

    // AM / PM
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12; // 12-hour format
    hours = padZero(hours);

    // Time show
    liveTime.innerText = `${hours} : ${minutes} : ${seconds} ${ampm}`;

    // Date show
    const currentDay = day[time.getDay()];
    const currentMonth = months[time.getMonth()];
    const date = time.getDate();
    const year = time.getFullYear();

    liveDate.innerText = `${currentDay}, ${currentMonth} ${date}, ${year}`;
};

// initial call
updateClock();

// update every second
setInterval(updateClock, 1000);

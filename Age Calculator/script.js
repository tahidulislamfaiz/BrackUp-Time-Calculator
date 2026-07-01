// function CalculateAge() {
//     let date = document.getElementById('datee').value;
//     if (!date) {
//         alert("please select your date of birth");
//         return;
//     }

//     //----------------------------------
//     //---if(date===""){
//     //     alert('please select your date of birth')
//     // }

//     //--------------------------------------------

//     let birthDate = new Date(date);
//     let today = new Date();

//     if (birthDate > today) {
//         alert('birth date can not be in the future');
//         return;
//     }
//     let years = today.getFullYear() - birthDate.getFullYear();
//     let months = today.getMonth() - birthDate.getMonth();
//     let days = today.getDate() - birthDate.getDate();
//     let hours = today.getHours() - birthDate.getHours();
//     let minutes = today.getMinutes() - birthDate.getMinutes();
//     let second = today.getSeconds() - birthDate.getSeconds();


//     if (days < 0) {
//         months--;
//         let previousMonth = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
//         days = days + previousMonth;
//     }

//     if (months < 0) {
//         years--;
//         months += 12;
//     }

//     if (second < 0) {
//         second += 60;
//         minutes--;
//     }

//     if (minutes < 0) {
//         minutes += 60;
//         hours--;
//     }

//     if (hours < 0) {
//         hours += 24;
//         days--;
//     }

//     document.getElementById("Years").innerText = years;
//     document.getElementById("Month").innerText = months;
//     document.getElementById("Days").innerText = days;
//     document.getElementById("Hours").innerText = hours;
//     document.getElementById("Minutes").innerText = minutes;
//     document.getElementById("second").innerText = second;

// }

//---------------------------------------------------------

// let intervalId;

// function CalculateAge() {

//     let date = document.getElementById('datee').value;

//     if (!date) {
//         alert("Please select your date of birth");
//         return;
//     }

//     // আগের interval থাকলে বন্ধ করবে
//     clearInterval(intervalId);

//     // প্রথমবার সাথে সাথে দেখাবে
//     updateAge(date);

//     // এরপর প্রতি ১ সেকেন্ডে আপডেট হবে
//     intervalId = setInterval(function () {
//         updateAge(date);
//     }, 1000);
// }

// function updateAge(date) {

//     let birthDate = new Date(date);
//     let today = new Date();

//     if (birthDate > today) {
//         alert("Birth date can't be in the future");
//         clearInterval(intervalId);
//         return;
//     }

//     let years = today.getFullYear() - birthDate.getFullYear();
//     let months = today.getMonth() - birthDate.getMonth();
//     let days = today.getDate() - birthDate.getDate();
//     let hours = today.getHours() - birthDate.getHours();
//     let minutes = today.getMinutes() - birthDate.getMinutes();
//     let seconds = today.getSeconds() - birthDate.getSeconds();

//     // Second
//     if (seconds < 0) {
//         seconds += 60;
//         minutes--;
//     }

//     // Minute
//     if (minutes < 0) {
//         minutes += 60;
//         hours--;
//     }

//     // Hour
//     if (hours < 0) {
//         hours += 24;
//         days--;
//     }

//     // Day
//     if (days < 0) {
//         months--;
//         let previousMonthDays = new Date(
//             today.getFullYear(),
//             today.getMonth(),
//             0
//         ).getDate();

//         days += previousMonthDays;
//     }

//     // Month
//     if (months < 0) {
//         months += 12;
//         years--;
//     }

//     // Output
//     document.getElementById("Years").innerText = years;
//     document.getElementById("Month").innerText = months;
//     document.getElementById("Days").innerText = days;
//     document.getElementById("Hours").innerText = hours;
//     document.getElementById("Minutes").innerText = minutes;
//     document.getElementById("second").innerText = seconds;
// }
//-----------------------------------------------

// let intervalId;

// function CalculateAge() {
//     let date = document.getElementById('datee').value;
//     if (!date) {
//         alert('please select your date of birth')
//         return;
//     }
//     clearInterval(intervalId);

//     updateAge(date);

//     intervalId=setInterval(function (){
//         updateAge(date);
//     },1000);
// }

//     function updateAge(date){

//     let birthDate = new Date(date);
//     let today = new Date();

//     if (birthDate > today) {
//         alert('birth date can not be in the future');
//         return;
//     }

//     let years = today.getFullYear() - birthDate.getFullYear();

//     let month = today.getMonth() - birthDate.getMonth();

//     let day = today.getDate() - birthDate.getDate();

//     let hours = today.getHours() - birthDate.getHours();

//     let minutes = today.getMinutes() - birthDate.getMinutes();

//     let second = today.getSeconds() - birthDate.getSeconds();


//     if (day < 0) {
//         month--;
//         let previousDay = new Date(today.getFullYear(), today.getMonth(), 0).getDate();

//         day = day + previousDay;
//     }

//     if (month < 0) {
//         years--;
//         month += 12;
//     }
//     if (second < 0) {
//         minutes--;
//         second += 60;
//     }
//     if (minutes < 0) {
//         hours--;
//         minutes += 60;
//     }

//     if (hours < 0) {
//         day--;
//         hours += 24;
//     }

//     document.getElementById('Years').innerText = years;
//     document.getElementById('Month').innerText = month;
//     document.getElementById('Days').innerText = day;
//     document.getElementById('Hours').innerText = hours;
//     document.getElementById('Minutes').innerText = minutes;
//     document.getElementById('second').innerText = second;

// }

//-----------------------------------------------------
let intervalId;
function CalculateAge() {
    let date = document.getElementById("datee").value;
    if (!date) {
        alert('please select your date of birth');
        return;
    }
    clearInterval(intervalId);
    updateAge(date);

    intervalId = setInterval(function () {
        updateAge(date);
    }, 1000);

}

function updateAge(date) {
    let birthDate = new Date(date);
    let today = new Date();

    if (birthDate > date) {
        alert('bithdate can not be in the future');
        return;
    }


    let years = today.getFullYear() - birthDate.getFullYear();
    let month = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();
    let hours = today.getHours() - birthDate.getHours();
    let minutes = today.getMinutes() - birthDate.getMinutes();
    let second = today.getSeconds() - birthDate.getSeconds();

    if (days < 0) {
        month--;
        let previousDay = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
        days = days + previousDay;
    }
    if (month < 0) {
        years--;
        month += 12;
    }
    if (second < 0) {
        minutes--;
        second += 60;
    }
    if (minutes < 0) {
        hours--;
        minutes += 60;
    }
    if (hours < 0) {
        days--;
        hours += 24;
    }


    document.getElementById('Years').innerText = years;
    document.getElementById('Month').innerText = month;
    document.getElementById('Days').innerText = days;
    document.getElementById('Hours').innerText = hours;
    document.getElementById('Minutes').innerText = minutes;
    document.getElementById('second').innerText = second;

}
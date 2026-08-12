let monthYear = document.querySelector(".monthYear");
let prevBtn = document.querySelector(".prev");
let nextBtn = document.querySelector(".next");
let calendarBody = document.querySelector(".calendar-body");

let date = new Date();
let month = date.getMonth();
let year = date.getFullYear();

let months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]

const changeMonthYear = () => {
    monthYear.innerText = months[month] + " " + year;
}

const prevClicked = () => {
    prevBtn.addEventListener("click", () => {
        month--;
        if (month < 0) {
            month = 11;
            year--;
            changeMonthYear();
        } else {
            changeMonthYear();
        }
        renderCalendar();
    })
}

const nextClicked = () => {
    nextBtn.addEventListener("click", () => {
        month++;
        if (month > 11) {
            month = 0;
            year++;
            changeMonthYear();
        } else {
            changeMonthYear();
        }
        renderCalendar();
    })
}

const renderCalendar = () => {
    calendarBody.innerHTML = "";
    let firstDay = new Date(year, month, 1).getDay();
    let totalDays = new Date(year, month+1, 0).getDate();
    let row = document.createElement("tr");
    for (let i = 0; i < firstDay; i++) {
        row.innerHTML += "<td></td>";
    }
    for (let day = 1; day <= totalDays; day++) {
        row.innerHTML += "<td>" + day + "</td>";
        if ((day + firstDay) % 7 === 0) {
            calendarBody.appendChild(row);
            row = document.createElement("tr");
        } 
    }
    calendarBody.appendChild(row);
}

changeMonthYear();
prevClicked();
nextClicked();
renderCalendar();
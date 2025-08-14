const date = new Date();

const currentMonth = date.getMonth(); // current month #
const currentDay = date.getDay(); // day of the week
const currentDate = date.getDate(); // current date/number
const currentYear = date.getFullYear(); // current year

// console.log(currentMonth);
// console.log(currentDay);
// console.log(currentDate);
// console.log(currentYear);

const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "November",
    "December"
];


// Set month title
const monthTitle = document.getElementById("month");
monthTitle.innerHTML = months[currentMonth];


// Get and store habit
const habitTitle = document.getElementById("habit-title");

const savedHabit = localStorage.getItem("habit");
if (savedHabit && savedHabit.length > 0) {
    habitTitle.innerHTML = savedHabit;
} else {
    habitTitle.innerHTML = "Click to set your habit";
}

habitTitle.onclick = function () {
    const habit = prompt("What is your habit?", habitTitle.innerHTML);

    if (!habit || habit.trim().length === 0) {
        habitTitle.innerHTML = "Click to set your habit";
        localStorage.setItem("habit", "");
    } else {
        habitTitle.innerHTML = habit;
        localStorage.setItem("habit", habit);
    }
}



// Calendar setup
const daysInTheMonthList = [31, 28, 31, 30, 31, 31, 30, 31, 30, 31, 30, 31];
const daysInThisMonth = daysInTheMonthList[currentMonth];

let daysCompleted = 0;
const totalDays = document.getElementById("total-days");

let dayCount = 0;
let rowCount = 0;
const days = document.getElementsByClassName("days");

for (let i = 0; i < days.length; i++) {
    const day = days[rowCount].getElementsByClassName("day");

    for (let j = 0; j < day.length; j++) {
        if (dayCount == currentDate - 1) {
            day[j].setAttribute("style", "border: 2px solid black");
        };

        if (dayCount < daysInThisMonth) {
            day[j].innerHTML = dayCount + 1;
            day[j].setAttribute("id", "day" + (dayCount + 1));
            dayCount++;
        } else {
            day[j].innerHTML = "";
            day[j].setAttribute("style", "background-color: white");
        }
    }
    rowCount++;
}


// Data storage
const completed = new Array(31);

for (let i = 0; i < dayCount; i++) {
    let tempString = "" + (currentMonth + 1) + "-" + (i + 1) + "-" + currentYear;

    console.log("Storing date: " + tempString);

    let tempDay = localStorage.getItem(tempString);
    console.log(tempDay);

    if (tempDay == null || tempDay == "false") {
        localStorage.setItem(tempString, "false");
    } else if (tempDay == "true") {
        daysCompleted++;
    }
    totalDays.innerHTML = daysCompleted + "/" + daysInThisMonth;
}

console.log("Completed array: " + completed);
console.log("Total days completed: " + daysCompleted);

for (let i = 0; i < currentDate; i++) {
    let tempString = "" + (currentMonth + 1) + "-" + (i + 1) + "-" + currentYear;
    console.log(tempString);

    let chosenDay = localStorage.getItem(tempString);
    console.log(i + 1 + ": " + chosenDay);

    const chosenDayDiv = document.getElementById("day" + (i + 1));
    if (chosenDay == "true") {
        chosenDayDiv.style.backgroundColor = "pink";
        chosenDayDiv.style.cursor = "pointer";
    } else {
        chosenDayDiv.style.backgroundColor = "white";
        chosenDayDiv.style.cursor = "pointer";
    }
}


// Count completed days
const dayDivs = document.querySelectorAll(".day");

for (let i = 0; i < currentDate; i++) {
    dayDivs[i].onclick = function (e) {
        const num = e.target.innerHTML;
        const selectedDate = document.getElementById(e.target.id);
        let storageString = "" + (currentMonth + 1) + "-" + num + "-" + currentYear;

        if (localStorage.getItem(storageString) === "false") {
            selectedDate.style.backgroundColor = "pink";
            localStorage.setItem(storageString, true);
            daysCompleted++;
        } else {
            selectedDate.style.backgroundColor = "white";
            localStorage.setItem(storageString, false);
            daysCompleted--;
        }
        totalDays.innerHTML = daysCompleted + "/" + dayCount;
        console.log(daysCompleted, currentDate);

        if (daysCompleted === currentDate) {
            alert("Good job!");
        }
    }
}


// Reset button
const resetButton = document.getElementById("reset");

resetButton.onclick = function () {
    for (let i = 0; i < dayCount; i++) {
        let tempString = "" + (currentMonth + 1) + "-" + (i + 1) + "-" + currentYear;
        console.log(tempString);

        localStorage.setItem(tempString, false);

        const curDay = document.getElementById("day" + (i + 1));
        curDay.style.backgroundColor = "white";
    }
    daysCompleted = 0;
    totalDays.innerHTML = daysCompleted + "/" + daysInThisMonth;
    habitTitle.innerHTML = "Click to set your habit";
}
const hourVar = document.getElementById("hour");
const minuteVar = document.getElementById("minute");
const secondVar = document.getElementById("second");
const alarm = new Audio('./alarm.mp3');
let isRunning = false;

const getTimeValue = () =>{
  var inputMinute = document.getElementById("minuteValue").value;
  var inputMinuteValue = parseInt(inputMinute) || 0;

  if (inputMinuteValue >= 60){
    hourVar.innerHTML = Math.floor(inputMinute / 60);
    minuteVar.innerHTML= inputMinute % 60;
  } else {
    hourVar.innerHTML = 0;
    minuteVar.innerHTML = inputMinuteValue;
  }

  return document.getElementById("minuteValue").value = "";
}

const startButton = () => {
  isRunning = !isRunning;
  document.getElementById("spButton").innerHTML = isRunning ? "Pause" : "Start";

  if (isRunning) {
    // Mulai countdown
    intervalId = setInterval(() => {
      let hour = parseInt(hourVar.innerHTML);
      let minute = parseInt(minuteVar.innerHTML);
      let second = parseInt(secondVar.innerHTML);

      if (hour === 0 && minute === 0 && second === 0) {
        clearInterval(intervalId);
        isRunning = false;
        document.getElementById("spButton").innerHTML = "Start";
        alarm.play();
        return;
      }

      if (second === 0) {
        if (minute === 0) {
          if (hour > 0) {
            hour--;
            minute = 59;
          }
        } else {
          minute--;
        }
        second = 59;
      } else {
        second--;
      }

      hourVar.innerHTML = hour;
      minuteVar.innerHTML = minute;
      secondVar.innerHTML = second;
    }, 1000);
  } else {
    clearInterval(intervalId); // pause
  }
};

const resetButton = () =>{
  hourVar.innerHTML = "00";
  minuteVar.innerHTML = "00";
  secondVar.innerHTML = "00";
}

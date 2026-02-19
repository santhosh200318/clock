let millsec = 0;
let sec = 0;
let min = 0;
let refElem = document.getElementById("ref");
let interval = null;
let isTimerStarted = false;


function start() {

    if (isTimerStarted == true) {
        return;
    }

    isTimerStarted = true;

    interval = setInterval(timer, 100);

    function timer() {
        millsec += 100;

        if (millsec >= 1000) {
            sec++;
            millsec = 0;
        }
        if (sec >= 60) {
            min++;
            sec = 0;
            millsec = 0;
        }
        let secZero = sec <= 9 ? "0" : "";
        let minZero = min <= 9 ? "0" : "";
        let timer = `${minZero}${min} : ${secZero}${sec} : ${millsec}`;
        refElem.innerText = timer;


    }


}

function stop() {
    interval = clearInterval(interval);
    isTimerStarted = false;
}

function reset() {
    clearInterval(interval);
    sec = 0;
    min = 0;
    millsec = 0;


    refElem.innerText = `00 : 00 : 000`;
    isTimerStarted = false
}
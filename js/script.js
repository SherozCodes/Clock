tabsItem = document.querySelectorAll('.tabsItem');
tabsContent = document.querySelectorAll('.tabsContentItem');

tabsItem.forEach((item, i) => {
    item.addEventListener('click', () => {

        if (i == 0) {
            tabsItem[0].classList.add('active');
            tabsItem[1].classList.remove('active');
            tabsContent[0].classList.add('active');
            tabsContent[1].classList.remove('active');

        } else {
            tabsItem[1].classList.add('active');
            tabsItem[0].classList.remove('active');
            tabsContent[1].classList.add('active');
            tabsContent[0].classList.remove('active');
        }

    });
});

let stopwatchMseconds = document.querySelector('.stopwatch__mseconds');
let stopwatchSeconds = document.querySelector('.stopwatch__seconds');
let stopwatchMinutes = document.querySelector('.stopwatch__minutes');
let stopwatchBtn = document.querySelector('.stopwatch__btn');
let tabsLinkSpan = document.querySelector(".tabsLink_span")

let stop;

function watchTimer() {
    stop = setInterval(() => {
        stopwatchMseconds.textContent++

        if(stopwatchMseconds.innerHTML >= 59){
            stopwatchSeconds.textContent++
            stopwatchMseconds.textContent = 0;
        }

        if (stopwatchSeconds.innerHTML >= 59){
            stopwatchMinutes.textContent++
            stopwatchSeconds.textContent = 0;
        }


    }, 20);
}


stopwatchBtn.addEventListener('click', () => {
    if (stopwatchBtn.innerHTML == 'start') {
        watchTimer();
        stopwatchBtn.innerHTML = 'stop';
        tabsLinkSpan.style.animation = 'active 1s linear infinite';
    } else if (stopwatchBtn.innerHTML == 'stop') {
        clearInterval(stop);
        stopwatchBtn.innerHTML = 'clear';
        tabsLinkSpan.style.animation = 'none';
    }else if (stopwatchBtn.innerHTML == 'clear') {
        stopwatchMseconds.textContent = '00';
        stopwatchSeconds.textContent = '00';
        stopwatchMinutes.textContent = '00';
        stopwatchBtn.innerHTML = 'start';
        tabsLinkSpan.style.animation = 'none';
    }
});
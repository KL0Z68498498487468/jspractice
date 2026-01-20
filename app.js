"use strict"

let hours = document.querySelector(".soat")
let minute = document.querySelector(".minut")
let second = document.querySelector(".sekund")
let cardHours = document.getElementsByClassName("card-hours")
let cardMinute = document.getElementsByClassName("card-minut")
let cardSecond = document.getElementsByClassName("card-second")

let sekund = 59
let sogot = 59
let minut = 59

function timer() {
    setInterval(() => {
        sekund--
        second.textContent = sekund
        if (sekund == 0) {
            sekund = 59
            minut--
            minute.textContent = minut
        } if (minut == 0) {
            minut = 59
            sogot--
            hours.textContent = sogot
        } if (sogot == 0) {
            sogot = 3
            minut = 59
            sekund = 59
        }
    }, 1000)
}
timer()

function cardTimer() {
    for (let i = 0; i < cardSecond.length; i++) {
        let localSecund = 60
        let localMinut = 59
        setInterval(() => {
            localSecund--
            cardSecond[i].textContent = localSecund
            if (localSecund == 0) {
                localSecund = 59
                localMinut--
                cardMinute[i].textContent = `${localMinut}:`
            }
        }, 1000)
    }
}
cardTimer()
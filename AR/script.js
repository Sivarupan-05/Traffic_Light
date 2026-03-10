let red = document.getElementById("stopButton")
let der = document.getElementById("stopLight")

let yellow = document.getElementById("readyButton")
let wolley = document.getElementById("readyLight")

let green = document.getElementById("goButton")
let neerg = document.getElementById("goLight")

function nil() {
    red.style.backgroundColor = "#cf1124"
    der.style.backgroundColor = "#cf1124"
    yellow.style.backgroundColor = "#1f1d41"
    wolley.style.backgroundColor = "#4b5069"
    green.style.backgroundColor = "#1f1d41"
    neerg.style.backgroundColor = "#4b5069"
}

function gavani() {
    yellow.style.backgroundColor = "#f7c948"
    wolley.style.backgroundColor = "#f7c948"
    red.style.backgroundColor = "#1f1d41"
    der.style.backgroundColor = "#4b5069"
    green.style.backgroundColor = "#1f1d41"
    neerg.style.backgroundColor = "#4b5069"
}

function sel() {
    green.style.backgroundColor = "#199473"
    neerg.style.backgroundColor = "#199473"
    red.style.backgroundColor = "#1f1d41"
    der.style.backgroundColor = "#4b5069"
    yellow.style.backgroundColor = "#1f1d41"
    wolley.style.backgroundColor = "#4b5069"
}
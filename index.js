let home = 0
let guest = 0

let homeScoreEl = document.getElementById("home-score")
let guestScoreEl = document.getElementById("guest-score")
console.log(homeScoreEl)
console.log(guestScoreEl)

function reset(){
    
}

function plus1H() {
    home += 1
    homeScoreEl.textContent = home
    console.log("home " + home + " Guest " + guest)
}

function plus2H() {
    home += 2
    homeScoreEl.textContent = home
    console.log("home " + home + " Guest " + guest)
}

function plus3H() {
    home += 3
    homeScoreEl.textContent = home
    console.log("home " + home + " Guest " + guest)
}

function plus1G() {
    guest += 1
    guestScoreEl.textContent = guest
    console.log("home " + home + " Guest " + guest)
}

function plus2G() {
    guest += 2
    guestScoreEl.textContent = guest
    console.log("home " + home + " Guest " + guest)
}

function plus3G() {
    guest += 3
    guestScoreEl.textContent = guest
    console.log("home " + home + " Guest " + guest)
}

function reset(){
    home = 0
    guest = 0
    guestScoreEl.textContent = guest
    homeScoreEl.textContent = home
    console.log("home " + home + " Guest " + guest)

    
    
}
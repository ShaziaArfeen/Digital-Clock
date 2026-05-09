function clock() {
    let now = new Date();
    let hours = now.getHours()
    let minutes = now.getMinutes()
    let seconds = now.getSeconds()
    document.getElementById("digitalclock").innerHTML = `${hours} : ${minutes} : ${seconds}`
}
setInterval(clock, 1000);
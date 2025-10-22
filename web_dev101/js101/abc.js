function func() {
    console.log("Logging from a func")
}

let id = setInterval(func, 2000)
console.log(id)
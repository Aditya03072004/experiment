let inp = document.querySelector("input");

inp.addEventListener("keydown", function(event) {
    console.log(event.code)
    if(event.code=="KeyW"){
        console.log("Character moves forward");
    }
    if(event.code=="KeyA"){
        console.log("Character moves backward");
    }
    if(event.code=="KeyS"){
        console.log("Character moves backwards");
    }
    if(event.code=="KeyD"){
        console.log("Character moves right");
    }
})
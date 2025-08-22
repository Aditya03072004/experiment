let form = document.querySelector("form");

// form.addEventListener("submit", function(event) {
//     event.preventDefault()
//     // let user = document.querySelector("#user");
//     // let pass = document.querySelector("#pass");
//     alert(`username = ${this.elements[0].value}
// password = ${this.elements[1].value}`);

//     console.log("form submitted")
// })

form.addEventListener("submit", function(event) {
    event.preventDefault()
});
let user = document.querySelector("#user");
 user.addEventListener("change", function() {
    console.log(`final value = ${this.value}`)
 });
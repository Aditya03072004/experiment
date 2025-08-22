let url = "https://catfact.ninja/fact";
let url2 = "https://dog.ceo/api/breeds/image/random"
let btn = document.querySelector(".btn");
let result = document.querySelector("#fact");
let image = document.querySelector("#img");

async function getimg() {
    try{
        let img = await axios.get(url2);
        return img.data.message;
    }
    catch (err) {
        console.log("error --", err);
    }
}
async function getfacts() {
    try{
        let res = await axios.get(url);
        return res.data.fact;
    }
    catch (err) {
        console.log("error --", err);
    }
}
btn.addEventListener("click", async() => {
   let ans = await getfacts();
   result.innerText = ans;
   let link = await getimg();
   image.setAttribute("src", link);
});
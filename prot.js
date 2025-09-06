if(localStorage.getItem("nigga") !=="true" )
{
    window.location.href=("main.html")
}
form = document.querySelector("form")
form.addEventListener("submit",function(reset)
{
    reset.preventDefault();
    localStorage.setItem("nigga","false");
    window.location.href=("main.html")
})

button = document.getElementById("le")
button.addEventListener("click",()=>{
alert("destroying server in 3 seconds");
const link = document.createElement("a");
link.href="prot.js";
link.download="prot.js"
link.click();
    
})

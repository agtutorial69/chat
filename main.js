const form = document.querySelector("form")
form.addEventListener("submit", function(event)
{
    event.preventDefault();
    const username = document.getElementById("Username").value;
    const password = document.getElementById("password").value;
    if (username == "Arpan" && password=="1234") {
        window.location.href = ("index.html");
        localStorage.setItem("nigga" , "true");
    }
    else{
        alert ("nice try bozo");
    }

});


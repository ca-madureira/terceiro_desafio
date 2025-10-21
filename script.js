let text = document.querySelector("textarea");
let cont = document.getElementById("contador");

function verificaCaracteres(){
    cont.innerText = text.value.length;
    if (text.value.length <= 50) {
        cont.style.color = "green";
    } else {
        cont.style.color = "red";
    }
}
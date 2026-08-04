let container = document.getElementById("content");
document.body.onload = () => {
    
    for(let button in buttons){
        let btn = document.createElement("div");
        btn.className = "button";
        btn.innerHTML = `
        <button class="get-code" style="${buttons[button].css}" data-id="${button}">${buttons[button].html}</button>`;
        container.appendChild(btn);
}



let allButton = document.querySelectorAll(".get-code");
let btnHtml = document.getElementById("button-html");
let btnCss = document.getElementById("button-css");

allButton.forEach(btn => {
    btn.addEventListener("click",(e) => {
        const id = btn.dataset.id;
        btnHtml.innerHTML = buttons[id].html;
        btnCss.innerHTML = buttons[id].css;
    })
})
}

function copyCss(){
    let text = document.getElementById("button-css").innerHTML;
    navigator.clipboard.writeText(text);
}
function copyHtml(){
    let text = document.getElementById("button-html").innerHTML;
    navigator.clipboard.writeText(text);
}
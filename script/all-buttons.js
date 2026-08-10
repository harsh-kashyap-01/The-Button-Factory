let container = document.getElementById("content");
let loadingScreen = document.getElementById("loading-screen");
let loadingText = document.getElementById("loading-text");

async function load(){
    
        loadingScreen.style.display = "flex";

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
setUp(allButton);

        await new Promise(resolve => setTimeout(resolve, 2000));
        loadingScreen.style.display = "none";
       }
       
       document.body.onload = () => {
           load();
       }




function copyCss(){
    let text = document.getElementById("button-css").innerHTML;
    navigator.clipboard.writeText(text);
}
function copyHtml(){
    let text = document.getElementById("button-html").innerHTML;
    navigator.clipboard.writeText(text);
}


let content = document.getElementById("content");
let buildUi = document.getElementById("build");
function builder(){
    content.classList.toggle("full-content")
    buildUi.classList.toggle("build-show");
}
function cutBuild(){
    buildUi.classList.remove("build-show");
    content.classList.remove("full-content");
}

let homeUi = document.getElementById("main");
let aboutUi = document.getElementById("about");


function about(){

        check = true;
        homeUi.style.display = "none";
        aboutUi.style.display = "flex";
    
}
function home(){
    
        check = false;
        homeUi.style.display = "block";
        aboutUi.style.display = "none";
      
}

function setUp(allButton){

    
let searchInput = document.getElementById("search-input");
searchInput.addEventListener("input", () => {
    
    let value = searchInput.value.toLowerCase();
    
    allButton.forEach(btn => {

    let name = btn.textContent.toLowerCase();

    if(name.includes(value)) {
        btn.parentElement.style.display = "";
    }
    else {
        btn.parentElement.style.display = "none";
    }

})

})

}

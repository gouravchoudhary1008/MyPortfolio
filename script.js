let menuBtn = document.getElementById("menu-btn");
let navMenu = document.getElementById("nav-menu");

menuBtn,addEventListener("click",function(){
    navMenu.classList.toggle("active");
});

let themeBtn = document.getElementById("theme-btn");
themeBtn.addEventListener("click", function(){
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeBtn.innerHTML = "☀️";
        
    } else {
        themeBtn.innerHTML = "🌙";
        
    }

})
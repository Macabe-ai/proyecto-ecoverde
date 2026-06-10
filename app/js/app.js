const year = document.getElementById("year");

year.textContent = new Date().getFullYear();

document
.getElementById("btnServicios")
.addEventListener("click", () => {

    document
    .getElementById("servicios")
    .scrollIntoView({
        behavior:"smooth"
    });

});
const usuario = document.getElementById("usuario");
const texto = document.getElementById("texto");

const publicar = document.getElementById("publicar");
const cards = document.getElementById("cards");

const tema = document.getElementById("tema");



tema.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});



publicar.addEventListener("click", () => {

    if(usuario.value == "" || texto.value == ""){
        alert("Preencha os campos!");
        return;
    }

    const novoCard = document.createElement("div");

    novoCard.classList.add("card");

    novoCard.innerHTML = `
        <h2>${usuario.value}</h2>
        <p>${texto.value}</p>
    `;

    cards.appendChild(novoCard);

    usuario.value = "";
    texto.value = "";
});
let cat = {
    id: "abc123xyz",
    url: "https://happier.pet/img/hero.webp",
    width: 800,
    height: 600,
    review_status: "clean",
    tags: [
        { name: "cat" }
    ],
    breeds: [
        { id: "beng", name: "Bengal" }
    ]
};

let button = document.getElementById("catButton");
let display = document.getElementById("catDisplay");

button.addEventListener("click", function () {

    display.innerHTML = "";

    let heading = document.createElement("h2");
    heading.innerText = cat.breeds[0].name;

    let image = document.createElement("img");
    image.src = cat.url;
    image.alt = "Cat Image";
    image.width = 300;

    let status = document.createElement("p");
    status.innerText = "Review Status: " + cat.review_status;

    display.appendChild(heading);
    display.appendChild(image);
    display.appendChild(status);

});
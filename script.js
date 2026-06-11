const container = document.getElementById("grid-container");
const resizeBtn = document.getElementById("resizeBtn");

function createGrid(size) {

    container.innerHTML = "";

    const squareSize = 960 / size;

    for (let i = 0; i < size * size; i++) {

        const square = document.createElement("div");

        square.classList.add("square");

        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

        square.addEventListener("mouseover", () => {
            square.style.backgroundColor = "black";
        });

        container.appendChild(square);
    }
}

resizeBtn.addEventListener("click", () => {

    let size = prompt(
        "Enter number of squares per side (Maximum 100)"
    );

    if (size === null) return;

    size = Number(size);

    if (isNaN(size) || size < 1 || size > 100) {
        alert("Please enter a number between 1 and 100");
        return;
    }

    createGrid(size);
});

createGrid(16);
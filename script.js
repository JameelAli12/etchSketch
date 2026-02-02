const container = document.getElementById("container");

for(let i=0; i<272; i++) 
container.appendChild(document.createElement('div'))

const boxes = document.querySelectorAll("#container div")

boxes.forEach(box => box.addEventListener("mousedown", function () {
    this.style.backgroundColor = 'green'
}))
let countEl = document.getElementById("count-el");
let saveEl = document.getElementById("save-el")
let count = 0;
function increment() {
    count += 1;
    countEl.textContent = count
}

function save() {
    let savier = count +" - "
    saveEl.textContent += savier
    console.log(count)
    count = 0
    countEl.textContent = count
}


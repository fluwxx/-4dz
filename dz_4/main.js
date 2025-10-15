document.getElementById("processNumbers").addEventListener("click", () => {
    const input = document.getElementById("numbersInput").value.trim();

    if (!input) {
        alert("Введите хотя бы 5 чисел через запятую!");
        return;
    }

    let numbers = input.split(",").map(n => Number(n.trim())).filter(n => !isNaN(n));

    if (numbers.length < 5) {
        alert("Нужно ввести минимум 5 чисел!");
        return;
    }

    numbers.push(30);
    numbers.unshift(1);
    numbers.shift();
    numbers.pop();
    const hasFive = numbers.includes(5);
    const numbersString = numbers.join(", ");

    document.getElementById("numbersResult").innerText = `
Исходный массив обработан:
→ Массив: [${numbers}]
→ Содержит ли число 5: ${hasFive}
→ Массив строкой: ${numbersString}
  `;
});

const celebsList = document.getElementById("celebsList");
const addCelebBtn = document.getElementById("addCeleb");
const analyzeBtn = document.getElementById("analyzeCelebs");

function createCelebRow() {
    const div = document.createElement("div");
    div.classList.add("celeb-item");

    const nameInput = document.createElement("input");
    nameInput.placeholder = "Имя";

    const ageInput = document.createElement("input");
    ageInput.type = "number";
    ageInput.placeholder = "Возраст";

    div.appendChild(nameInput);
    div.appendChild(ageInput);

    celebsList.appendChild(div);
}

for (let i = 0; i < 3; i++) createCelebRow();

addCelebBtn.addEventListener("click", createCelebRow);

analyzeBtn.addEventListener("click", () => {
    const inputs = celebsList.querySelectorAll("div.celeb-item");
    const celebs = [];

    inputs.forEach(div => {
        const name = div.children[0].value.trim();
        const age = Number(div.children[1].value);
        if (name && !isNaN(age) && age > 0) celebs.push({ name, age });
    });

    if (celebs.length === 0) {
        alert("Введите хотя бы одного человека!");
        return;
    }

    const names = celebs.map(c => c.name);
    const olderThan24 = celebs.filter(c => c.age > 24);
    const oldest = celebs.reduce((max, c) => (c.age > max.age ? c : max), celebs[0]);
    const hasUnderage = celebs.some(c => c.age < 18);

    document.getElementById("celebsResult").innerText = `
→ Все имена: ${names.join(", ")}
→ Старше 24 лет: ${olderThan24.map(c => c.name).join(", ") || "нет"}
→ Самый старший: ${oldest.name} (${oldest.age} лет)
→ Есть ли несовершеннолетние: ${hasUnderage ? "да" : "нет"}
  `;
});

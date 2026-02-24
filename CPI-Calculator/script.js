const gradePoints = {
    "A": 10,
    "A-": 9,
    "B": 8,
    "B-": 7,
    "C": 6,
    "C-": 5,
    "D": 4
};

let courses = [];
const table = document.querySelector("#courseTable tbody");

document.getElementById("addCourse").onclick = () => {
    const credit = Number(document.getElementById("credit").value);
    const grade = document.getElementById("grade").value;

    if (!credit || !grade) return alert("Enter credit & grade");

    const points = gradePoints[grade];
    courses.push({ credit, grade, points });

    table.innerHTML += `
        <tr class="fade-in">
            <td>${credit}</td>
            <td>${grade}</td>
            <td>${points}</td>
        </tr>
    `;

    document.getElementById("credit").value = "";
    document.getElementById("grade").value = "";
};

document.getElementById("calculate").onclick = () => {

    if (courses.length === 0) return alert("Add at least one course!");

    const prevCredits = Number(document.getElementById("prevCredits").value);
    const prevCPI = Number(document.getElementById("prevCPI").value);

    if (!prevCredits || !prevCPI) return alert("Enter previous credits & CPI");

    let semCredits = 0, semPoints = 0;

    for (let c of courses) {
        semCredits += c.credit;
        semPoints += c.credit * c.points;
    }

    const SPI = semPoints / semCredits;
    const CPI = (semPoints + prevCredits * prevCPI) / (semCredits + prevCredits);

    const spiEl = document.getElementById("spi");
    const cpiEl = document.getElementById("cpi");

    spiEl.style.opacity = 0;
    cpiEl.style.opacity = 0;

    setTimeout(() => {
        spiEl.innerText = "SPI: " + SPI.toFixed(2);
        cpiEl.innerText = "CPI: " + CPI.toFixed(2);

        spiEl.style.opacity = 1;
        spiEl.style.transform = "translateY(0)";
        cpiEl.style.opacity = 1;
        cpiEl.style.transform = "translateY(0)";
    }, 200);
};

/* THEME TOGGLE */

document.getElementById("toggleTheme").onchange = function() {
    if (this.checked) {
        document.body.classList.replace("dark", "light");
    } else {
        document.body.classList.replace("light", "dark");
    }
};
    
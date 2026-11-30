function getGrade(total) {
    if (total >= 80) return "A";
    if (total >= 70) return "B";
    if (total >= 60) return "C";
    if (total >= 50) return "D";
    return "F";
}

function displayStudents() {
    let table = document.getElementById("studentTable");
    table.innerHTML = "";

    for (let i = 0; i < students.length; i++) {
        let student = students[i];
        let total = student.midterm + student.final;

        table.innerHTML += `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>

                <td class="editable"
                    onclick="editScore(this, ${i}, 'midterm')">
                    ${student.midterm}
                </td>

                <td class="editable"
                    onclick="editScore(this, ${i}, 'final')">
                    ${student.final}
                </td>

                <td>${total}</td>
                <td>${getGrade(total)}</td>
            </tr>
        `;
    }
}

function editScore(cell, index, field) {
    if (cell.querySelector("input")) {
        return;
    }

    let oldScore = students[index][field];

    let input = document.createElement("input");

    input.type = "number";
    input.min = 0;
    input.max = 50;
    input.value = oldScore;

    cell.innerHTML = "";
    cell.appendChild(input);

    input.focus();
    input.select();

    input.addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            let newScore = Number(input.value);

            if (input.value === "" ||
                !Number.isFinite(newScore) ||
                newScore < 0 || newScore > 50) {

                alert("Score must be between 0 and 50.");
                return;
            }

            students[index][field] = newScore;

            displayStudents();
        }

        if (event.key === "Escape") {
            cell.textContent = oldScore;
        }
    });
}

displayStudents();
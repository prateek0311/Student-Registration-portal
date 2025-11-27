let editIndex = null;

function addStudent() {
    let name = document.getElementById("fullname").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("mobile").value;
    let gender = document.getElementById("gender").value;
    let id = document.getElementById("idnumber").value;

    if (name === "" || email === "" || phone === "" || gender === "" || id === "") {
        alert("Please fill all fields!");
        return;
    }

    let table = document.getElementById("tbody");

    if (editIndex !== null) {
        table.rows[editIndex].cells[0].innerHTML = name;
        table.rows[editIndex].cells[1].innerHTML = id;
        table.rows[editIndex].cells[2].innerHTML = email;
        table.rows[editIndex].cells[3].innerHTML = phone;
        table.rows[editIndex].cells[4].innerHTML = gender;
        table.rows[editIndex].cells[5].innerHTML = actionButtons(editIndex);

        editIndex = null;
    } else {
        let newRow = table.insertRow();
        let index = table.rows.length - 1;

        newRow.insertCell(0).innerHTML = name;
        newRow.insertCell(1).innerHTML = id;
        newRow.insertCell(2).innerHTML = email;
        newRow.insertCell(3).innerHTML = phone;
        newRow.insertCell(4).innerHTML = gender;
        newRow.insertCell(5).innerHTML = actionButtons(index);
    }

    document.getElementById("studentForm").reset();
}

function editStudent(index) {
    let table = document.getElementById("tbody");
    editIndex = index;

    document.getElementById("fullname").value = table.rows[index].cells[0].innerHTML;
    document.getElementById("idnumber").value = table.rows[index].cells[1].innerHTML;
    document.getElementById("email").value = table.rows[index].cells[2].innerHTML;
    document.getElementById("mobile").value = table.rows[index].cells[3].innerHTML;
    document.getElementById("gender").value = table.rows[index].cells[4].innerHTML;
}

function deleteStudent(index) {
    document.getElementById("tbody").deleteRow(index);
}

function actionButtons(index) {
    return `
        <button onclick="editStudent(${index})">Edit</button>
        <button onclick="deleteStudent(${index})">Delete</button>
    `;
}

function searchTable() {
    let input = document.getElementById("search").value.toLowerCase();
    let rows = document.getElementById("tbody").getElementsByTagName("tr");

    for (let i = 0; i < rows.length; i++) {
        let data = rows[i].textContent.toLowerCase();
        rows[i].style.display = data.includes(input) ? "" : "none";
    }
}
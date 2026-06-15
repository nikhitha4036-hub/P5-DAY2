let employees = [];

function login() {

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;
    let message = document.getElementById("loginMessage");

    try {

        let emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            throw new Error("Invalid Email");
        }

        if (password.length < 6) {
            throw new Error("Password must contain minimum 6 characters");
        }

        message.innerHTML = "Login Successful";
        message.style.color = "green";

        document.getElementById("employeeSection").style.display = "block";

    }

    catch (error) {

        message.innerHTML = error.message;
        message.style.color = "red";

    }
}

function addEmployee() {

    let name = document.getElementById("empName").value;
    let role = document.getElementById("empRole").value;
    let salary = document.getElementById("empSalary").value;
    let email = document.getElementById("empEmail").value;

    if (
        name === "" ||
        role === "" ||
        salary === "" ||
        email === ""
    ) {
        alert("Please fill all fields");
        return;
    }

    let employee = {
        name: name,
        role: role,
        salary: salary,
        email: email
    };

    employees.push(employee);

    displayEmployees();

    document.getElementById("empName").value = "";
    document.getElementById("empRole").value = "";
    document.getElementById("empSalary").value = "";
    document.getElementById("empEmail").value = "";
}

function displayEmployees() {

    let tableBody =
        document.getElementById("employeeTableBody");

    tableBody.innerHTML = "";

    employees.forEach(function(employee, index) {

        tableBody.innerHTML += `
        <tr>
            <td>${employee.name}</td>
            <td>${employee.role}</td>
            <td>${employee.salary}</td>
            <td>${employee.email}</td>
            <td>
                <button class="btn btn-warning btn-sm"
                onclick="editEmployee(${index})">
                Edit
                </button>

                <button class="btn btn-danger btn-sm"
                onclick="deleteEmployee(${index})">
                Delete
                </button>
            </td>
        </tr>
        `;
    });
}

function editEmployee(index) {

    let employee = employees[index];

    let newName =
        prompt("Enter Name", employee.name);

    let newRole =
        prompt("Enter Role", employee.role);

    let newSalary =
        prompt("Enter Salary", employee.salary);

    let newEmail =
        prompt("Enter Email", employee.email);

    employees[index] = {
        name: newName,
        role: newRole,
        salary: newSalary,
        email: newEmail
    };

    displayEmployees();
}

function deleteEmployee(index) {

    employees.splice(index, 1);

    displayEmployees();
}
const API = "http://localhost:3000/users";

const userForm = document.getElementById("userForm");
const userList = document.getElementById("userList");

// Load Users
async function loadUsers() {

    const res = await fetch(API);
    const users = await res.json();

    userList.innerHTML = "";

    users.forEach(user => {

        userList.innerHTML += `
        <div class="user">

            <h3>${user.name}</h3>

            <p>Age : ${user.age}</p>

            <p>Email : ${user.email}</p>

            <button class="edit"
                onclick="editUser('${user._id}','${user.name}','${user.age}','${user.email}')">
                Edit
            </button>

            <button class="delete"
                onclick="deleteUser('${user._id}')">
                Delete
            </button>

        </div>
        `;

    });

}

// Add User
userForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const user = {

        name: document.getElementById("name").value,
        age: document.getElementById("age").value,
        email: document.getElementById("email").value

    };

    await fetch(API, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(user)

    });

    userForm.reset();

    loadUsers();

});

// Delete User
async function deleteUser(id) {

    await fetch(API + "/" + id, {

        method: "DELETE"

    });

    loadUsers();

}

// Edit User
async function editUser(id, name, age, email) {

    const newName = prompt("Enter Name", name);
    const newAge = prompt("Enter Age", age);
    const newEmail = prompt("Enter Email", email);

    if (!newName || !newAge || !newEmail)
        return;

    await fetch(API + "/" + id, {

        method: "PUT",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify({

            name: newName,
            age: newAge,
            email: newEmail

        })

    });

    loadUsers();

}

// Load users when page opens
loadUsers();
const API_URL = "http://localhost:3000/users";

async function getUsers() {
  const res = await fetch(API_URL);
  return await res.json();
}

async function renderUsers() {
  const users = await getUsers();
  const list = document.getElementById("userList");
  const search = document.getElementById("search").value.toLowerCase();

  list.innerHTML = "";

  users
    .filter(u => u.name.toLowerCase().includes(search))
    .forEach(user => {
      list.innerHTML += `
        <tr>
          <td>${user.name}</td>
          <td>${user.email}</td>
          <td>
            <button class="btn btn-warning btn-sm" onclick="editUser(${user.id})">Düzenle</button>
            <button class="btn btn-danger btn-sm" onclick="deleteUser(${user.id})">Sil</button>
          </td>
        </tr>
      `;
    });
}

async function addUser() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const editId = document.getElementById("editId").value;

  if (!name || !email) {
    showToast("Tüm alanları doldurun");
    return;
  }

  if (editId) {
    await fetch(`${API_URL}/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email })
    });
    showToast("Kullanıcı güncellendi");
  } else {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email })
    });
    showToast("Kullanıcı eklendi");
  }

  clearForm();
  renderUsers();
}

async function deleteUser(id) {
  if (!confirm("Silmek istediğine emin misin?")) return;

  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  showToast("Kullanıcı silindi");
  renderUsers();
}

async function editUser(id) {
  const res = await fetch(`${API_URL}/${id}`);
  const user = await res.json();

  document.getElementById("name").value = user.name;
  document.getElementById("email").value = user.email;
  document.getElementById("editId").value = user.id;
}

function clearForm() {
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("editId").value = "";
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.innerHTML = `<div class="bg-dark text-white px-3 py-2 rounded shadow">${message}</div>`;
  setTimeout(() => { toast.innerHTML = ""; }, 2000);
}

renderUsers();
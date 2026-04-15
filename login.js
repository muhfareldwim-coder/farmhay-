function login() {
    let nama = document.getElementById("login-nama").value.trim();
    let password = document.getElementById("login-password").value;
    let error = document.getElementById("login-error");

    error.innerHTML = "";

    if (!nama || !password) {
        error.innerHTML = "❌ Nama dan password wajib diisi!";
        error.style.color = "#e74c3c";
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let found = users.find(u => u.nama === nama && u.password === password);

    if (found) {
        // Simpan data user yang login ke sessionStorage
        sessionStorage.setItem("currentUser", JSON.stringify(found));
        
        error.innerHTML = "✅ Login berhasil! Selamat datang " + found.nama;
        error.style.color = "#27ae60";
        
        // Redirect ke dashboard setelah 1.5 detik
        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1500);
    } else {
        error.innerHTML = "❌ Nama atau password salah!";
        error.style.color = "#e74c3c";
        
        // Cek apakah nama ada tapi password salah
        let userExist = users.find(u => u.nama === nama);
        if (userExist) {
            error.innerHTML = "❌ Password salah!";
        }
    }
}

function showLogin() {
    document.getElementById("register-box").classList.remove("active");
    document.getElementById("login-box").classList.add("active");
}

function goRegister() {
    window.location.href = "regist.html";
}

// Cek apakah user sudah login
function checkLogin() {
    let currentUser = sessionStorage.getItem("currentUser");
    return currentUser ? JSON.parse(currentUser) : null;
}

// Logout function
function logout() {
    sessionStorage.removeItem("currentUser");
    window.location.href = "login.html";
}

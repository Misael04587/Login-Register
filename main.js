// variables register
let nombreRegister = document.getElementById("nombre-register");
let emailRegister = document.getElementById("email-register");
let passwordRegister = document.getElementById("password-register");
let boton = document.getElementById("btn");


// variables login
let emailLogin = document.getElementById("email-login");
let passwordLogin = document.getElementById("password-login");
let boton2 = document.getElementById("btn-login");

//variable Darshboard
let botonLogout = document.getElementById("logout-btn");
let correoDarshboard = document.getElementById("correo-darshboard");


// Recuperar usuarios almacenados o inicializar un array vacío
let guardar = JSON.parse(localStorage.getItem("usuarios")) || [];


// REGISTER

if (boton) {
    boton.addEventListener("click", function() {
        let nombreregistro = nombreRegister.value;
        let emailregistro = emailRegister.value;
        let passwordregistro = passwordRegister.value;

        guardar.push({
            nombre: nombreregistro,
            email: emailregistro,
            password: passwordregistro,
            correcto: true
        });

        if(nombreregistro === "" || emailregistro === "" || passwordregistro === "") {
            alert("Por favor, complete todos los campos antes de registrarse.");
            return;
        }

        guardar.forEach(function(usuario) {
            if (usuario.correcto) {
                alert("Usuario registrado correctamente:\nNombre: " + usuario.nombre + "\nEmail: " + usuario.email);
                usuario.correcto = false; // Evitar múltiples alertas para el mismo usuario
            }
        });
       localStorage.setItem("usuarios", JSON.stringify(guardar));
    });
}







// LOGIN

if (boton2) {
    boton2.addEventListener("click", function(event) {
        event.preventDefault();
        let emaillogin = emailLogin.value;
        let passwordlogin = passwordLogin.value;
        let encontrado = false;

        if(emaillogin === "" || passwordlogin === "") {
            alert("Por favor, complete todos los campos antes de iniciar sesión.");
            return;
        }

        guardar.forEach(function(usuario) {
            if(usuario.email === emaillogin && usuario.password === passwordlogin) {
                encontrado = true;
                sessionStorage.setItem("usuarioActual", JSON.stringify(usuario));
            }
        });
        if(encontrado) {
            alert(`Inicio de sesión exitoso. ¡Bienvenido! ${emaillogin}`);
            window.location.href = "darshboard.html";
        }else {
            alert("Error: Credenciales incorrectas. Por favor, intente de nuevo.");
        }
    });
}

// Mostrar el correo del usuario en el dashboard si existe el elemento
if (correoDarshboard) {
    let usuarioActual = JSON.parse(sessionStorage.getItem("usuarioActual"));
    if (!usuarioActual || !usuarioActual.email) {
        // Si no hay sesión activa, redirigir al login
        window.location.href = "index.html";
    } else {
        correoDarshboard.textContent = usuarioActual.email;
    }
}


// DARSHBOARD

if (botonLogout) {
    botonLogout.addEventListener("click", function(event) {
        event.preventDefault();
        sessionStorage.removeItem("usuarioActual");
        alert("Has cerrado sesión correctamente.");
        window.location.href = "index.html";

        window.addEventListener("load", function() {
            let usuarioActual = JSON.parse(sessionStorage.getItem("usuarioActual"));
            if (!usuarioActual) {
                alert("No has iniciado sesión. Redirigiendo al login.");
                window.location.href = "index.html";
            }
        });
    });
}

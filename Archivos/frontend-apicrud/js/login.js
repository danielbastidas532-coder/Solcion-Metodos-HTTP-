//variables globales del formulsrio de login
const d= document;
userInput = d.querySelector("#usuarioForm");
PassInput = d.querySelector("#contraForm");
btnLogin= d.querySelector(".btnLogin");

//evento al boton del formulario
btnLogin.addEventListener("click", () => {
     //alert("Usuario: " + userInput.value);
    let dataForm= getData();
    sendData(dataForm);
});

//validacion del formulario de login
//obtener datos del formulario
let getData = () => {
    //validar formulario
    let user;
    if (userInput.value && PassInput.value ) {
        user={
            usuario: userInput.value,
            contrasena: PassInput.value
        }
        userInput.value="";
        PassInput.value="";
    }else{
        alert("el usuario y la contraseña son obligatorios");
    }
    console.log(user);
    return user;
}


//funcion para recibir los datos y realizar la peticion al servidor

let sendData = async (data) => {
    let url= "http://localhost/apiCrud/login";
    try{
        let respuesta= await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    }); 
    if (respuesta.status===401) {
        alert("Usuario y/o contraseña incorrectos");
    }else{
    let userLogin= await respuesta.json();
    console.log(userLogin);
    alert(`Bienvenido ${userLogin.nombre}`);
    //guardar datos en localStorage
    localStorage.setItem("userLogin",JSON.stringify(userLogin));
    location.href="../index.html";
    }

    }catch(error){
        console.log(error);
    }
    
};

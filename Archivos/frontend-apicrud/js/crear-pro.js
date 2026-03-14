//variables globales
const d= document;
let nameInput= d.querySelector("#productos-select");
let priceInput= d.querySelector("#precio-pro");
let stockInput= d.querySelector("#stock-pro");
let descripcionInput= d.querySelector("#text-pro");
let imagenInput= d.queryselector("#imagen-pro")
let btnCreate= d.querySelector(".btn-create");
let productUpdate;

//agregar un evento al boton del formulario

btnCreate.addEvenListener("click",()=>{
    let dataProduct=getdataProduct();
    sendDataProduct(dataProduct);
});

//evento al navegador para comprobar si se recargo la pagina
d.addEventListener("DOMContenLoaded", ()=>{
    productUpdate= JSON.parse(localStorage.getItem("productEdit"));
    if(productUpdate!=null){
       updateDataProduct();
    }
});

//funcion para validar formulario y obtener los datos

let getDataProduct = () => {
    //validar formulario
    let product;
    if (nameInput.value && priceInput.value && stockInput.value && descripcionInput.value && imagenInput.src) {
        product={
            id: productUpdate.id,
            nombre: nameInput.value,
             descripcion: descripcionInput.value,
            precio: priceInput.value,
            stock: stockInput.value,
            descripcion: descripcionInput.value,
            imagen: imagenInput.src
        }
        
        priceInput.value="";
        stockInput.value="";
        descripcionInput.value="";
        imagenInput.src="https://m.media-amazon.com/images/I/61XV8PihCwL._SY250_.jpg";
    }else{
        alert("todos los campos son obligatorios");
    }
    console.log(pro);
    return product;
}



let sendDataProduct = async (data) => {
    let url= "http://localhost/apiCrud/productos";
    try{
        let respuesta= await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    }); 
    if (respuesta.status===406) {
        alert("Los datos enviados no son admitidos");
    }else{
    let Mensaje= await respuesta.json();
    location.href="../listado-pro.html";
  
    }

    }catch(error){
        console.log(error);
    }
    
};




//funcion para editar el producto
let updateDataProduct= ()=>{
    //agregar datos a editar en los campos del formulario
    nameInput.value= productUpdate.nombre;
    priceInput.value= productUpdate.precio;
    stockInput.value= productUpdate.stock;
    descripcionInput.value= productUpdate.descripcion;
    imagen.src= productUpdate.imagen;
    let product;
    //alternar el boton de crear y editar
    let btnEdit= d.querySelector(".btn-update");
    btnCreate = classList.toggle("d-none");
    btnEdit = classList.toggle("d-none");
    //agregar evento al boton editar
    btnEdit.addEvenlistener("click",()=>{
         product = {
            nombre: nameInput.value,
            descripcion: descripcionInput.value,
            precio: priceInput.value,
            stock: stockInput.value,
            imagen: imagen.src
         }
         //borrar info de localStorage
         localStorage.removeItem("productEdit");
         //pasar los datos del producto a la funcion
        sendUpdateProduct(product);
    })
}

//funcion para realizar la peticion al servidor
let sendUpdateProduct= async (pro)=>{
    let url= "http://localhost/apiCrud/productos";
    try{
        let respuesta= await fetch(url, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(pro)
    }); 
    if (respuesta.status===406) {
        alert("Los datos enviados no son admitidos");
    }else{
    let Mensaje= await respuesta.json();
    location.href="../listado-pro.html";
  
    }

    }catch(error){
        console.log(error);
    }
    
}
import {cargarListaCompras} from "./functions.js"

let mostrarListaCompras = () => {
    cargarListaCompras("https://raw.githubusercontent.com/DATA-DAWM/Datos/refs/heads/main/compras/listas_compras.json").then(result => {


        if(result.success){
            let lista = document.getElementById("lista-compras"); 
            

        }
    })
}
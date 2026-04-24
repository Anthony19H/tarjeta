function crearTarjetas(){
    let contenido ="";
    let divTarjetas = document.getElementById("divTarjetas");
    for (let i =1 ; i<=5 ; i++){
        contenido = contenido + "<div class='item'>" + i + "</div>"
        divTarjetas.innerHTML = contenido;
    }
}

function pintarTarjetas(){
    
    let pintarDesde = parseInt(document.getElementById("txtDesde").value);
    let pintarHasta = parseInt(document.getElementById("txtHasta").value);
    let salto = parseInt(document.getElementById("txtSalto").value);
    let contenido = "";
    for( pintarDesde ; pintarDesde<=pintarHasta; pintarDesde+=salto){
        contenido = contenido + "<div class='item'>" + pintarDesde+ "</div>"
        
    }
    divTarjetas.innerHTML = contenido;
}
let idEditar = null

function editar(id,producto,cantidad,precio){

document.getElementById("producto").value = producto
document.getElementById("cantidad").value = cantidad
document.getElementById("precio").value = precio

idEditar = id

}

async function actualizar(){

let producto = document.getElementById("producto").value
let cantidad = parseFloat(document.getElementById("cantidad").value)
let precio = parseFloat(document.getElementById("precio").value)

if(cantidad < 0 || precio < 0){

alert("No se permiten cantidades ni precios negativos")
return

}

const { error } = await supabaseClient
.from("inventario")
.update({
producto:producto,
cantidad:cantidad,
precio:precio
})
.eq("id",idEditar)

if(!error){

alert("Producto actualizado")

limpiarInputs()
cargar()

}

}

function limpiarInputs(){

document.getElementById("producto").value=""
document.getElementById("cantidad").value=""
document.getElementById("precio").value=""

}

async function cargar(){

const { data } = await supabaseClient
.from("inventario")
.select("*")

let tabla = document.getElementById("tabla")

tabla.innerHTML=""

data.forEach(p=>{

tabla.innerHTML += `
<tr>
<td>${p.id}</td>
<td>${p.producto}</td>
<td>${p.cantidad}</td>
<td>${p.precio}</td>

<td>
<button onclick="editar(${p.id},'${p.producto}',${p.cantidad},${p.precio})">Editar</button>
<button onclick="eliminar(${p.id})">Eliminar</button>
</td>

</tr>
`

})

}

cargar()

async function agregar(){

let producto = document.getElementById("producto").value
let cantidad = parseFloat(document.getElementById("cantidad").value)
let precio = parseFloat(document.getElementById("precio").value)

if(cantidad < 0 || precio < 0){

alert("No se permiten cantidades ni precios negativos")
return

}

await supabaseClient
.from("inventario")
.insert([{
producto:producto,
cantidad:cantidad,
precio:precio
}])

alert("Producto agregado exitosamente")

limpiarInputs()

cargar()

}

async function eliminar(id){

await supabaseClient
.from("inventario")
.delete()
.eq("id",id)

cargar()

}
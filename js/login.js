async function login(){

let usuario = document.getElementById("usuario").value
let password = document.getElementById("password").value

const { data, error } = await supabaseClient
.from("usuarios")
.select("*")
.eq("usuario",usuario)
.eq("password",password)

console.log(data)
console.log(error)

if(data && data.length > 0){

localStorage.setItem("login","true")
window.location="menu.html"

}else{

alert("Usuario o contraseña incorrecta")

}

}

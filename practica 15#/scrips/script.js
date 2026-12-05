const inputActividad = document.getElementById("actividad");
const btnAgregar = document.getElementById("btnAgregar");
const lista = document.getElementById("lista");
const mensaje = document.getElementById("mensaje");

btnAgregar.addEventListener("click", function () {
  const texto = inputActividad.value.trim();

  if (texto === "") {
    mensaje.textContent = "Por favor, escribe una actividad antes de agregar.";
    return;
  }

  mensaje.textContent = "";

  const nuevoElemento = document.createElement("li");
  nuevoElemento.textContent = texto;
  nuevoElemento.classList.add("item-pendiente");

  lista.append(nuevoElemento);
  inputActividad.value = "";
});
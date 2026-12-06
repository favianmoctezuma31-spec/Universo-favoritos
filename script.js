function mostrarInfo(nombre, descripcion) {
  const modal = document.getElementById('modal-info');
  document.getElementById('modal-titulo').textContent = nombre;
  document.getElementById('modal-texto').textContent = descripcion;
  modal.style.display = 'flex';
}

function cerrarInfo() {
  document.getElementById('modal-info').style.display = 'none';
}

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') {
    cerrarInfo();
  }
});
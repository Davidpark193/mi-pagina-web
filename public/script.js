const meses = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];

const listaTareas = [
  "Instalación de plywood (paredes, pisos, techos)",
  "Corte y ajuste de madera",
  "Marcando y trazando lo que se va a hacer",
  "Instalación de siding",
  "Framing de paredes",
  "Framing de techos (ceiling)",
  "Instalación de vigas y soportes",
  "Nivelación y alineación",
  "Instalación de ventanas",
  "Instalación de puertas",
  "Instalación de trims (molduras)",
  "Instalación de marcos de puertas/ventanas",
  "Armando closets",
  "Armando estructuras internas",
  "Instalación de drywall",
  "Preparación de superficies",
  "Ajustes y modificaciones",
  "Reparando / arreglando (según trabajo)",
  "Colocando insulation",
  "Colocando spray foam en ventanas, puertas u openings",
  "Aplicación de adhesivos y fijaciones",
  "Instalación de herrajes (bisagras, tornillos, etc.)",
  "Descarga de materiales",
  "Transporte de herramientas/materiales",
  "Organización de materiales",
  "Limpieza del área de trabajo",
  "Retiro de escombros",
  "Corrección de detalles",
  "Instalación de cajones",
  "Instalación de tracks de cajones",
  "Framing de deck",
  "Framing de basement"
];

// Variables globales
let dropdownAbierto = null;
let semanaBase = new Date();
let semanasGuardadas = JSON.parse(localStorage.getItem("semanasGuardadas")) || [];
let cargandoLocal = false;
<<<<<<< HEAD
let editandoId = null; // id de la semana guardada que se está editando

const casasBase = [
  "HOUSE 34 Seaview Montauk",
  "HOUSE 34 Seaside Montauk",
  "HOUSE 73 Seaview Montauk",
  "HOUSE 69 Kettle Hole Rd Montauk",
  "HOUSE 19 Roberson Blv Sag Harbor",
  "HOUSE 35 Old Mtk Hwy Amagansett",
  "HOUSE 200 Bluff Rd Amagansett",
  "HOUSE 35 Mc Elnea St East Hampton",
  "HOUSE 16 Sanger Pl Montauk",
  "HOUSE 124 Old West Lake Montauk",
  "HOUSE 142 Bull Path East Hampton",
  "HOUSE 41 Montauk Ave Sag Harbor",
  "HOUSE 23 Roberson Blv Sag Harbor",
  "HOUSE 34 High St",
  "HOUSE 34 Montauk",
  "HOUSE 69 Montauk",
  "Other Location"
];

function leerLista(clave) {
  try {
    const v = JSON.parse(localStorage.getItem(clave));
    return Array.isArray(v) ? v : [];
  } catch (e) {
    return [];
  }
}

let casasGuardadas = leerLista("casasGuardadas");
let historialTareas = leerLista("historialTareas");

function todasLasCasas() {
  return [...casasBase.filter(c => c !== "Other Location"), ...casasGuardadas, "Other Location"];
}

function escapar(texto) {
  return String(texto ?? "").replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// ==================== CASAS / LOCALIDADES ====================
function llenarSelect(select, valor = "") {
  select.innerHTML = "";
  select.add(new Option("— Seleccionar casa —", ""));
  todasLasCasas().forEach(casa => select.add(new Option(casa, casa)));
  if (valor && !todasLasCasas().includes(valor)) select.add(new Option(valor, valor));
  select.value = valor;
}

function guardarLocalidad(btn) {
  const celda = btn.closest("td");
  const editable = celda.querySelector(".editable");
  let nombre = editable.innerText.trim();
  if (!nombre) nombre = (prompt("Nombre o dirección de la nueva casa:") || "").trim();
  nombre = nombre.replace(/\s+/g, " ");
  if (!nombre) return;

  const existente = todasLasCasas().find(c => c.toLowerCase() === nombre.toLowerCase());
  if (existente) {
    nombre = existente;
  } else {
    casasGuardadas.push(nombre);
    localStorage.setItem("casasGuardadas", JSON.stringify(casasGuardadas));
  }

  document.querySelectorAll("#body select").forEach(s => llenarSelect(s, s.value));
  celda.querySelector("select").value = nombre;
  editable.innerText = "";
  guardarLocal();
  alert(existente ? "Esa casa ya estaba en la lista" : "✅ Casa guardada en la lista");
}


=======
>>>>>>> e331080cc7176f8c20bd34e3347590e1985b1a8e

// ==================== AUTOGUARDADO LOCAL ====================

function guardarLocal() {
<<<<<<< HEAD
  if (cargandoLocal || editandoId !== null) return;

  const data = {
    version: 2,
=======
  if (cargandoLocal) return;

  const data = {
>>>>>>> e331080cc7176f8c20bd34e3347590e1985b1a8e
    semanaBase: semanaBase.toISOString(),
    month: document.getElementById("month")?.value || "",
    total: document.getElementById("total")?.getAttribute("data-total") || document.getElementById("total")?.innerText || "0.0",
    rows: []
  };

  document.querySelectorAll("#body tr").forEach(tr => {
    const placeSelect = tr.querySelector("select");
    const placeEditable = tr.cells[1]?.querySelector(".editable");
    const taskInput = tr.querySelector(".task-search-input");
    const horasCell = tr.querySelector(".horas");

    data.rows.push({
      date: tr.cells[0]?.innerText.trim() || "",
      placeSelect: placeSelect?.value || "",
      placeText: placeEditable?.innerText.trim() || "",
      task: taskInput?.value.trim() || "",
      time: tr.cells[3]?.innerText.trim() || "",
      hours: horasCell?.innerText.trim() || "0.0",
      manual: horasCell?.dataset.manual === "true"
    });
  });

  localStorage.setItem("semana_actual_payroll", JSON.stringify(data));
}

function cargarLocal() {
  const saved = localStorage.getItem("semana_actual_payroll");
  if (!saved) return;

  try {
    cargandoLocal = true;
    const data = JSON.parse(saved);

    if (data.semanaBase) {
      semanaBase = new Date(data.semanaBase);
    }

    const filas = document.querySelectorAll("#body tr");

    data.rows?.forEach((row, index) => {
      const tr = filas[index];
      if (!tr) return;

      if (tr.cells[0]) tr.cells[0].innerText = row.date || "";

      const select = tr.querySelector("select");
<<<<<<< HEAD
      // Los borradores antiguos traían la primera casa puesta por defecto: se limpia
      const porDefecto = !data.version && row.placeSelect === casasBase[0] && !row.task && !row.time;
      if (select && !porDefecto) llenarSelect(select, row.placeSelect || "");
=======
      if (select && row.placeSelect) select.value = row.placeSelect;
>>>>>>> e331080cc7176f8c20bd34e3347590e1985b1a8e

      const placeEditable = tr.cells[1]?.querySelector(".editable");
      if (placeEditable) placeEditable.innerText = row.placeText || "";

      const taskInput = tr.querySelector(".task-search-input");
      if (taskInput) taskInput.value = row.task || "";

      if (tr.cells[3]) tr.cells[3].innerText = row.time || "";

      const horasCell = tr.querySelector(".horas");
      if (horasCell) {
        horasCell.innerText = row.hours || "0.0";
        if (row.manual) horasCell.dataset.manual = "true";
        else delete horasCell.dataset.manual;
      }
    });

    if (data.month) {
      const monthEl = document.getElementById("month");
      if (monthEl) monthEl.value = data.month;
    }

    const totalEl = document.getElementById("total");
    if (totalEl) {
      const total = data.total || "0.0";
      totalEl.setAttribute("data-total", total);
      totalEl.innerText = parseFloat(total).toFixed(1);
    }

    calcularHoras(false);
  } catch (error) {
    console.error("Error cargando guardado local:", error);
  } finally {
    cargandoLocal = false;
  }
}

function limpiarGuardadoLocal() {
  localStorage.removeItem("semana_actual_payroll");
}

function activarAutoGuardado() {
  document.addEventListener("input", () => {
    guardarLocal();
  });

  document.addEventListener("change", () => {
    guardarLocal();
  });
}

// ==================== FUNCIONES ORIGINALES ====================

function fechaUSA(fecha) {
  return fecha.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
}

function actualizarMes(lunes) {
  let domingo = new Date(lunes);
  domingo.setDate(lunes.getDate() + 6);
  let mesInicio = meses[lunes.getMonth()];
  let mesFin = meses[domingo.getMonth()];
  let resultado = (mesInicio === mesFin) ? mesInicio : mesInicio + " - " + mesFin;
  document.getElementById("month").value = resultado;
}

<<<<<<< HEAD
// ==================== GENERAR SEMANA ====================
function crearFila(fecha) {
  const row = document.createElement('tr');
  row.innerHTML = `
    <td class="date-cell" data-label="Date" contenteditable="true">${escapar(fecha)}</td>
    <td data-label="Place / Location">
      <div class="place-box">
        <select></select>
        <button class="loc-btn" onclick="obtenerDireccion(this)" title="Usar mi ubicación">📍</button>
      </div>
      <div contenteditable="true" class="editable lugar" data-placeholder="O escribe otra dirección..."></div>
      <button class="btn-localidad" onclick="guardarLocalidad(this)">➕ Guardar localidad</button>
    </td>
    <td data-label="Notes / Task">
      <div class="task-search-container">
        <input type="text" class="task-search-input" placeholder="Buscar o escribir tarea..." autocomplete="off"
               onfocus="mostrarOpciones(this)" oninput="filtrarOpciones(this); limpiarHorasAlEscribir(this)"
               onchange="recordarTarea(this.value)">
        <div class="task-options" style="display:none;"></div>
      </div>
      <div class="recomendados"></div>
    </td>
    <td data-label="Time" contenteditable="true" class="editable hora-texto" data-placeholder="7:00am - 3:30pm" oninput="cambiarHora(this)"></td>
    <td data-label="Hours" contenteditable="true" class="horas" inputmode="decimal" oninput="marcarManual(this)">0.0</td>
  `;
  const select = row.querySelector("select");
  llenarSelect(select);
  select.addEventListener("change", () => {
    if (select.value) row.querySelector(".lugar").innerText = "";
  });
  document.getElementById("body").appendChild(row);
  return row;
}

function generarSemana() {
  document.getElementById("body").innerHTML = "";
=======
// ==================== FUNCIÓN ACTUALIZADA CON TODAS LAS CASAS ====================
function generarSemana() {
  const body = document.getElementById("body");
  body.innerHTML = "";
>>>>>>> e331080cc7176f8c20bd34e3347590e1985b1a8e

  // === FORZAR INICIO DE SEMANA EN LUNES ===
  let lunes = new Date(semanaBase);
  lunes.setHours(0, 0, 0, 0);
<<<<<<< HEAD
  const dia = lunes.getDay();
  lunes.setDate(lunes.getDate() - dia + (dia === 0 ? -6 : 1));
=======

  const dia = lunes.getDay();
  const diff = lunes.getDate() - dia + (dia === 0 ? -6 : 1);
  lunes.setDate(diff);
>>>>>>> e331080cc7176f8c20bd34e3347590e1985b1a8e

  actualizarMes(lunes);

  for (let i = 0; i < 7; i++) {
    let d = new Date(lunes);
    d.setDate(lunes.getDate() + i);
<<<<<<< HEAD
    crearFila(fechaUSA(d));
  }

  const total = document.getElementById("total");
  total.setAttribute("data-total", "0.0");
  total.innerText = "0.0";
  actualizarRecomendados();
=======

    const row = document.createElement('tr');
    row.innerHTML = `
      <td class="date-cell" contenteditable="true">${fechaUSA(d)}</td>
      <td>
        <div class="place-box">
          <select>
            <option>HOUSE 34 Seaview Montauk</option>
            <option>HOUSE 34 Seaside Montauk</option>
            <option>HOUSE 73 Seaview Montauk</option>
            <option>HOUSE 69 Kettle Hole Rd Montauk</option>
            <option>HOUSE 19 Roberson Blv Sag Harbor</option>
            <option>HOUSE 35 Old Mtk Hwy Amagansett</option>
            <option>HOUSE 200 Bluff Rd Amagansett</option>
            <option>HOUSE 35 Mc Elnea St East Hampton</option>
            <option>HOUSE 16 Sanger Pl Montauk</option>
            <option>HOUSE 124 Old West Lake Montauk</option>
            <option>HOUSE 142 Bull Path East Hampton</option>
            <option>HOUSE 41 Montauk Ave Sag Harbor</option>
            <option>HOUSE 23 Roberson Blv Sag Harbor</option>
            <option>HOUSE 34 High St</option>
            <option>HOUSE 34 Montauk</option>
            <option>HOUSE 69 Montauk</option>
            <option>Other Location</option>
          </select>
          <button class="loc-btn" onclick="obtenerDireccion(this)" title="Get current location">📍</button>
        </div>
        <div contenteditable="true" class="editable"></div>
      </td>
      <td>
        <div class="task-search-container">
          <input type="text" class="task-search-input" placeholder="Buscar o escribir tarea..." 
                 onfocus="mostrarOpciones(this)" oninput="filtrarOpciones(this); limpiarHorasAlEscribir(this)">
          <div class="task-options" style="display:none;"></div>
        </div>
      </td>
      <td contenteditable="true" class="editable" oninput="calcularHoras()"></td>
      <td contenteditable="true" class="horas" oninput="marcarManual(this)">0.0</td>
    `;
    body.appendChild(row);

    const input = row.querySelector('.task-search-input');
    input.addEventListener('blur', () => {
      setTimeout(() => {
        if (document.activeElement.closest('.task-search-container') === null) {
          cerrarTodosLosDropdowns();
        }
      }, 150);
    });
  }
>>>>>>> e331080cc7176f8c20bd34e3347590e1985b1a8e
}

// Botón para resetear a la semana actual
function resetearSemanaActual() {
  if (!confirm("¿Reiniciar la semana actual? Se borrará el avance guardado localmente.")) return;
  semanaBase = new Date();
  limpiarGuardadoLocal();
  generarSemana();
  alert("✅ Semana reiniciada a la actual");
}

function obtenerDireccion(btn) {
  if (!navigator.geolocation) {
    alert("Geolocation not supported");
    return;
  }
  btn.innerHTML = "⏳";
  navigator.geolocation.getCurrentPosition(async (pos) => {
    try {
      const { latitude: lat, longitude: lon } = pos.coords;
      const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=18`);
      const data = await res.json();
      const addr = data.address || {};
      const direccionBonita = [
        addr.road || addr.residential || "",
        addr.city || addr.town || addr.village || "",
        addr.country || ""
      ].filter(Boolean).join(", ");
      btn.parentElement.parentElement.querySelector(".editable").innerText = direccionBonita || "Location captured";
      guardarLocal();
    } catch (e) {
      btn.parentElement.parentElement.querySelector(".editable").innerText = "Could not get address";
      guardarLocal();
    }
    btn.innerHTML = "📍";
  }, () => {
    alert("Location access denied");
    btn.innerHTML = "📍";
  });
}

// ==================== BUSCADOR DE TAREAS ====================

function cerrarTodosLosDropdowns() {
  document.querySelectorAll('.task-options').forEach(opt => {
    opt.style.display = 'none';
  });
  dropdownAbierto = null;
}

<<<<<<< HEAD
// Tareas usadas antes (las más recientes primero)
function recordarTarea(texto) {
  const t = (texto || "").trim();
  if (!t) return;
  historialTareas = [t, ...historialTareas.filter(x => x.toLowerCase() !== t.toLowerCase())].slice(0, 30);
  localStorage.setItem("historialTareas", JSON.stringify(historialTareas));
  actualizarRecomendados();
}

function tareasRecomendadas(input) {
  const actual = input.value.trim().toLowerCase();
  const arriba = [];
  for (const otro of document.querySelectorAll("#body .task-search-input")) {
    if (otro === input) break;
    if (otro.value.trim()) arriba.unshift(otro.value.trim());
  }
  const vistas = new Set([actual]);
  return [...arriba, ...historialTareas].filter(t => {
    const k = t.toLowerCase();
    if (vistas.has(k)) return false;
    vistas.add(k);
    return true;
  }).slice(0, 3);
}

function actualizarRecomendados() {
  document.querySelectorAll("#body tr").forEach(tr => {
    const input = tr.querySelector(".task-search-input");
    const caja = tr.querySelector(".recomendados");
    caja.innerHTML = "";
    const lista = tareasRecomendadas(input);
    if (!lista.length) return;
    caja.innerHTML = '<span class="rec-titulo">⭐ Recomendado:</span>';
    lista.forEach(tarea => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.textContent = tarea;
      b.onclick = () => seleccionarTarea(input, tarea, false);
      caja.appendChild(b);
    });
  });
}

function crearOpcion(input, texto, etiqueta, clase = "") {
  const div = document.createElement('div');
  div.className = ('task-option ' + clase).trim();
  div.textContent = etiqueta;
  div.onmousedown = e => e.preventDefault();
  div.onclick = () => seleccionarTarea(input, texto);
  return div;
}

function pintarOpciones(input, filtro) {
  const optionsDiv = input.parentElement.querySelector('.task-options');
  optionsDiv.innerHTML = '';
  const coincide = t => t.toLowerCase().includes(filtro.toLowerCase());
  const recientes = historialTareas.filter(coincide).slice(0, 5);
  recientes.forEach(t => optionsDiv.appendChild(crearOpcion(input, t, "⭐ " + t, "recomendada")));
  const resto = listaTareas.filter(t => coincide(t) && !recientes.includes(t));
  resto.forEach(t => optionsDiv.appendChild(crearOpcion(input, t, t)));
  if (!recientes.length && !resto.length && filtro) {
    optionsDiv.appendChild(crearOpcion(input, filtro, `Usar: "${filtro}"`, "custom"));
  }
  optionsDiv.style.display = 'block';
  dropdownAbierto = optionsDiv;
}

function mostrarOpciones(input) {
  cerrarTodosLosDropdowns();
  pintarOpciones(input, "");
}

function filtrarOpciones(input) {
  pintarOpciones(input, input.value.trim());
}

function seleccionarTarea(input, texto, enfocarHora = true) {
  input.value = texto;
  cerrarTodosLosDropdowns();
  recordarTarea(texto);
  guardarLocal();
  if (enfocarHora) {
    const timeCell = input.closest('tr').cells[3];
    setTimeout(() => timeCell.focus(), 50);
  }
}

document.addEventListener("click", e => {
  if (!e.target.closest(".task-search-container")) cerrarTodosLosDropdowns();
});

document.addEventListener("focusin", e => {
  if (!e.target.closest(".task-search-container")) cerrarTodosLosDropdowns();
});

function limpiarHorasAlEscribir(input) {
  guardarLocal();
}

function cambiarHora(td) {
  delete td.closest('tr').querySelector('.horas').dataset.manual;
  calcularHoras();
}

=======
function mostrarOpciones(input) {
  const container = input.parentElement;
  const optionsDiv = container.querySelector('.task-options');

  cerrarTodosLosDropdowns();
  dropdownAbierto = optionsDiv;

  optionsDiv.innerHTML = '';
  optionsDiv.style.display = 'block';

  listaTareas.forEach(tarea => {
    const div = document.createElement('div');
    div.className = 'task-option';
    div.textContent = tarea;
    div.onclick = () => seleccionarTarea(input, tarea);
    optionsDiv.appendChild(div);
  });
}

function filtrarOpciones(input) {
  const container = input.parentElement;
  const optionsDiv = container.querySelector('.task-options');
  const filtro = input.value.toLowerCase().trim();

  optionsDiv.innerHTML = '';

  const filtradas = listaTareas.filter(tarea => tarea.toLowerCase().includes(filtro));

  if (filtradas.length > 0) {
    filtradas.forEach(tarea => {
      const div = document.createElement('div');
      div.className = 'task-option';
      div.textContent = tarea;
      div.onclick = () => seleccionarTarea(input, tarea);
      optionsDiv.appendChild(div);
    });
  } else if (filtro !== '') {
    const customDiv = document.createElement('div');
    customDiv.className = 'task-option custom';
    customDiv.textContent = `Usar: "${filtro}"`;
    customDiv.onclick = () => seleccionarTarea(input, filtro);
    optionsDiv.appendChild(customDiv);
  }

  optionsDiv.style.display = 'block';
}

function seleccionarTarea(input, texto) {
  input.value = texto;
  const optionsDiv = input.parentElement.querySelector('.task-options');
  optionsDiv.style.display = 'none';
  dropdownAbierto = null;

  const row = input.closest('tr');
  const horasCell = row.querySelector(".horas");
  if (horasCell && horasCell.dataset.manual !== "true") {
    horasCell.innerText = "0.0";
    delete horasCell.dataset.manual;
  }

  guardarLocal();

  const timeCell = row.cells[3];
  setTimeout(() => timeCell.focus(), 50);
}

function limpiarHorasAlEscribir(input) {
  const row = input.closest('tr');
  const horasCell = row.querySelector(".horas");
  if (horasCell && horasCell.dataset.manual !== "true") {
    horasCell.innerText = "0.0";
  }
  guardarLocal();
}

>>>>>>> e331080cc7176f8c20bd34e3347590e1985b1a8e
function marcarManual(td) {
  td.dataset.manual = "true";
  guardarLocal();
}

// ==================== CALCULAR HORAS ====================

function calcularHoras(guardar = true) {
  let total = 0;
  document.querySelectorAll("#body tr").forEach(fila => {
    const horasCell = fila.querySelector(".horas");

    if (horasCell.dataset.manual === "true") {
      total += parseFloat(horasCell.innerText) || 0;
      return;
    }

    const texto = fila.cells[3].innerText.toLowerCase().trim();
    let suma = 0;
    const bloques = texto.split(",");

    bloques.forEach(b => {
      if (b.includes("-")) {
        let [inicio, fin] = b.split("-").map(x => x.trim());
        let h1 = convertir(inicio);
        let h2 = convertir(fin);

        if (h1 !== null && h2 !== null) {
          let minutosTotales = h2 - h1;
          let horas = minutosTotales / 60;
          if (horas < 0) horas += 24;

          const inicioEs30 = inicio.includes(":30");
          const finEs30 = fin.includes(":30");

          if (inicioEs30 && finEs30) horas -= 1;
          else if (inicioEs30 || finEs30) horas -= 0.5;

          suma += horas;
        }
      }
    });

    horasCell.innerText = suma.toFixed(1);
    total += suma;
  });

  const totalEl = document.getElementById("total");
  totalEl.setAttribute("data-total", total.toFixed(1));
  totalEl.innerText = total.toFixed(1);

  if (guardar) guardarLocal();
}

function convertir(hora) {
  const m = hora.match(/(\d+):?(\d+)?\s*(am|pm)?/i);
  if (!m) return null;
  let h = parseInt(m[1]);
  let min = parseInt(m[2] || 0);
  const periodo = (m[3] || "").toLowerCase();
  if (periodo === "pm" && h !== 12) h += 12;
  if (periodo === "am" && h === 12) h = 0;
  return h * 60 + min;
}

// ==================== GUARDAR SEMANA ====================
<<<<<<< HEAD
function lugarDeFila(tr) {
  return tr.querySelector(".lugar").innerText.trim() || tr.querySelector("select").value;
}

async function enviarSemana(url, metodo, cuerpo) {
  const response = await fetch(url, {
    method: metodo,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(cuerpo)
  });
  let data = {};
  try { data = await response.json(); } catch (e) {}
  return { status: response.status, ok: response.ok && data.success !== false, data };
}

async function guardarSemana() {
  const editando = editandoId !== null;
  if (!confirm(editando ? "¿Guardar los cambios de esta semana?" : "¿Guardar esta semana y pasar a la siguiente?")) return;

  calcularHoras();
  const month = document.getElementById("month").value;
  const rows = [...document.querySelectorAll("#body tr")].map(tr => ({
    date: tr.cells[0].innerText.trim(),
    place: lugarDeFila(tr),
    task: tr.querySelector('.task-search-input').value.trim(),
    time: tr.cells[3].innerText.trim(),
    hours: parseFloat(tr.querySelector(".horas").innerText) || 0
  }));
  const total_hours = parseFloat(document.getElementById("total").getAttribute("data-total")) || 0;
  const semana = { month, rows, total_hours };
  const boton = document.getElementById("btn-guardar");
  boton.disabled = true;

  try {
    let res;
    let aviso = "";
    if (editando) {
      res = await enviarSemana(`/api/semanas/${editandoId}`, 'PUT', semana);
      // Si el servidor no tiene ruta para actualizar: guarda la copia corregida y borra la anterior
      if (res.status === 404 || res.status === 405) {
        res = await enviarSemana('/api/semanas', 'POST', semana);
        if (res.ok) {
          const borrado = await fetch(`/api/semanas/${editandoId}`, { method: 'DELETE' }).catch(() => null);
          if (!borrado || !borrado.ok) aviso = "\nNo se pudo borrar la versión anterior; elimínala en Ver Guardadas.";
        }
      }
    } else {
      res = await enviarSemana('/api/semanas', 'POST', semana);
    }

    if (!res.ok) {
      alert("Error al guardar: " + (res.data.message || "Desconocido"));
      return;
    }

    rows.forEach(r => recordarTarea(r.task));

    if (editando) {
      alert("✅ Cambios guardados" + aviso);
      salirDeEdicion();
      verSemanasGuardadas();
    } else {
=======
async function guardarSemana() {
  if (!confirm("¿Guardar esta semana y pasar a la siguiente?")) return;

  const month = document.getElementById("month").value;
  const rows = [];

  document.querySelectorAll("#body tr").forEach(tr => {
    const date = tr.cells[0].innerText.trim();
    const placeSelect = tr.querySelector("select");
    const placeEditable = tr.querySelector(".editable");
    const place = (placeEditable && placeEditable.innerText.trim()) || (placeSelect ? placeSelect.value : "");

    const taskInput = tr.querySelector('.task-search-input');
    const task = taskInput ? taskInput.value.trim() : "";

    const time = tr.cells[3].innerText.trim();
    const hours = parseFloat(tr.querySelector(".horas").innerText) || 0;

    rows.push({ date, place, task, time, hours });
  });

  const total_hours = parseFloat(document.getElementById("total").getAttribute("data-total")) || 0;

  try {
    const response = await fetch('/api/semanas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ month, rows, total_hours })
    });

    const data = await response.json();

    if (data.success) {
>>>>>>> e331080cc7176f8c20bd34e3347590e1985b1a8e
      alert("✅ Semana guardada correctamente en la base de datos");
      limpiarGuardadoLocal();
      semanaBase.setDate(semanaBase.getDate() + 7);
      generarSemana();
      guardarLocal();
<<<<<<< HEAD
=======
    } else {
      alert("Error al guardar: " + (data.message || "Desconocido"));
>>>>>>> e331080cc7176f8c20bd34e3347590e1985b1a8e
    }
  } catch (error) {
    console.error(error);
    alert("❌ No se pudo conectar con el servidor.\nAsegúrate de que 'node server/server.js' esté corriendo.");
<<<<<<< HEAD
  } finally {
    boton.disabled = false;
  }
}

// ==================== EDITAR SEMANA GUARDADA ====================
async function editarSemana(id) {
  if (editandoId !== null && !confirm("Ya estás editando una semana. ¿Descartar esos cambios?")) return;
  try {
    const response = await fetch(`/api/semanas/${id}`);
    if (!response.ok) throw new Error(response.status);
    const data = await response.json();
    const rows = data.rows || data;
    if (!Array.isArray(rows) || !rows.length) throw new Error("Semana sin datos");

    let month = data.month;
    if (!month) {
      const lista = await (await fetch('/api/semanas')).json();
      month = lista.find(s => String(s.id) === String(id))?.month || "";
    }

    guardarLocal(); // protege el avance de la semana actual
    editandoId = id;
    document.getElementById("body").innerHTML = "";

    rows.forEach(r => {
      const tr = crearFila(r.date || "");
      if (todasLasCasas().includes(r.place)) tr.querySelector("select").value = r.place;
      else tr.querySelector(".lugar").innerText = r.place && r.place !== "—" ? r.place : "";
      tr.querySelector(".task-search-input").value = r.task || "";
      tr.cells[3].innerText = r.time || "";
      tr.querySelector(".horas").innerText = (parseFloat(r.hours) || 0).toFixed(1);
    });

    // Respeta las horas que se habían escrito a mano
    const guardadas = rows.map(r => (parseFloat(r.hours) || 0).toFixed(1));
    calcularHoras(false);
    document.querySelectorAll("#body .horas").forEach((celda, i) => {
      if (celda.innerText.trim() !== guardadas[i]) {
        celda.innerText = guardadas[i];
        celda.dataset.manual = "true";
      }
    });
    calcularHoras(false);

    document.getElementById("month").value = month;
    actualizarRecomendados();
    mostrarModoEdicion(true, month);
    cerrarModalDetalle();
    cerrarModal();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch (error) {
    console.error(error);
    alert("No se pudo abrir la semana para editar.");
  }
}

function mostrarModoEdicion(activo, month = "") {
  document.getElementById("banner-edicion").hidden = !activo;
  document.getElementById("banner-texto").textContent = activo ? `✏️ Editando semana guardada: ${month}` : "";
  document.getElementById("btn-guardar").textContent = activo ? "💾 Guardar Cambios" : "💾 Guardar Semana";
  document.getElementById("btn-reset").disabled = activo;
}

function salirDeEdicion() {
  editandoId = null;
  mostrarModoEdicion(false);
  semanaBase = new Date();
  generarSemana();
  cargarLocal();
  actualizarRecomendados();
}

function cancelarEdicion() {
  if (confirm("¿Salir sin guardar los cambios?")) salirDeEdicion();
}

window.addEventListener("beforeunload", e => {
  if (editandoId !== null) e.preventDefault();
});

// ==================== EXPORTAR PNG ====================
function descargar() {
  calcularHoras();
  cerrarTodosLosDropdowns();
  document.querySelectorAll("#body tr").forEach(tr => {
    tr.dataset.lugar = lugarDeFila(tr);
    tr.dataset.tarea = tr.querySelector(".task-search-input").value.trim();
  });
=======
  }
}

// ==================== EXPORTAR PNG ====================
function descargar() {
  calcularHoras();
>>>>>>> e331080cc7176f8c20bd34e3347590e1985b1a8e

  const capture = document.getElementById("capture");

  html2canvas(capture, {
    scale: 3,
<<<<<<< HEAD
    windowWidth: 1280, // la imagen sale igual desde el celular o la PC
=======
>>>>>>> e331080cc7176f8c20bd34e3347590e1985b1a8e
    backgroundColor: "#ffffff",
    logging: false,
    onclone: (clonedDoc) => {
      const clonedCapture = clonedDoc.getElementById("capture");
      if (!clonedCapture) return;

      clonedCapture.classList.add("export-mode");

      clonedCapture.style.width = "auto";
      clonedCapture.style.minWidth = "1080px";
      clonedCapture.style.maxWidth = "1380px";
      clonedCapture.style.margin = "0 auto";
      clonedCapture.style.padding = "32px 38px";
      clonedCapture.style.boxSizing = "border-box";
      clonedCapture.style.fontFamily = "Arial, sans-serif";

      const tabla = clonedCapture.querySelector("#tabla");
      if (tabla) {
        tabla.style.width = "100%";
        tabla.style.tableLayout = "fixed";
      }

      const headers = clonedCapture.querySelectorAll("th");
      headers.forEach((th) => {
        th.style.textAlign = "center";
        th.style.verticalAlign = "middle";
        th.style.padding = "15px 10px";
        th.style.fontSize = "15.5px";
        th.style.fontWeight = "600";
      });

      limpiarParaExportarClonada(clonedCapture);
    }
  })
    .then(canvas => {
      const link = document.createElement("a");
      const monthValue = document.getElementById("month").value.replace(/\s+/g, '_') || "Semana";
      link.download = `Payroll_${monthValue}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    })
    .catch(err => {
      console.error(err);
      alert("Hubo un error al generar la imagen.");
    });
}

function limpiarParaExportarClonada(captureElement) {
  const rows = captureElement.querySelectorAll("#tabla tbody tr");

  rows.forEach(fila => {
<<<<<<< HEAD
    let textoLugar = fila.dataset.lugar || "—";
=======
    const select = fila.querySelector("select");
    const direccion = fila.querySelector(".editable");
    let textoLugar = (direccion && direccion.innerText.trim()) || (select && select.value) || "HOUSE 34 Seaview Montauk";
>>>>>>> e331080cc7176f8c20bd34e3347590e1985b1a8e

    const divLugar = document.createElement("div");
    divLugar.style.fontWeight = "600";
    divLugar.style.fontSize = "14px";
    divLugar.style.lineHeight = "1.4";
    divLugar.style.wordBreak = "break-word";
    divLugar.style.whiteSpace = "normal";
    divLugar.innerText = textoLugar;
    fila.cells[1].innerHTML = "";
    fila.cells[1].appendChild(divLugar);

    const taskInput = fila.querySelector(".task-search-input");
    if (taskInput) {
<<<<<<< HEAD
      let taskText = fila.dataset.tarea || "—";
=======
      let taskText = taskInput.value.trim() || "—";
>>>>>>> e331080cc7176f8c20bd34e3347590e1985b1a8e
      const divTask = document.createElement("div");
      divTask.style.fontWeight = "500";
      divTask.style.fontSize = "14px";
      divTask.style.lineHeight = "1.4";
      divTask.style.wordBreak = "break-word";
      divTask.style.whiteSpace = "normal";
      divTask.innerText = taskText;
      fila.cells[2].innerHTML = "";
      fila.cells[2].appendChild(divTask);
    }

    const timeCell = fila.cells[3];
    const timeText = timeCell.innerText.trim() || "—";
    const divTime = document.createElement("div");
    divTime.style.fontWeight = "500";
    divTime.style.fontSize = "14.5px";
    divTime.style.textAlign = "center";
    divTime.innerText = timeText;
    fila.cells[3].innerHTML = "";
    fila.cells[3].appendChild(divTime);

    const hoursCell = fila.cells[4];
    if (hoursCell) {
      hoursCell.style.fontWeight = "700";
      hoursCell.style.textAlign = "center";
    }
  });

  const totalEl = captureElement.querySelector("#total");
  if (totalEl) {
    totalEl.style.fontSize = "18px";
    totalEl.style.fontWeight = "bold";
  }
}

// ==================== MODALES ====================
async function verSemanasGuardadas() {
  try {
    const response = await fetch('/api/semanas');
    const semanas = await response.json();

    let contenido = '';

    if (semanas.length === 0) {
      contenido = `<p style="text-align:center; padding:40px; color:#666;">No hay semanas guardadas todavía.</p>`;
    } else {
      semanas.forEach(semana => {
        contenido += `
          <div class="saved-week-item">
            <div>
<<<<<<< HEAD
              <strong>${escapar(semana.month)}</strong><br>
              <small style="color:#666;">Guardado: ${escapar(semana.date_saved)}</small>
            </div>
            <div class="actions">
              <button onclick="verDetallesSemana(${semana.id})" class="btn-detalle">Ver Detalles</button>
              <button onclick="editarSemana(${semana.id})" class="btn-editar">✏️ Editar</button>
=======
              <strong>${semana.month}</strong><br>
              <small style="color:#666;">Guardado: ${semana.date_saved}</small>
            </div>
            <div class="actions">
              <button onclick="verDetallesSemana(${semana.id})" class="btn-detalle">Ver Detalles</button>
>>>>>>> e331080cc7176f8c20bd34e3347590e1985b1a8e
              <button onclick="eliminarSemana(${semana.id})" class="btn-eliminar">Eliminar</button>
            </div>
          </div>`;
      });
    }

    const modalHTML = `
      <div id="modal-semanas" class="modal-overlay">
        <div class="modal-content">
          <div class="modal-header">
            <h2>Semanas Guardadas (${semanas.length})</h2>
            <button onclick="cerrarModal()" class="btn-close">✕</button>
          </div>
          <div class="modal-body">
            ${contenido}
          </div>
          <div class="modal-footer">
            <button onclick="cerrarModal()" class="btn-secondary">Cerrar</button>
          </div>
        </div>
      </div>
    `;

    if (document.getElementById('modal-semanas')) document.getElementById('modal-semanas').remove();
    document.body.insertAdjacentHTML('beforeend', modalHTML);

  } catch (error) {
    alert("No se pudo conectar con el servidor.\nAsegúrate de que 'node server/server.js' esté corriendo.");
  }
}

async function eliminarSemana(id) {
<<<<<<< HEAD
  if (String(id) === String(editandoId)) { alert("Primero termina o cancela la edición de esta semana."); return; }
=======
>>>>>>> e331080cc7176f8c20bd34e3347590e1985b1a8e
  if (!confirm("¿Estás seguro de que quieres eliminar esta semana?\nEsta acción no se puede deshacer.")) return;
  try {
    await fetch(`/api/semanas/${id}`, { method: 'DELETE' });
    alert("✅ Semana eliminada correctamente");
    verSemanasGuardadas();
  } catch (error) {
    alert("Error al eliminar la semana");
  }
}

async function verDetallesSemana(id) {
  try {
    const response = await fetch(`/api/semanas/${id}`);
    const data = await response.json();

    const rows = data.rows || data;
    let filasHTML = '';
    let totalHoras = 0;

    rows.forEach(row => {
      const horas = parseFloat(row.hours) || 0;
      totalHoras += horas;

      filasHTML += `
        <tr>
<<<<<<< HEAD
          <td>${escapar(row.date || '')}</td>
          <td>${escapar(row.place || '—')}</td>
          <td>${escapar(row.task || '—')}</td>
          <td style="text-align:center;">${escapar(row.time || '—')}</td>
=======
          <td>${row.date || ''}</td>
          <td>${row.place || '—'}</td>
          <td>${row.task || '—'}</td>
          <td style="text-align:center;">${row.time || '—'}</td>
>>>>>>> e331080cc7176f8c20bd34e3347590e1985b1a8e
          <td style="text-align:center; font-weight:700; color:#10b981;">${horas.toFixed(1)}</td>
        </tr>`;
    });

    const detalleHTML = `
      <div id="modal-detalle" class="modal-overlay">
        <div class="modal-content detalle-modal">
          <div class="modal-header">
            <h2>Detalles de la Semana</h2>
            <button onclick="cerrarModalDetalle()" class="btn-close">✕</button>
          </div>

          <div class="info-bar-modal">
            <div class="info-group">
              <div class="info-item">
                <label>Employee</label>
                <strong>Cristian Farez</strong>
              </div>
              <div class="info-item">
                <label>Month</label>
                <strong>${data.month || document.getElementById("month").value || "APRIL - MAY"}</strong>
              </div>
            </div>
          </div>

          <div class="modal-body">
            <table class="detalle-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Place / Location</th>
                  <th>Notes / Task</th>
                  <th>Time</th>
                  <th>Hours</th>
                </tr>
              </thead>
              <tbody>${filasHTML}</tbody>
            </table>

            <div class="total-row-modal">
              <span class="total-label">Total Hours:</span>
              <span class="total-value">${totalHoras.toFixed(1)}</span>
            </div>
          </div>

          <div class="modal-footer">
<<<<<<< HEAD
            <button onclick="editarSemana(${id})" class="btn-editar">✏️ Editar semana</button>
=======
>>>>>>> e331080cc7176f8c20bd34e3347590e1985b1a8e
            <button onclick="descargarDetalle(${id})" class="btn-success">📥 Descargar como PNG</button>
            <button onclick="cerrarModalDetalle()" class="btn-secondary">Volver</button>
          </div>
        </div>
      </div>
    `;

    if (document.getElementById('modal-detalle')) document.getElementById('modal-detalle').remove();
    document.body.insertAdjacentHTML('beforeend', detalleHTML);

  } catch (error) {
    console.error(error);
    alert("Error al cargar los detalles.");
  }
}

function descargarDetalle(id) {
  const modal = document.getElementById('modal-detalle');
  if (!modal) return;

  html2canvas(modal, {
    scale: 3,
    backgroundColor: "#ffffff",
    logging: false,
    onclone: (clonedDoc) => {
      const clonedModal = clonedDoc.getElementById('modal-detalle');
      if (clonedModal) {
        const footer = clonedModal.querySelector('.modal-footer');
        if (footer) footer.style.display = 'none';

        clonedModal.style.width = "1150px";
        clonedModal.style.margin = "0 auto";
        clonedModal.style.padding = "20px";
      }
    }
  }).then(canvas => {
    const link = document.createElement("a");
    const month = document.getElementById("month").value.replace(/\s+/g, '_') || "Semana";
    link.download = `Detalle_Semana_${month}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  });
}

function cerrarModal() {
  const modal = document.getElementById('modal-semanas');
  if (modal) modal.remove();
}

function cerrarModalDetalle() {
  const modal = document.getElementById('modal-detalle');
  if (modal) modal.remove();
}

document.addEventListener('keydown', function(e) {
  if (e.key === "Escape") {
    cerrarModal();
    cerrarModalDetalle();
  }
});

// Iniciar la aplicación
window.onload = () => {
  generarSemana();
  cargarLocal();
<<<<<<< HEAD
  actualizarRecomendados();
=======
>>>>>>> e331080cc7176f8c20bd34e3347590e1985b1a8e
  activarAutoGuardado();
};
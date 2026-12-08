/* ResearchIA · datos comunes (módulos y apps) y piezas compartidas: navegación, barra lateral, tarjetas y pie */
const BASE = 'https://fborrasumh.github.io/';

const MODS = [
  { n:1, dir:'modulo1', c:'var(--m1)', t:'Fundamentos', s:'Qué hay dentro de un modelo de lenguaje: significado como vectores, tokens, atención, predicción de la siguiente palabra, escala y coste.',
    secs:[['significado','Representar el significado'],['tokenizacion','Tokenización'],['transformer','El Transformer'],['modelado','Modelar el lenguaje'],['escala','Escala, datos y capacidades'],['contexto','Contexto, memoria y coste']],
    apps:['fabricamodelos','tokenia','100conceptos_ai'] },
  { n:2, dir:'modulo2', c:'var(--m2)', t:'De modelos a herramientas', s:'Cómo un modelo base se convierte en asistente, cómo pedirle las cosas y cómo elegir y evaluar el modelo adecuado para tu tarea.',
    secs:[['postentrenamiento','Post-entrenamiento'],['prompting','Prompting: de cero ejemplos a la cadena de pensamiento'],['razonamiento','Modelos que razonan'],['elegir','Elegir y evaluar modelos'],['clave','Tu clave de IA']],
    apps:['refinia','concilia','kuratia'] },
  { n:3, dir:'modulo3', c:'var(--m3)', t:'Desplegar para investigar', s:'Adaptar modelos, pasar del chat a la API y, sobre todo, validar la IA como instrumento de medida antes de publicar con ella.',
    secs:[['adaptar','Adaptar un modelo'],['api','Del chat a la API'],['medida','La IA como instrumento de medida'],['sinteticos','Participantes sintéticos'],['reproducir','Reproducibilidad y registro']],
    apps:['prismia','cualitativia','panelia','cuadernia'] },
  { n:4, dir:'modulo4', c:'var(--m4)', t:'Extracción, resumen y RAG', s:'Sacar datos fiables de documentos, resumir sin inventar y responder con recuperación aumentada y procedencia comprobable.',
    secs:[['documentos','Preparar los documentos'],['extraccion','Extracción fiel'],['resumen','Resumir sin inventar'],['rag','Recuperación aumentada (RAG)'],['procedencia','Procedencia y citas verificadas']],
    apps:['conversor_pdf_markdown','extractmetaia','contestador_rag','doctoralia'] },
  { n:5, dir:'modulo5', c:'var(--m5)', t:'Flujos agénticos', s:'Agentes que usan herramientas, el patrón ReAct, orquestación de varios agentes y cómo evaluar y gobernar lo que hacen.',
    secs:[['agente','Qué es un agente'],['react','Razonar y actuar (ReAct)'],['orquestacion','Orquestación multiagente'],['evaluar','Evaluar y gobernar agentes']],
    apps:['buclia','sinapsia','orquestia','arbitria'] }
];

const APPS = {
  fabricamodelos:{ t:'Fábrica de Modelos', i:'ti-cpu', s:'Monta y entrena un modelo de lenguaje en el navegador', d:'Recorre las siete etapas de construcción de un modelo, de la tokenización a la generación, y observa cada una en marcha.', k:'Entrena el modelo con un texto corto y compara lo que genera al principio y al final del entrenamiento.', doi:'10.5281/zenodo.22737431' },
  tokenia:{ t:'TokenIA', i:'ti-cpu', s:'Tu propio modelo de lenguaje', d:'Sube tus documentos, entrena en Colab un Transformer diminuto con ellos y genera texto token a token en el navegador.', k:'Entrénalo con textos de tu disciplina y anota qué términos técnicos aprende y cuáles trocea mal.', doi:'10.5281/zenodo.23964639' },
  '100conceptos_ai':{ t:'100 Conceptos IA', i:'ti-bulb', s:'100 conceptos de IA generativa en formato tuit', d:'Presentación interactiva de los conceptos clave de la IA generativa en siete bloques: el glosario de referencia del curso.', k:'Localiza los conceptos de este módulo y explícale uno a un colega en una frase.', doi:'10.5281/zenodo.21701809' },
  refinia:{ t:'RefinIA', i:'ti-microscope', s:'Verificación de manuscritos antes del envío', d:'Revisa un manuscrito pasaje a pasaje con varias lentes de lectura en paralelo: un ejemplo vivo de prompts por roles.', k:'Pasa un borrador propio y compara qué detecta cada lente: ¿qué instrucción produce cada tipo de hallazgo?', doi:'10.5281/zenodo.22215864' },
  concilia:{ t:'ConcilIA', i:'ti-users-group', s:'Deliberación multiperspectiva', d:'Doce arquetipos de pensamiento deliberan sobre una pregunta con incertidumbre real; la fricción entre ellos revela supuestos.', k:'Plantea una decisión metodológica de tu proyecto y anota qué argumento no se te había ocurrido.', doi:'10.5281/zenodo.22165755' },
  kuratia:{ t:'Kuratia', i:'ti-microscope', s:'Evaluación y curación de literatura científica', d:'Evalúa artículos en 16 dimensiones (rigor, novedad, reproducibilidad…): un modelo actuando como juez con rúbrica.', k:'Evalúa dos artículos que conozcas bien y compara su juicio con el tuyo dimensión a dimensión.', doi:'10.5281/zenodo.22033053' },
  prismia:{ t:'PRISMIA', i:'ti-list-search', s:'Revisión sistemática con dos revisores de IA y un árbitro', d:'Tres modelos de proveedores distintos cribando en paralelo, con acuerdo medido y un árbitro para los desacuerdos.', k:'Criba 30 registros y calcula el kappa entre los dos revisores de IA con el widget de este módulo.', doi:'10.5281/zenodo.23144807' },
  cualitativia:{ t:'CualitativIA', i:'ti-shield-lock', s:'Investigación cualitativa privada', d:'De la grabación al árbol de códigos: transcribe, anonimiza y codifica entrevistas y grupos focales.', k:'Codifica una entrevista a mano y con la app; mide el acuerdo antes de fiarte de la codificación automática.', doi:'10.5281/zenodo.23077431' },
  panelia:{ t:'PanelIA', i:'ti-users-group', s:'Encuestas Likert a consumidores sintéticos', d:'Configura una población sintética con datos del INE y obtén respuestas Likert por similitud semántica.', k:'Lanza una pregunta de la que conozcas el resultado real y compara las distribuciones.', doi:'10.5281/zenodo.24423413' },
  cuadernia:{ t:'CuadernIA', i:'ti-notebook', s:'De los datos al cuaderno Jupyter', d:'Genera un cuaderno con análisis descriptivo, inferencial y modelización a partir de un CSV o Excel, listo para ejecutar.', k:'Genera el cuaderno de un conjunto de datos propio y ejecútalo de principio a fin en Colab.', doi:'10.5281/zenodo.22035491' },
  conversor_pdf_markdown:{ t:'Conversor PDF → Markdown', i:'ti-file-type-pdf', s:'Estructura, tablas y OCR en el navegador', d:'Convierte un PDF a Markdown conservando encabezados y tablas: el primer paso de cualquier extracción o RAG.', k:'Convierte un artículo con tablas y revisa si alguna celda se ha desplazado.', doi:'10.5281/zenodo.21476604' },
  extractmetaia:{ t:'ExtractMetaIA', i:'ti-table-export', s:'Extracción estructurada para meta-análisis', d:'De artículos a tablas (study, yi, sei…) con propuestas por reglas o IA y confirmación humana obligatoria.', k:'Extrae los datos de tres estudios y clasifica cada error en alucinación, omisión o distorsión.', doi:'10.5281/zenodo.23124660' },
  contestador_rag:{ t:'Contestador RAG', i:'ti-database', s:'Preguntas sobre tus documentos', d:'Sube documentos y hazles preguntas en lenguaje natural con recuperación aumentada por generación.', k:'Haz una pregunta cuya respuesta no esté en tus documentos: ¿lo reconoce o se la inventa?', doi:'10.5281/zenodo.21423313' },
  doctoralia:{ t:'Doctoralia', i:'ti-microscope', s:'Revisiones con citas verificadas', d:'Revisiones del estado del arte con citas ancladas a artículos reales y verificadas en el navegador. Para ciencias sociales, humanidades y derecho usa Humanitas.', k:'Comprueba a mano tres citas de la revisión: ¿dice el artículo lo que se le atribuye?', doi:'10.5281/zenodo.21423293' },
  buclia:{ t:'BuclIA', i:'ti-refresh', s:'Bucle de investigación con evidencia trazable', d:'Pregunta, fuentes, búsquedas en PubMed, OpenAlex y Crossref y afirmaciones ligadas a su evidencia, en un bucle acotado.', k:'Recorre un bucle completo con una pregunta propia y revisa qué afirmación tiene la evidencia más débil.', doi:'10.5281/zenodo.24101660' },
  sinapsia:{ t:'SinapsIA', i:'ti-brain', s:'Asistente de investigación con segundo cerebro', d:'Pregunta en lenguaje natural o por voz; busca en OpenAlex, verifica DOI en Crossref y guarda notas enlazadas.', k:'Encadena tres preguntas sobre un tema y observa qué herramienta usa en cada paso.', doi:'10.5281/zenodo.23985229' },
  orquestia:{ t:'OrquestIA', i:'ti-adjustments-horizontal', s:'De notas y resultados a un manuscrito, con cinco agentes', d:'Esquema, figuras, búsqueda bibliográfica, redacción y revisión repartidas entre agentes especializados.', k:'Dale notas reales y localiza en qué agente se introduce el primer error.', doi:'10.5281/zenodo.24227339' },
  arbitria:{ t:'ArbitrIA', i:'ti-gavel', s:'Simulacro de revisión por pares', d:'Simula el proceso completo de revisión de una revista sobre un manuscrito propio: editor, revisores y decisión.', k:'Contrasta sus informes con los que recibiste de verdad en un envío anterior.', doi:'10.5281/zenodo.22269115' }
};

const esc = s => String(s).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

function appCard(slug, c) {
  const a = APPS[slug];
  return `<article class="card" style="--c:${c}">
    <div class="card-h"><div class="icon-box"><i class="ti ${a.i}" aria-hidden="true"></i></div><div><h4>${esc(a.t)}</h4><div class="s">${esc(a.s)}</div></div></div>
    <p>${esc(a.d)}</p>
    <div class="chk"><b>Para comprobar</b>${esc(a.k)}</div>
    <div class="foot"><a class="btn" href="${BASE}${slug}/" target="_blank" rel="noopener">Abrir <i class="ti ti-external-link" aria-hidden="true"></i></a><a href="https://doi.org/${a.doi}" target="_blank" rel="noopener">DOI</a></div>
  </article>`;
}

function renderShared(cur, root) {
  const navEl = document.getElementById('nav');
  if (navEl) navEl.innerHTML = `<div class="in"><a class="brand" href="${root}index.html">ResearchIA</a>` +
    MODS.map(m => `<a href="${root}${m.dir}/index.html"${m.n === cur ? ' class="on" aria-current="page"' : ''}>${m.n}. ${m.t}</a>`).join('') +
    `<a href="${root}index.html#apps">Apps</a></div>`;
  const side = document.getElementById('side');
  if (side) side.innerHTML = `<div class="t">Módulos del curso</div><ol>` + MODS.map(m =>
    `<li><a href="${root}${m.dir}/index.html"${m.n === cur ? ' class="cur" style="--c:' + m.c + '"' : ''}>${m.n}. ${m.t}</a>` +
    (m.n === cur ? '<ul>' + m.secs.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('') + '<li><a href="#apps">Apps del módulo</a></li></ul>' : '') + '</li>').join('') + '</ol>';
  const appsEl = document.getElementById('modapps');
  if (appsEl && cur) { const m = MODS[cur - 1]; appsEl.innerHTML = m.apps.map(s => appCard(s, m.c)).join(''); }
  const pager = document.getElementById('pager');
  if (pager && cur) {
    const p = MODS[cur - 2], n = MODS[cur];
    pager.innerHTML = (p ? `<a href="${root}${p.dir}/index.html"><small>← Anterior</small><b>Módulo ${p.n}: ${p.t}</b></a>` : `<a href="${root}index.html"><small>← Volver</small><b>Portada del curso</b></a>`) +
      (n ? `<a class="next" href="${root}${n.dir}/index.html"><small>Siguiente →</small><b>Módulo ${n.n}: ${n.t}</b></a>` : `<a class="next" href="${root}index.html#apps"><small>Fin del curso →</small><b>Todas las apps</b></a>`);
  }
  const foot = document.getElementById('foot');
  if (foot) foot.innerHTML = `<div class="in">
      <div><h5>ResearchIA</h5><p>Curso abierto sobre modelos de lenguaje para investigar en cualquier área: del token al enjambre de agentes, con apps del catálogo <a href="${BASE}ia/" style="display:inline">Herramientas IA para la academia</a>.</p></div>
      <div><h5>Módulos</h5>${MODS.map(m => `<a href="${root}${m.dir}/index.html">${m.n}. ${m.t}</a>`).join('')}</div>
      <div><h5>Más cursos</h5><a href="${BASE}pdi_ia2027/">Del prompt al DOI</a><a href="${BASE}profesoria/">ProfesorIA</a><a href="${BASE}ia/">Catálogo de apps</a></div>
      <div><h5>Dirección académica</h5><p>Fernando Borrás Rocher<br>Universidad Miguel Hernández de Elche</p><a href="https://orcid.org/0000-0002-5519-4573">ORCID 0000-0002-5519-4573</a><a href="https://github.com/fborrasumh/researchia">GitHub</a><span>f.borras@umh.es</span></div>
    </div><p class="copy">© 2026 Fernando Borrás Rocher · Licencia MIT · Estructura inspirada en el curso abierto de Oxford LLMs (llmsforsocialscience.net)</p>`;
}

/* etiquetas para tablas apiladas en móvil */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('table.stack').forEach(t => { const h = [...t.rows[0].cells].map(c => c.textContent); [...t.tBodies[0].rows].forEach(r => [...r.cells].forEach((c, i) => c.dataset.l = h[i] || '')); });
});

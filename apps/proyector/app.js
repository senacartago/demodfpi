(() => {
  "use strict";

  /* ========================================================================
     DATOS DE DEMOSTRACIÓN PRECARGADOS
     ======================================================================== */
  const DEMO_COMPLEMENTARIA = {
    modalidad: "complementaria",
    version_esquema: "1.0",
    programa: {
      denominacion: "Implementación de sistemas solares fotovoltaicos autónomos",
      codigo: "83230000"
    },
    proyecto: null,
    duracion_horas: 48,
    competencias: [
      {
        codigo: "291901055",
        denominacion: "Montar sistemas de energía renovable de acuerdo con procedimiento técnico y normativa",
        etiqueta: "☀️",
        resultados: [
          {
            codigo: "291901055-01",
            descripcion: "Alistar los insumos necesarios para la instalación de un sistema solar fotovoltaico autónomo según diseño establecido."
          },
          {
            codigo: "291901055-02",
            descripcion: "Instalar el sistema solar fotovoltaico autónomo, de acuerdo con el diseño aprobado."
          }
        ]
      }
    ]
  };

  const DEMO_TITULADA = {
    modalidad: "titulada",
    version_esquema: "1.0",
    programa: {
      denominacion: "TECNÓLOGO EN MANTENIMIENTO ELECTRÓNICO E INSTRUMENTAL INDUSTRIAL",
      codigo: "224233"
    },
    proyecto: {
      nombre: "EJECUCIÓN DE UN PROCESO INTEGRAL DE MANTENIMIENTO ELECTRÓNICO PARA EL FORTALECIMIENTO DE LA CONFIABILIDAD OPERATIVA EN SISTEMAS INDUSTRIAL",
      fase: "ANÁLISIS",
      actividad: "CARACTERIZAR LAS CONDICIONES TÉCNICAS Y OPERATIVAS DE COMPONENTES Y CIRCUITOS ELECTRÓNICOS DE REFERENCIA INDUSTRIAL"
    },
    duracion_horas: 400,
    competencias: [
      {
        codigo: null,
        denominacion: "DIAGNÓSTICO DE CIRCUITOS ELECTRÓNICOS SEGÚN ESTÁNDARES TÉCNICOS Y PROTOCOLOS DE PRUEBAS",
        etiqueta: "🔧",
        resultados: [
          {
            codigo: null,
            descripcion: "Analizar arquitectura y modos de falla de componentes y circuitos electrónicos conforme a fichas técnicas y manuales de fabricante."
          }
        ]
      },
      {
        codigo: null,
        denominacion: "RAZONAR CUANTITATIVAMENTE FRENTE A SITUACIONES SUSCEPTIBLES DE SER ABORDADAS DE MANERA MATEMÁTICA EN CONTEXTOS LABORALES, SOCIALES Y PERSONALES",
        etiqueta: "📐",
        resultados: [
          { codigo: null, descripcion: "Identificar modelos matemáticos de acuerdo con los requerimientos del problema planteado en contextos sociales y productivo." },
          { codigo: null, descripcion: "Plantear problemas matemáticos a partir de situaciones generadas en el contexto social y productivo." },
          { codigo: null, descripcion: "Resolver problemas matemáticos a partir de situaciones generadas en el contexto social y productivo." },
          { codigo: null, descripcion: "Proponer acciones de mejora frente a los resultados de los procedimientos matemáticos de acuerdo con el problema planteado." }
        ]
      },
      {
        codigo: null,
        denominacion: "APLICACIÓN DE CONOCIENTOS DE LAS CIENCIAS NATURALES DE ACUERDO CON SITUACIONES DEL CONTEXTO PRODUCTIVO Y SOCIAL",
        etiqueta: "🔬",
        resultados: [
          { codigo: null, descripcion: "Identificar los principios y leyes de la física en la solución de problemas de acuerdo al contexto productivo." },
          { codigo: null, descripcion: "Solucionar problemas asociados con el sector productivos con base en los principios y leyes de la física." },
          { codigo: null, descripcion: "Verificar las transformaciones físicas de la materia utilizando herramientas tecnológicas." },
          { codigo: null, descripcion: "Proponer acciones de mejora en los procesos productivos de acuerdo con los principios y leyes de la física." }
        ]
      },
      {
        codigo: null,
        denominacion: "UTILIZAR HERRAMIENTAS INFORMÁTICAS DE ACUERDO CON NECESIDADES DE MANEJO DE INFORMACIÓN",
        etiqueta: "💻",
        resultados: [
          { codigo: null, descripcion: "Alistar herramientas de tecnologías de la información y la comunicación (tic), de acuerdo con las necesidades de procesamiento de información y comunicación." },
          { codigo: null, descripcion: "Aplicar funcionalidades de herramientas y servicios tic, de acuerdo con manuales de uso, procedimientos establecidos y buenas prácticas." },
          { codigo: null, descripcion: "Evaluar los resultados, de acuerdo con los requerimientos." },
          { codigo: null, descripcion: "Optimizar los resultados, de acuerdo con la verificación." }
        ]
      },
      {
        codigo: null,
        denominacion: "APLICAR PRÁCTICAS DE PROTECCIÓN AMBIENTAL, SEGURIDAD Y SALUD EN EL TRABAJO DE ACUERDO CON LAS POLÍTICAS ORGANIZACIONALES Y LA NORMATIVIDAD VIGENTE",
        etiqueta: "🦺",
        resultados: [
          { codigo: null, descripcion: "Analizar las estrategias para la prevención y control de los impactos ambientales y de los accidentes y enfermedades laborales (atel) de acuerdo con las políticas organizacionales y el entorno social." },
          { codigo: null, descripcion: "Implementar estrategias para el control de los impactos ambientales y de los accidentes y enfermedades de acuerdo con los planes y programas establecidos por la organización." },
          { codigo: null, descripcion: "Realizar seguimiento y acompañamiento al desarrollo de los planes y programas ambientales y sst, según el área de desempeño." },
          { codigo: null, descripcion: "Proponer acciones de mejora para el manejo ambiental y el control de la sst, de acuerdo con estrategias de trabajo, colaborativo, cooperativo y coordinado en el contexto productivo y social." }
        ]
      },
      {
        codigo: null,
        denominacion: "INTERACTUAR EN LENGUA INGLESA DE FORMA ORAL Y ESCRITA DENTRO DE CONTEXTOS SOCIALES Y LABORALES SEGÚN LOS CRITERIOS ESTABLECIDOS POR EL MARCO COMÚN EUROPEO DE REFERENCIA PARA LAS LENGUAS",
        etiqueta: "🇬🇧",
        resultados: [
          { codigo: null, descripcion: "Comprender información sobre situaciones cotidianas y laborales actuales y futuras a través de interacciones sociales de forma oral y escrita." }
        ]
      }
    ]
  };

  /* ========================================================================
     CONSTANTES Y REFERENCIAS AL DOM
     ======================================================================== */
  const STORAGE_KEY_API = "deepseek_api_key_sena";
  const STORAGE_KEY_OPENAI = "openai_api_key_sena";
  const DEEPSEEK_URL = "https://api.deepseek.com/chat/completions";
  const OPENAI_IMG_URL = "https://api.openai.com/v1/images/generations";
  const OPENAI_MODELS_URL = "https://api.openai.com/v1/models";

  const $ = (id) => document.getElementById(id);

  const els = {
    html: document.documentElement,
    themeToggle: $("themeToggle"),
    themeIcon: $("themeIcon"),
    themeLabel: $("themeLabel"),
    clearBtn: $("clearBtn"),
    apiKeyInput: $("apiKeyInput"),
    toggleKeyBtn: $("toggleKeyBtn"),
    saveKeyBtn: $("saveKeyBtn"),
    testKeyBtn: $("testKeyBtn"),
    apiStatus: $("apiStatus"),
    openaiKeyInput: $("openaiKeyInput"),
    toggleOpenaiKeyBtn: $("toggleOpenaiKeyBtn"),
    saveOpenaiKeyBtn: $("saveOpenaiKeyBtn"),
    testOpenaiKeyBtn: $("testOpenaiKeyBtn"),
    openaiStatus: $("openaiStatus"),
    dropZone: $("dropZone"),
    fileInput: $("fileInput"),
    browseBtn: $("browseBtn"),
    demoCompBtn: $("demoCompBtn"),
    demoTitBtn: $("demoTitBtn"),
    statusBanner: $("statusBanner"),
    statusMessage: $("statusMessage"),
    statusBadgeContainer: $("statusBadgeContainer"),
    headerModalidadHint: $("headerModalidadHint"),
    fModalidad: $("fModalidad"),
    fProgramaCodigo: $("fProgramaCodigo"),
    fDuracion: $("fDuracion"),
    fProgramaDenom: $("fProgramaDenom"),
    proyectoBlock: $("proyectoBlock"),
    proyectoBadge: $("proyectoBadge"),
    fProyectoNombre: $("fProyectoNombre"),
    fProyectoFase: $("fProyectoFase"),
    fProyectoActividad: $("fProyectoActividad"),
    compCountLabel: $("compCountLabel"),
    competenciasContainer: $("competenciasContainer"),
    presBadge: $("presBadge"),
    generatePresBtn: $("generatePresBtn"),
    generatePresText: $("generatePresText"),
    copyPresBtn: $("copyPresBtn"),
    presStatus: $("presStatus"),
    fPresentacion: $("fPresentacion"),
    refBadge: $("refBadge"),
    copyRefBtn: $("copyRefBtn"),
    refStatus: $("refStatus"),
    fRefNarrativa: $("fRefNarrativa"),
    fRefPreguntas: $("fRefPreguntas"),
    fRefAmbiente: $("fRefAmbiente"),
    fRefEstrategias: $("fRefEstrategias"),
    fRefMateriales: $("fRefMateriales"),
    fRefDuracion: $("fRefDuracion"),
    imgBadge: $("imgBadge"),
    suggestImgPromptBtn: $("suggestImgPromptBtn"),
    generateImgBtn: $("generateImgBtn"),
    generateImgText: $("generateImgText"),
    downloadImgBtn: $("downloadImgBtn"),
    imgStatus: $("imgStatus"),
    fImgPrompt: $("fImgPrompt"),
    fImgStyle: $("fImgStyle"),
    fImgSize: $("fImgSize"),
    imgPreview: $("imgPreview"),
    imgPlaceholderText: $("imgPlaceholderText"),
    mapaBadge: $("mapaBadge"),
    generateMapaTextBtn: $("generateMapaTextBtn"),
    generateMapaTextLabel: $("generateMapaTextLabel"),
    copyMapaTextBtn: $("copyMapaTextBtn"),
    mapaTextStatus: $("mapaTextStatus"),
    fMapaTexto: $("fMapaTexto"),
    generateMapaImgBtn: $("generateMapaImgBtn"),
    generateMapaImgLabel: $("generateMapaImgLabel"),
    downloadMapaImgBtn: $("downloadMapaImgBtn"),
    mapaImgStatus: $("mapaImgStatus"),
    fMapaImgPrompt: $("fMapaImgPrompt"),
    fMapaImgSize: $("fMapaImgSize"),
    mapaImgPreview: $("mapaImgPreview"),
    mapaImgPlaceholderText: $("mapaImgPlaceholderText"),
    diagBadge: $("diagBadge"),
    generateDiagBtn: $("generateDiagBtn"),
    generateDiagLabel: $("generateDiagLabel"),
    copyDiagTableBtn: $("copyDiagTableBtn"),
    copyDiagAllBtn: $("copyDiagAllBtn"),
    diagStatus: $("diagStatus"),
    fDiagIntro: $("fDiagIntro"),
    diagTableBody: $("diagTableBody"),
    fDiagAmbiente: $("fDiagAmbiente"),
    fDiagEstrategias: $("fDiagEstrategias"),
    fDiagMateriales: $("fDiagMateriales"),
    fDiagApoyo: $("fDiagApoyo"),
    fDiagDuracion: $("fDiagDuracion"),
    apropBadge: $("apropBadge"),
    generateApropBtn: $("generateApropBtn"),
    generateApropLabel: $("generateApropLabel"),
    copyApropBtn: $("copyApropBtn"),
    apropStatus: $("apropStatus"),
    fAprop1Titulo: $("fAprop1Titulo"),
    fAprop1a: $("fAprop1a"),
    fAprop1aDur: $("fAprop1aDur"),
    fAprop1b: $("fAprop1b"),
    fAprop1bDur: $("fAprop1bDur"),
    fAprop1c: $("fAprop1c"),
    fAprop1cDur: $("fAprop1cDur"),
    fAprop2Titulo: $("fAprop2Titulo"),
    fAprop2a: $("fAprop2a"),
    fAprop2aDur: $("fAprop2aDur"),
    fAprop2b: $("fAprop2b"),
    fAprop2bDur: $("fAprop2bDur"),
    fAprop2c: $("fAprop2c"),
    fAprop2cDur: $("fAprop2cDur"),
    fAprop3Titulo: $("fAprop3Titulo"),
    fAprop3a: $("fAprop3a"),
    fAprop3aDur: $("fAprop3aDur"),
    fAprop3b: $("fAprop3b"),
    fAprop3bDur: $("fAprop3bDur"),
    fAprop3c: $("fAprop3c"),
    fAprop3cDur: $("fAprop3cDur"),
    transBadge: $("transBadge"),
    copyTransBtn: $("copyTransBtn"),
    transStatus: $("transStatus"),
    fTransContexto: $("fTransContexto"),
    fTransPasos: $("fTransPasos"),
    fTransAmbiente: $("fTransAmbiente"),
    fTransEstrategias: $("fTransEstrategias"),
    fTransMateriales: $("fTransMateriales"),
    fTransApoyo: $("fTransApoyo"),
    fTransEvidencias: $("fTransEvidencias"),
    fTransInstrumentos: $("fTransInstrumentos"),
    fTransDuracion: $("fTransDuracion"),
    evidBadge: $("evidBadge"),
    generateEvidBtn: $("generateEvidBtn"),
    generateEvidLabel: $("generateEvidLabel"),
    copyEvidBtn: $("copyEvidBtn"),
    evidStatus: $("evidStatus"),
    evidTableBody: $("evidTableBody"),
    glosBadge: $("glosBadge"),
    generateGlosBtn: $("generateGlosBtn"),
    generateGlosLabel: $("generateGlosLabel"),
    copyGlosBtn: $("copyGlosBtn"),
    glosStatus: $("glosStatus"),
    glosTableBody: $("glosTableBody"),
    biblioBadge: $("biblioBadge"),
    generateBiblioBtn: $("generateBiblioBtn"),
    generateBiblioLabel: $("generateBiblioLabel"),
    copyBiblioBtn: $("copyBiblioBtn"),
    biblioStatus: $("biblioStatus"),
    fBiblioTexto: $("fBiblioTexto")
  };

  const scenarioCards = Array.from(document.querySelectorAll("#scenariosGrid .scenario-card"));
  const transScenarioCards = Array.from(document.querySelectorAll("#transScenariosGrid .trans-scenario-card"));

  /* ========================================================================
     UTILIDADES COMUNES
     ======================================================================== */
  const setBadge = (el, tipoClass, texto) => {
    if (!el) return;
    el.className = `badge ${tipoClass}`;
    el.textContent = texto;
  };

  const mostrarEstado = (tipo, texto, modalidad = null) => {
    els.statusBanner.className = `status-banner visible ${tipo}`;
    els.statusMessage.textContent = texto;
    els.statusBadgeContainer.innerHTML = "";

    if (modalidad) {
      const badge = document.createElement("span");
      const esTitulada = String(modalidad).toLowerCase() === "titulada";
      badge.className = `badge ${esTitulada ? "badge-titulada" : "badge-complementaria"}`;
      badge.textContent = esTitulada ? "Formación Titulada" : "Formación Complementaria";
      els.statusBadgeContainer.appendChild(badge);
    }
  };

  const ocultarEstado = () => {
    els.statusBanner.className = "status-banner";
    els.statusMessage.textContent = "";
    els.statusBadgeContainer.innerHTML = "";
  };

  const mostrarEstadoCaja = (el, tipo, htmlTexto) => {
    if (!el) return;
    el.className = `api-status visible ${tipo}`;
    el.innerHTML = htmlTexto;
  };

  const ocultarEstadoCaja = (el) => {
    if (!el) return;
    el.className = "api-status";
    el.innerHTML = "";
  };

  const autoAjustarTextarea = (ta) => {
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = `${Math.max(58, ta.scrollHeight)}px`;
  };

  const copiarTextoPlano = (texto) => {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(texto).catch(() => {});
      return;
    }
    const temp = document.createElement("textarea");
    temp.value = texto;
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    try { document.execCommand("copy"); } catch (err) { console.warn("No se pudo copiar:", err); }
    document.body.removeChild(temp);
  };

  const limpiarMarkdownJson = (raw) =>
    String(raw || "").replace(/^`{3}(?:json)?\s*/i, "").replace(/\s*`{3}$/i, "").trim();

  const corsHintMsg = (err) =>
    err.name === "TypeError" ? " Verifica tu conexión o si el navegador está bloqueando la petición por CORS." : "";

  /* ========================================================================
     CLIENTES API REUTILIZABLES (DEEPSEEK Y OPENAI)
     ======================================================================== */
  async function callDeepSeek({ systemPrompt, userPrompt, temperature = 0.45, maxTokens }) {
    const key = els.apiKeyInput.value.trim();
    if (!key) throw new Error("Falta la API Key de DeepSeek. Pégala en Inicio (ph1).");

    const body = {
      model: "deepseek-chat",
      temperature,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ]
    };
    if (maxTokens) body.max_tokens = maxTokens;

    const resp = await fetch(DEEPSEEK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`
      },
      body: JSON.stringify(body)
    });

    if (!resp.ok) {
      const errBody = await resp.text();
      throw new Error(`HTTP ${resp.status}: ${errBody.slice(0, 200)}`);
    }

    const data = await resp.json();
    const content = data?.choices?.[0]?.message?.content?.trim();
    if (!content) throw new Error("La respuesta de DeepSeek no incluyó texto.");
    return content;
  }

  async function callOpenAIImage({ prompt, size = "1536x1024" }) {
    const key = els.openaiKeyInput.value.trim();
    if (!key) throw new Error("Falta la API Key de OpenAI. Pégala en Inicio (ph1).");

    const resp = await fetch(OPENAI_IMG_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`
      },
      body: JSON.stringify({ model: "gpt-image-2", prompt, size, n: 1 })
    });

    if (!resp.ok) {
      const errBody = await resp.text();
      throw new Error(`HTTP ${resp.status}: ${errBody.slice(0, 220)}`);
    }

    const data = await resp.json();
    const imgItem = data?.data?.[0];
    const src = imgItem?.b64_json ? `data:image/png;base64,${imgItem.b64_json}` : imgItem?.url;
    if (!src) throw new Error("OpenAI no devolvió datos de imagen válidos.");
    return src;
  }

  /* ========================================================================
     LECTURA DEL FORMULARIO COMO OBJETO GUÍA
     ======================================================================== */
  const leerFormularioComoGuia = () => {
    const modalidad = els.fModalidad.value.trim().toLowerCase();
    const progCodigo = els.fProgramaCodigo.value.trim() || null;
    const progDenom = els.fProgramaDenom.value.trim();
    const duracionRaw = els.fDuracion.value.trim();
    const duracion = duracionRaw === "" ? null : Number(duracionRaw);

    const hayDatos = Boolean(modalidad || progCodigo || progDenom || duracionRaw || els.competenciasContainer.querySelector(".comp-card"));
    if (!hayDatos) return null;

    const proyecto = els.proyectoBlock.classList.contains("no-aplica")
      ? null
      : {
          nombre: els.fProyectoNombre.value.trim(),
          fase: els.fProyectoFase.value.trim(),
          actividad: els.fProyectoActividad.value.trim()
        };

    const competencias = [];
    els.competenciasContainer.querySelectorAll(".comp-card").forEach((card) => {
      const inputs = card.querySelectorAll(".form-grid input");
      const compDenomEl = card.querySelector(".form-grid textarea");
      const resultados = [];

      card.querySelectorAll(".rap-row").forEach((row) => {
        const rCod = row.querySelector("input")?.value.trim() || null;
        const rDesc = row.querySelector("textarea")?.value.trim() || "";
        if (rDesc) resultados.push({ codigo: rCod, descripcion: rDesc });
      });

      competencias.push({
        codigo: inputs[0]?.value.trim() || null,
        etiqueta: inputs[1]?.value.trim() || null,
        denominacion: compDenomEl?.value.trim() || "",
        resultados
      });
    });

    return {
      modalidad: modalidad || "complementaria",
      programa: { denominacion: progDenom, codigo: progCodigo },
      proyecto,
      duracion_horas: duracion,
      competencias
    };
  };

  /* ========================================================================
     ESCENARIOS (3.1 Y 3.4)
     ======================================================================== */
  const poblarEscenariosReflexion = ({ modalidad, programa, proyecto } = {}) => {
    const esTitulada = String(modalidad || "").toLowerCase() === "titulada";
    const foco = esTitulada && proyecto?.actividad ? proyecto.actividad : (programa?.denominacion || "el programa de formación");
    const corto = foco.length > 68 ? `${foco.slice(0, 68)}...` : foco;

    const titulos = [
      `Falla operativa inesperada en "${corto}"`,
      `Dilema de costos, eficiencia y normativa técnica`,
      `Riesgo de seguridad (SST) o impacto ambiental en campo`,
      `Escenario creativo aleatorio del sector`
    ];

    scenarioCards.forEach((card, i) => {
      card.disabled = false;
      card.classList.remove("active");
      const el = $(`scenTitle${i}`);
      if (el && titulos[i]) el.textContent = titulos[i];
    });
    setBadge(els.refBadge, "badge-titulada", "Escenarios listos");
  };

  const poblarEscenariosTransferencia = ({ modalidad, programa, proyecto } = {}) => {
    const esTitulada = String(modalidad || "").toLowerCase() === "titulada";
    const foco = esTitulada && proyecto?.actividad ? proyecto.actividad : (programa?.denominacion || "el programa de formación");
    const corto = foco.length > 72 ? `${foco.slice(0, 72)}...` : foco;

    const titulos = [
      `Delta técnico: ajuste de parámetros en "${corto}"`,
      `Cambio de configuración operativa en el caso base`,
      `Error calculado: diagnóstico y corrección en 4 horas`,
      `Variación creativa aleatoria (4 horas)`
    ];

    transScenarioCards.forEach((card, i) => {
      card.disabled = false;
      card.classList.remove("active");
      const el = $(`transScenTitle${i}`);
      if (el && titulos[i]) el.textContent = titulos[i];
    });
    setBadge(els.transBadge, "badge-titulada", "Escenarios listos");
  };

  /* ========================================================================
     SYSTEM PROMPTS
     ======================================================================== */
  const PROMPTS = {
    presentacion: [
      "Eres un experto en diseño curricular del SENA (Colombia).",
      "Debes redactar la sección '2. PRESENTACIÓN' de una Guía de Aprendizaje a partir del JSON suministrado.",
      "",
      "REGLAS OBLIGATORIAS:",
      "1. Redacta siempre en tratamiento de 'usted', con tono acogedor, motivador y profesional.",
      "2. Incluye: bienvenida al programa (o actividad de proyecto si es formación titulada), propósito de la guía, articulación de las competencias y resultados de aprendizaje, duración estimada e invitación a asumir el reto formativo con autonomía y responsabilidad.",
      "3. Entrega entre 2 y 3 párrafos bien cohesionados. No uses encabezados markdown ni comentarios fuera de la presentación."
    ].join("\n"),

    reflexion: [
      "Eres un experto en diseño curricular del SENA (Colombia).",
      "Debes diseñar la sección '3.1 ACTIVIDAD DE REFLEXIÓN INICIAL' a partir del JSON de la Guía de Aprendizaje y del escenario seleccionado.",
      "",
      "REGLAS OBLIGATORIAS:",
      "1. Redacta siempre en tratamiento de 'usted', con tono cercano, retador y profesional.",
      "2. La narrativa debe incluir apertura, contexto real del sector productivo en Colombia, un caso problémico concreto (con datos o cifras coherentes) y una pregunta detonante final.",
      "3. Incluye una pregunta orientadora por cada competencia registrada en el JSON.",
      "4. Responde ÚNICAMENTE con un objeto JSON válido (sin markdown ni texto extra) con exactamente estas claves:",
      '{ "narrativa": "...", "preguntas": "...", "ambiente": "...", "estrategias": "...", "materiales": "...", "duracion": "Ej. 2 horas presenciales" }'
    ].join("\n"),

    mapa: [
      "Eres un experto en diseño curricular y formación por proyectos del SENA (Colombia).",
      "Debes generar el bloque 3.2.1 SOCIALIZACIÓN DEL MAPA DE PROCESOS a partir del JSON de la Guía de Aprendizaje.",
      "",
      "REGLAS OBLIGATORIAS:",
      "1. Tratamiento de USTED (sin tutear) y terminología SENA (Aprendiz, Instructor, Actividad de Proyecto, Resultado de Aprendizaje).",
      "2. Si la modalidad es 'titulada', enfócate en la 'actividad' del Proyecto Formativo y deduce su producto o servicio integrador.",
      "3. Si la modalidad es 'complementaria', enfócate en el nombre del Programa de Formación y sus Resultados de Aprendizaje para inferir el producto o servicio.",
      "4. El texto de socialización debe ser UN párrafo conciso (60 a 95 palabras) que indique: (a) qué presentará el instructor, (b) el foco (actividad de proyecto o programa), (c) el recorrido desde la etapa inicial hasta el entregable final y (d) el propósito de construir una visión común sobre la ruta de aprendizaje.",
      "5. Diseña un mapa de procesos circular de EXACTAMENTE 6 etapas secuenciales con un núcleo central, un objetivo final y 3 pilares de valor.",
      "6. Responde ÚNICAMENTE con un objeto JSON válido (sin markdown ni texto extra) con estas claves exactas:",
      '{ "texto_socializacion": "string", "nucleo_central": "string (título corto en mayúsculas)", "etapas": [ { "numero": 1, "titulo": "string en mayúsculas", "puntos": ["punto breve 1", "punto breve 2", "punto breve 3"] } ], "objetivo_inferior": "string", "pilares": ["Pilar 1: descripción breve", "Pilar 2: descripción breve", "Pilar 3: descripción breve"] }'
    ].join("\n"),

    diagnostico: [
      "Eres un experto en diseño curricular del SENA (Colombia).",
      "Debes generar la sección '3.2.2 AUTODIAGNÓSTICO DE LOS APRENDICES' a partir del JSON de la Guía de Aprendizaje.",
      "",
      "REGLAS OBLIGATORIAS:",
      "1. Redacta siempre en tratamiento de 'usted', con tono cercano, reflexivo y profesional.",
      "2. 'intro' debe contener: recorrido guiado del mapa de procesos por parte del instructor, 5 preguntas metacognitivas numeradas (1 a 5) y una frase de transición hacia el cuestionario diagnóstico.",
      "3. 'preguntas' debe ser un arreglo de EXACTAMENTE 20 preguntas o conceptos cortos a evaluar (cubriendo competencias técnicas y transversales del JSON).",
      "4. Responde ÚNICAMENTE con un objeto JSON válido (sin markdown ni texto extra) con estas claves exactas:",
      '{ "intro": "string", "preguntas": ["pregunta 1", "... hasta 20"], "ambiente": "string", "estrategias": "string", "materiales": "string", "apoyo": "string", "duracion": "Ej. 2 horas presenciales" }'
    ].join("\n"),

    apropiacion: [
      "Eres un experto en diseño curricular del SENA (Colombia).",
      "Debes generar el roadmap de '3.3 ACTIVIDADES DE APROPIACIÓN DEL CONOCIMIENTO' (estructura 3x3: 9 actividades en total) a partir del JSON de la Guía de Aprendizaje.",
      "",
      "REGLAS OBLIGATORIAS:",
      "1. Redacta siempre en tratamiento de 'usted' y con verbos de desempeño activos.",
      "2. Divide en 3 fases progresivas:",
      "   - fase1 (3.3.1): Interprete... (3 actividades interpretativas: a, b, c con sus duraciones)",
      "   - fase2 (3.3.2): Argumente... (3 actividades argumentativas: a, b, c con sus duraciones)",
      "   - fase3 (3.3.3): Proponga... (3 actividades propositivas: a, b, c donde 'c' es la entrega del producto final esperado)",
      "3. Distribuye las horas de forma coherente con la duración total de la guía.",
      "4. Responde ÚNICAMENTE con un objeto JSON válido (sin markdown ni texto extra) con esta estructura exacta:",
      '{ "fase1": { "titulo": "3.3.1. Interprete ...", "a": "...", "aDur": "2 h", "b": "...", "bDur": "2 h", "c": "...", "cDur": "2 h" }, "fase2": { "titulo": "3.3.2. Argumente ...", "a": "...", "aDur": "3 h", "b": "...", "bDur": "3 h", "c": "...", "cDur": "2 h" }, "fase3": { "titulo": "3.3.3. Proponga ...", "a": "...", "aDur": "4 h", "b": "...", "bDur": "4 h", "c": "...", "cDur": "6 h" } }'
    ].join("\n"),

    transferencia: [
      "Eres un experto en diseño curricular del SENA (Colombia).",
      "Debes diseñar la sección '3.4 ACTIVIDAD DE TRANSFERENCIA DEL CONOCIMIENTO' como una prueba práctica ESTRICTAMENTE INDIVIDUAL de aproximadamente 4 horas presenciales.",
      "",
      "REGLAS OBLIGATORIAS:",
      "1. Redacta siempre en tratamiento de 'usted'.",
      "2. Plantea un reto tipo 'delta' (variación técnica, cambio de configuración o error calculado) basado en el Mapa de Procesos (3.2.1) y el producto de 3.3.3 c).",
      "3. Los pasos ('pasos') deben numerarse como 3.4. a), 3.4. b), 3.4. c)... siguiendo la sombra del mapa de procesos.",
      "4. Responde ÚNICAMENTE con un objeto JSON válido (sin markdown ni texto extra) con estas claves exactas:",
      '{ "contexto": "string", "pasos": "3.4. a) ...\\n3.4. b) ...\\n3.4. c) ...", "ambiente": "string", "estrategias": "Actividad | Técnica principal\\n...", "materiales": "string", "apoyo": "string", "evidencias": "ED - 1.1: ...", "instrumentos": "Lista de verificación ED - 1.1", "duracion": "4 horas presenciales" }'
    ].join("\n"),

    evidencias: [
      "Eres un experto en diseño curricular y evaluación del aprendizaje del SENA (Colombia).",
      "Debes generar la matriz de la sección '4. PLANTEAMIENTO DE EVIDENCIAS DE APRENDIZAJE' a partir del JSON de la Guía de Aprendizaje y, si están disponibles, de las actividades de apropiación (3.3.1, 3.3.2, 3.3.3), el producto esperado (3.3.3 c) y la actividad de transferencia (3.4).",
      "",
      "REGLAS OBLIGATORIAS:",
      "1. Incluye las 7 columnas oficiales SENA: 'fase', 'actividadProyecto', 'actividadAprendizaje', 'tipo', 'evidencia', 'criterios', 'instrumento'.",
      "2. Genera entre 6 y 9 filas cubriendo Conocimiento, Desempeño y Producto para los Resultados de Aprendizaje y competencias del JSON.",
      "3. Responde ÚNICAMENTE con un arreglo JSON válido (sin markdown ni texto extra) con objetos que tengan exactamente estas claves:",
      '[ { "fase": "...", "actividadProyecto": "...", "actividadAprendizaje": "...", "tipo": "Conocimiento | Desempeño | Producto", "evidencia": "EC - 1.1: ...", "criterios": "...", "instrumento": "Técnica: ... | Instrumento: ..." } ]'
    ].join("\n"),

    glosario: [
      "Eres un experto en diseño curricular del SENA (Colombia).",
      "Debes generar la sección 5. GLOSARIO DE TÉRMINOS a partir del JSON de la Guía de Aprendizaje.",
      "",
      "REGLAS OBLIGATORIAS:",
      "1. Entrega entre 25 y 30 términos técnicos clave relacionados con el programa, las competencias (técnica y transversales: matemáticas, ciencias, TIC, SST, ambiente) y la normativa aplicable.",
      "2. Ordenados estrictamente en ORDEN ALFABÉTICO según el término en español.",
      "3. Cada ítem debe tener exactamente 3 propiedades: 'es' (término en español), 'en' (equivalente en inglés) y 'def' (definición técnica clara y contextualizada).",
      "4. Responde ÚNICAMENTE con un arreglo JSON válido (sin markdown ni texto extra), ejemplo:",
      '[ { "es": "Término", "en": "Term", "def": "Definición..." } ]'
    ].join("\n"),

    bibliografia: [
      "Eres un experto en diseño curricular del SENA (Colombia).",
      "Debes generar la sección 6. REFERENTES BIBLIOGRÁFICOS (BIBLIOGRAFÍA / WEBGRAFÍA) en formato APA a partir del JSON de la Guía de Aprendizaje.",
      "",
      "REGLAS OBLIGATORIAS:",
      "1. Organiza las referencias en 4 categorías claras con viñetas (• ):",
      "   - Normatividad, Estándares Técnicos y Gestión (SST y Ambiental):",
      "   - Fundamentos Técnicos del Área de Formación:",
      "   - Ciencias Naturales y Modelamiento Matemático (si aplica a las competencias del JSON):",
      "   - Recursos Digitales y de Consulta (Webgrafía / Fabricantes / Documentación técnica):",
      "2. Incluye normativa colombiana real y pertinente (ej. Ley 1562 de 2012, Decreto 1072 de 2015, Resolución 0312 de 2019, Decreto 4741 de 2005, NTC aplicables) y libros/recursos reconocidos del sector.",
      "3. Entrega ÚNICAMENTE el texto final bien estructurado y listo para pegar en la Guía SENA, sin preámbulos ni comentarios extra."
    ].join("\n")
  };

  /* ========================================================================
     SECCIÓN 2: PRESENTACIÓN
     ======================================================================== */
  els.generatePresBtn.addEventListener("click", async () => {
    const guiaActual = leerFormularioComoGuia();
    if (!guiaActual) {
      mostrarEstadoCaja(els.presStatus, "error", "No hay datos de una Guía cargados. Sube un archivo JSON o usa un demo primero.");
      return;
    }

    els.generatePresBtn.disabled = true;
    els.generatePresText.innerHTML = `<span class="spinner"></span> Generando...`;
    setBadge(els.presBadge, "badge-complementaria", "Generando...");
    mostrarEstadoCaja(els.presStatus, "loading", `<span class="spinner"></span> Consultando a DeepSeek para redactar la presentación...`);

    try {
      const texto = await callDeepSeek({
        systemPrompt: PROMPTS.presentacion,
        userPrompt: `Redacta la sección 2. Presentación para esta Guía de Aprendizaje:\n\n${JSON.stringify(guiaActual, null, 2)}`,
        temperature: 0.5
      });

      els.fPresentacion.value = texto;
      autoAjustarTextarea(els.fPresentacion);
      setBadge(els.presBadge, "badge-titulada", "Presentación lista");
      mostrarEstadoCaja(els.presStatus, "ok", "Presentación generada correctamente.");
      poblarEscenariosReflexion(guiaActual);
    } catch (err) {
      setBadge(els.presBadge, "badge-na", "Error al generar");
      mostrarEstadoCaja(els.presStatus, "error", `No se pudo generar la presentación: ${err.message}.${corsHintMsg(err)}`);
    } finally {
      els.generatePresBtn.disabled = false;
      els.generatePresText.textContent = "Generar presentación";
    }
  });

  els.copyPresBtn.addEventListener("click", () => {
    const texto = els.fPresentacion.value.trim();
    if (!texto) {
      mostrarEstadoCaja(els.presStatus, "error", "No hay texto de presentación para copiar todavía.");
      return;
    }
    copiarTextoPlano(`2. PRESENTACIÓN\n\n${texto}`);
    mostrarEstadoCaja(els.presStatus, "ok", "Presentación copiada al portapapeles.");
  });

  els.fPresentacion.addEventListener("input", () => autoAjustarTextarea(els.fPresentacion));

  /* ========================================================================
     SECCIÓN 3.1: REFLEXIÓN INICIAL
     ======================================================================== */
  scenarioCards.forEach((card) => {
    card.addEventListener("click", async () => {
      const guiaActual = leerFormularioComoGuia();
      if (!guiaActual) {
        mostrarEstadoCaja(els.refStatus, "error", "No hay datos de una Guía cargados. Sube un archivo JSON o usa un demo primero.");
        return;
      }

      const idx = Number(card.getAttribute("data-scenario-index") || 0);
      const tituloEscenario = $(`scenTitle${idx}`)?.textContent?.trim() || `Escenario ${idx + 1}`;
      const esRandom = idx === 3;

      scenarioCards.forEach((c) => { c.classList.remove("active"); c.disabled = true; });
      card.classList.add("active");
      setBadge(els.refBadge, "badge-complementaria", "Generando...");
      mostrarEstadoCaja(els.refStatus, "loading", `<span class="spinner"></span> Generando reflexión inicial para: <strong>${tituloEscenario}</strong>...`);

      try {
        const indicacion = esRandom
          ? "Inventa un escenario creativo, realista y sorprendente del sector productivo asociado al programa."
          : `Usa este escenario como eje del caso problémico: "${tituloEscenario}".`;

        const raw = await callDeepSeek({
          systemPrompt: PROMPTS.reflexion,
          userPrompt: `${indicacion}\n\nDatos de la Guía de Aprendizaje:\n${JSON.stringify(guiaActual, null, 2)}`,
          temperature: esRandom ? 0.85 : 0.55
        });

        const parsed = JSON.parse(limpiarMarkdownJson(raw));
        els.fRefNarrativa.value = String(parsed.narrativa || "").trim();
        els.fRefPreguntas.value = String(parsed.preguntas || "").trim();
        els.fRefAmbiente.value = String(parsed.ambiente || "").trim();
        els.fRefEstrategias.value = String(parsed.estrategias || "").trim();
        els.fRefMateriales.value = String(parsed.materiales || "").trim();
        els.fRefDuracion.value = String(parsed.duracion || "2 horas presenciales").trim();

        [els.fRefNarrativa, els.fRefPreguntas, els.fRefAmbiente, els.fRefEstrategias, els.fRefMateriales].forEach(autoAjustarTextarea);
        setBadge(els.refBadge, "badge-titulada", "Reflexión lista");
        mostrarEstadoCaja(els.refStatus, "ok", "Actividad de Reflexión Inicial (3.1) generada correctamente.");
      } catch (err) {
        setBadge(els.refBadge, "badge-na", "Error al generar");
        mostrarEstadoCaja(els.refStatus, "error", `No se pudo generar la reflexión inicial: ${err.message}.${corsHintMsg(err)}`);
      } finally {
        scenarioCards.forEach((c) => { c.disabled = false; });
      }
    });
  });

  els.copyRefBtn.addEventListener("click", () => {
    const narrativa = els.fRefNarrativa.value.trim();
    if (!narrativa) {
      mostrarEstadoCaja(els.refStatus, "error", "No hay texto de Reflexión Inicial para copiar todavía.");
      return;
    }
    copiarTextoPlano([
      "3.1 ACTIVIDAD DE REFLEXIÓN INICIAL", "", narrativa, "",
      "Preguntas Orientadoras:", els.fRefPreguntas.value.trim(), "",
      `Ambiente Requerido: ${els.fRefAmbiente.value.trim()}`,
      `Estrategias o Técnicas Didácticas Activas: ${els.fRefEstrategias.value.trim()}`,
      `Materiales de Formación y Apoyo: ${els.fRefMateriales.value.trim()}`,
      `Duración: ${els.fRefDuracion.value.trim()}`
    ].join("\n"));
    mostrarEstadoCaja(els.refStatus, "ok", "Reflexión Inicial (3.1) copiada al portapapeles.");
  });

  /* ========================================================================
     SECCIÓN 4 (SUBPANEL 3.1): IMAGEN ILUSTRATIVA OPENAI
     ======================================================================== */
  els.suggestImgPromptBtn.addEventListener("click", async () => {
    const narrativa = els.fRefNarrativa.value.trim();
    if (!narrativa) {
      mostrarEstadoCaja(els.imgStatus, "error", "Primero genera o escribe el texto en 'Narrativa y Situación Problémica (editable)' de la sección 3.1.");
      return;
    }

    const estilo = els.fImgStyle.value === "escena"
      ? "escena ilustrativa realista y limpia, SIN texto incrustado"
      : "infografía técnica moderna y profesional, con etiquetas cortas y cifras clave en español";

    if (!els.apiKeyInput.value.trim()) {
      els.fImgPrompt.value = `Ilustración estilo ${estilo}, estilo editorial educativo SENA, paleta verde institucional (#39a900), azul tecnológico y fondo claro, representando esta situación técnica: ${narrativa.slice(0, 600)}`;
      autoAjustarTextarea(els.fImgPrompt);
      setBadge(els.imgBadge, "badge-titulada", "Prompt sugerido");
      mostrarEstadoCaja(els.imgStatus, "ok", "Prompt base creado a partir de la Narrativa 3.1 (sin API Key de DeepSeek).");
      return;
    }

    els.suggestImgPromptBtn.disabled = true;
    setBadge(els.imgBadge, "badge-complementaria", "Sugiriendo...");
    mostrarEstadoCaja(els.imgStatus, "loading", `<span class="spinner"></span> Optimizando el prompt visual con DeepSeek...`);

    try {
      const promptSugerido = await callDeepSeek({
        systemPrompt: `Eres un director de arte experto en prompts para generación de imágenes educativas. Convierte la narrativa técnica en UN solo prompt visual claro y detallado (en español) para OpenAI, con estilo: ${estilo}. No incluyas explicaciones extra ni comillas.`,
        userPrompt: narrativa,
        temperature: 0.6
      });
      els.fImgPrompt.value = promptSugerido;
      autoAjustarTextarea(els.fImgPrompt);
      setBadge(els.imgBadge, "badge-titulada", "Prompt listo");
      mostrarEstadoCaja(els.imgStatus, "ok", "Prompt sugerido correctamente desde la Narrativa 3.1.");
    } catch (err) {
      setBadge(els.imgBadge, "badge-na", "Error");
      mostrarEstadoCaja(els.imgStatus, "error", `No se pudo sugerir el prompt: ${err.message}`);
    } finally {
      els.suggestImgPromptBtn.disabled = false;
    }
  });

  els.generateImgBtn.addEventListener("click", async () => {
    let prompt = els.fImgPrompt.value.trim();
    if (!prompt) {
      const narrativa = els.fRefNarrativa.value.trim();
      if (!narrativa) {
        mostrarEstadoCaja(els.imgStatus, "error", "Primero genera o escribe el texto en 'Narrativa y Situación Problémica (editable)' de la sección 3.1.");
        return;
      }
      const estilo = els.fImgStyle.value === "escena"
        ? "escena ilustrativa realista y limpia, SIN texto incrustado"
        : "infografía técnica moderna y profesional, con etiquetas cortas y cifras clave en español";
      prompt = `Ilustración estilo ${estilo}, estilo editorial educativo SENA, paleta verde institucional (#39a900), azul tecnológico y fondo claro, representando esta situación técnica: ${narrativa.slice(0, 600)}`;
      els.fImgPrompt.value = prompt;
      autoAjustarTextarea(els.fImgPrompt);
    }

    const size = els.fImgSize.value || "1536x1024";
    els.generateImgBtn.disabled = true;
    els.generateImgText.innerHTML = `<span class="spinner"></span> Generando...`;
    setBadge(els.imgBadge, "badge-complementaria", "Generando...");
    mostrarEstadoCaja(els.imgStatus, "loading", `<span class="spinner"></span> Generando imagen con OpenAI (${size})...`);

    try {
      const src = await callOpenAIImage({ prompt, size });
      els.imgPreview.src = src;
      els.imgPreview.classList.add("visible");
      els.imgPlaceholderText.style.display = "none";
      els.downloadImgBtn.href = src;
      els.downloadImgBtn.style.display = "inline-flex";
      setBadge(els.imgBadge, "badge-titulada", "Imagen lista");
      mostrarEstadoCaja(els.imgStatus, "ok", "Imagen ilustrativa generada correctamente con OpenAI.");
    } catch (err) {
      setBadge(els.imgBadge, "badge-na", "Error al generar");
      mostrarEstadoCaja(els.imgStatus, "error", `No se pudo generar la imagen: ${err.message}.${corsHintMsg(err)}`);
    } finally {
      els.generateImgBtn.disabled = false;
      els.generateImgText.textContent = "Generar imagen";
    }
  });

  /* ========================================================================
     SECCIÓN 3.2.1: MAPA DE PROCESOS
     ======================================================================== */
  const construirPromptMapaDesdeJson = (parsed, programaDenom) => {
    const etapas = Array.isArray(parsed.etapas) ? parsed.etapas : [];
    const etapasTexto = etapas.map((et, i) => {
      const num = et.numero || i + 1;
      const pts = Array.isArray(et.puntos) ? et.puntos.join("; ") : "";
      return `${num}. ${et.titulo || "ETAPA " + num}: ${pts}`;
    }).join("\n");
    const pilaresTexto = Array.isArray(parsed.pilares) ? parsed.pilares.join(" | ") : "Confiabilidad | Calidad | Sostenibilidad";

    return `Infografía técnica educativa en español, formato horizontal tipo póster de mapa de procesos de ingeniería para el programa "${programaDenom}", estilo ilustración editorial limpia con diagramas técnicos, iconos vectoriales nítidos y tarjetas de colores pastel sobrios sobre fondo claro.

Estructura visual obligatoria (flujo circular en 6 etapas en sentido horario conectadas con flechas oscuras):
- NÚCLEO CENTRAL: "${parsed.nucleo_central || "PROCESO TÉCNICO BASADO EN EVIDENCIA"}" dentro de un círculo central rodeado de iconos de proceso y una ilustración técnica principal.
- 6 BLOQUES NUMERADOS (3 arriba: 1, 2, 3; 3 abajo en sentido horario: 4, 5, 6):
${etapasTexto}
- FRANJA INFERIOR OSCURA (azul marino):
  * OBJETIVO: "${parsed.objetivo_inferior || "Tomar decisiones técnicas informadas asegurando calidad, seguridad y sostenibilidad."}"
  * 3 PILARES CON ICONOS A LA DERECHA: ${pilaresTexto}.

Tipografía sans-serif muy legible, encabezados de bloque con numeración destacada en círculo, micro-ilustraciones coherentes con cada etapa (tablas, gráficas, equipos, EPP, documentos), diseño equilibrado y profesional, sin marcas de agua.`;
  };

  els.generateMapaTextBtn?.addEventListener("click", async () => {
    const guiaActual = leerFormularioComoGuia();
    if (!guiaActual) {
      mostrarEstadoCaja(els.mapaTextStatus, "error", "No hay datos de una Guía cargados. Sube un archivo JSON o usa un demo primero.");
      return;
    }

    els.generateMapaTextBtn.disabled = true;
    els.generateMapaTextLabel.innerHTML = `<span class="spinner"></span> Generando...`;
    setBadge(els.mapaBadge, "badge-complementaria", "Generando 3.2.1...");
    mostrarEstadoCaja(els.mapaTextStatus, "loading", `<span class="spinner"></span> Consultando a DeepSeek para redactar 3.2.1 y diseñar las 6 etapas...`);

    try {
      const raw = await callDeepSeek({
        systemPrompt: PROMPTS.mapa,
        userPrompt: `Genera el bloque 3.2.1 Socialización del mapa de procesos para esta guía:\n\n${JSON.stringify(guiaActual, null, 2)}`,
        temperature: 0.45
      });

      let parsed;
      try {
        parsed = JSON.parse(limpiarMarkdownJson(raw));
      } catch {
        parsed = { texto_socializacion: raw, nucleo_central: "PROCESO TÉCNICO BASADO EN EVIDENCIA", etapas: [], objetivo_inferior: "", pilares: ["Confiabilidad", "Calidad", "Sostenibilidad"] };
      }

      els.fMapaTexto.value = parsed.texto_socializacion || raw;
      els.fMapaImgPrompt.value = construirPromptMapaDesdeJson(parsed, guiaActual.programa.denominacion || "Formación SENA");
      autoAjustarTextarea(els.fMapaTexto);
      autoAjustarTextarea(els.fMapaImgPrompt);
      setBadge(els.mapaBadge, "badge-titulada", "3.2.1 listo");
      mostrarEstadoCaja(els.mapaTextStatus, "ok", "Texto de 3.2.1 y prompt del mapa de procesos generados.");
    } catch (err) {
      setBadge(els.mapaBadge, "badge-na", "Error al generar");
      mostrarEstadoCaja(els.mapaTextStatus, "error", `No se pudo generar 3.2.1: ${err.message}.${corsHintMsg(err)}`);
    } finally {
      els.generateMapaTextBtn.disabled = false;
      els.generateMapaTextLabel.textContent = "Generar 3.2.1 (Texto + Prompt)";
    }
  });

  els.copyMapaTextBtn?.addEventListener("click", () => {
    const texto = els.fMapaTexto.value.trim();
    if (!texto) {
      mostrarEstadoCaja(els.mapaTextStatus, "error", "No hay texto de 3.2.1 para copiar todavía.");
      return;
    }
    copiarTextoPlano(`3.2.1. Socialización del mapa de procesos\n${texto}`);
    mostrarEstadoCaja(els.mapaTextStatus, "ok", "Texto de 3.2.1 copiado al portapapeles.");
  });

  els.generateMapaImgBtn?.addEventListener("click", async () => {
    const prompt = els.fMapaImgPrompt.value.trim();
    if (!prompt) {
      mostrarEstadoCaja(els.mapaImgStatus, "error", "No hay prompt para el mapa de procesos. Pulsa primero 'Generar 3.2.1 (Texto + Prompt)'.");
      els.fMapaImgPrompt.focus();
      return;
    }

    els.generateMapaImgBtn.disabled = true;
    els.generateMapaImgLabel.innerHTML = `<span class="spinner"></span> Generando...`;
    mostrarEstadoCaja(els.mapaImgStatus, "loading", `<span class="spinner"></span> Generando infografía del mapa de procesos con OpenAI...`);

    try {
      const imgSrc = await callOpenAIImage({ prompt, size: els.fMapaImgSize.value || "1536x1024" });
      els.mapaImgPreview.src = imgSrc;
      els.mapaImgPreview.classList.add("visible");
      els.mapaImgPlaceholderText.style.display = "none";
      els.downloadMapaImgBtn.href = imgSrc;
      els.downloadMapaImgBtn.style.display = "inline-flex";
      mostrarEstadoCaja(els.mapaImgStatus, "ok", "Mapa de procesos generado correctamente con OpenAI.");
    } catch (err) {
      mostrarEstadoCaja(els.mapaImgStatus, "error", `No se pudo generar el mapa de procesos: ${err.message}.${corsHintMsg(err)}`);
    } finally {
      els.generateMapaImgBtn.disabled = false;
      els.generateMapaImgLabel.textContent = "Generar mapa de procesos";
    }
  });

  els.fMapaTexto?.addEventListener("input", () => autoAjustarTextarea(els.fMapaTexto));
  els.fMapaImgPrompt?.addEventListener("input", () => autoAjustarTextarea(els.fMapaImgPrompt));

  /* ========================================================================
     SECCIÓN 3.2.2: AUTODIAGNÓSTICO
     ======================================================================== */
  const renderizarTablaDiagnostico = (preguntas) => {
    els.diagTableBody.innerHTML = "";
    const lista = Array.isArray(preguntas) ? preguntas : [];
    if (lista.length === 0) {
      els.diagTableBody.innerHTML = `<tr><td colspan="6" style="padding: 18px; color: var(--text-secondary);">No se generaron preguntas. Intenta nuevamente con <strong>Generar 3.2.2</strong>.</td></tr>`;
      return;
    }

    lista.forEach((preg, idx) => {
      const tr = document.createElement("tr");
      const tdNum = document.createElement("td");
      tdNum.textContent = String(idx + 1);

      const tdPreg = document.createElement("td");
      const input = document.createElement("input");
      input.type = "text";
      input.className = "diag-q-input";
      input.value = String(preg || "").trim();
      tdPreg.appendChild(input);

      tr.append(tdNum, tdPreg);
      for (let i = 0; i < 4; i++) {
        const tdLvl = document.createElement("td");
        tdLvl.className = "diag-level";
        tdLvl.textContent = "[   ]";
        tr.appendChild(tdLvl);
      }
      els.diagTableBody.appendChild(tr);
    });
  };

  els.generateDiagBtn?.addEventListener("click", async () => {
    const guiaActual = leerFormularioComoGuia();
    if (!guiaActual) {
      mostrarEstadoCaja(els.diagStatus, "error", "No hay datos de una Guía cargados. Sube un archivo JSON o usa un demo primero.");
      return;
    }

    els.generateDiagBtn.disabled = true;
    els.generateDiagLabel.innerHTML = `<span class="spinner"></span> Generando...`;
    setBadge(els.diagBadge, "badge-complementaria", "Generando...");
    mostrarEstadoCaja(els.diagStatus, "loading", `<span class="spinner"></span> Consultando a DeepSeek para generar las 20 preguntas...`);

    try {
      const raw = await callDeepSeek({
        systemPrompt: PROMPTS.diagnostico,
        userPrompt: `Genera el bloque 3.2.2 Autodiagnóstico de los aprendices para esta guía:\n\n${JSON.stringify(guiaActual, null, 2)}`,
        temperature: 0.45
      });

      const parsed = JSON.parse(limpiarMarkdownJson(raw));
      els.fDiagIntro.value = String(parsed.intro || "").trim();
      els.fDiagAmbiente.value = String(parsed.ambiente || "").trim();
      els.fDiagEstrategias.value = String(parsed.estrategias || "").trim();
      els.fDiagMateriales.value = String(parsed.materiales || "").trim();
      els.fDiagApoyo.value = String(parsed.apoyo || "").trim();
      els.fDiagDuracion.value = String(parsed.duracion || "2 horas presenciales").trim();
      renderizarTablaDiagnostico(parsed.preguntas);

      [els.fDiagIntro, els.fDiagAmbiente, els.fDiagEstrategias, els.fDiagMateriales, els.fDiagApoyo].forEach(autoAjustarTextarea);
      setBadge(els.diagBadge, "badge-titulada", `${Array.isArray(parsed.preguntas) ? parsed.preguntas.length : 0} preguntas`);
      mostrarEstadoCaja(els.diagStatus, "ok", "Autodiagnóstico (3.2.2) generado correctamente.");
    } catch (err) {
      setBadge(els.diagBadge, "badge-na", "Error al generar");
      mostrarEstadoCaja(els.diagStatus, "error", `No se pudo generar 3.2.2: ${err.message}.${corsHintMsg(err)}`);
    } finally {
      els.generateDiagBtn.disabled = false;
      els.generateDiagLabel.textContent = "Generar 3.2.2";
    }
  });

  const obtenerTsvDiagnostico = () => {
    const lines = Array.from(els.diagTableBody.querySelectorAll("tr"))
      .map((tr) => {
        const num = tr.querySelector("td")?.textContent?.trim();
        const qInput = tr.querySelector("input");
        return qInput ? `${num}\t${qInput.value.trim()}\t\t\t\t` : "";
      })
      .filter(Boolean);
    return lines.length > 0 ? ["N.°\tPregunta / Concepto a evaluar\tNinguno\tBajo\tMedio\tAlto", ...lines].join("\n") : "";
  };

  els.copyDiagTableBtn?.addEventListener("click", () => {
    const tsv = obtenerTsvDiagnostico();
    if (!tsv) {
      mostrarEstadoCaja(els.diagStatus, "error", "No hay preguntas en la tabla para copiar todavía.");
      return;
    }
    copiarTextoPlano(tsv);
    mostrarEstadoCaja(els.diagStatus, "ok", "Tabla de autodiagnóstico copiada (lista para pegar en Word o Excel).");
  });

  els.copyDiagAllBtn?.addEventListener("click", () => {
    const intro = els.fDiagIntro.value.trim();
    const tsv = obtenerTsvDiagnostico();
    if (!intro && !tsv) {
      mostrarEstadoCaja(els.diagStatus, "error", "No hay contenido de 3.2.2 para copiar todavía.");
      return;
    }
    copiarTextoPlano([
      "3.2.2. AUTODIAGNÓSTICO DE LOS APRENDICES", "", intro, "", tsv, "",
      `Ambiente Requerido: ${els.fDiagAmbiente.value.trim()}`,
      `Estrategias o Técnicas Didácticas Activas: ${els.fDiagEstrategias.value.trim()}`,
      `Materiales de Formación: ${els.fDiagMateriales.value.trim()}`,
      `Material de Apoyo: ${els.fDiagApoyo.value.trim()}`,
      `Duración: ${els.fDiagDuracion.value.trim()}`
    ].join("\n"));
    mostrarEstadoCaja(els.diagStatus, "ok", "Todo el bloque 3.2.2 copiado al portapapeles.");
  });

  /* ========================================================================
     SECCIÓN 3.3: APROPIACIÓN (ROADMAP 3x3)
     ======================================================================== */
  els.generateApropBtn?.addEventListener("click", async () => {
    const guiaActual = leerFormularioComoGuia();
    if (!guiaActual) {
      mostrarEstadoCaja(els.apropStatus, "error", "No hay datos de una Guía cargados. Sube un archivo JSON o usa un demo primero.");
      return;
    }

    els.generateApropBtn.disabled = true;
    els.generateApropLabel.innerHTML = `<span class="spinner"></span> Generando...`;
    setBadge(els.apropBadge, "badge-complementaria", "Generando...");
    mostrarEstadoCaja(els.apropStatus, "loading", `<span class="spinner"></span> Consultando a DeepSeek para construir el Roadmap 3.3 (3×3)...`);

    try {
      const raw = await callDeepSeek({
        systemPrompt: PROMPTS.apropiacion,
        userPrompt: `Genera el Roadmap 3.3 (Apropiación del Conocimiento) para esta guía:\n\n${JSON.stringify(guiaActual, null, 2)}`,
        temperature: 0.5
      });

      const parsed = JSON.parse(limpiarMarkdownJson(raw));
      [1, 2, 3].forEach((n) => {
        const f = parsed[`fase${n}`] || {};
        els[`fAprop${n}Titulo`].value = String(f.titulo || "").trim();
        ["a", "b", "c"].forEach((k) => {
          els[`fAprop${n}${k}`].value = String(f[k] || "").trim();
          els[`fAprop${n}${k}Dur`].value = String(f[`${k}Dur`] || "").trim();
          autoAjustarTextarea(els[`fAprop${n}${k}`]);
        });
      });

      setBadge(els.apropBadge, "badge-titulada", "Roadmap 3.3 listo");
      mostrarEstadoCaja(els.apropStatus, "ok", "Roadmap 3.3 (Apropiación del Conocimiento) generado correctamente.");
    } catch (err) {
      setBadge(els.apropBadge, "badge-na", "Error al generar");
      mostrarEstadoCaja(els.apropStatus, "error", `No se pudo generar el Roadmap 3.3: ${err.message}.${corsHintMsg(err)}`);
    } finally {
      els.generateApropBtn.disabled = false;
      els.generateApropLabel.textContent = "Generar Roadmap 3.3";
    }
  });

  els.copyApropBtn?.addEventListener("click", () => {
    const hayContenido = els.fAprop1a.value.trim() || els.fAprop2a.value.trim() || els.fAprop3c.value.trim();
    if (!hayContenido) {
      mostrarEstadoCaja(els.apropStatus, "error", "No hay actividades en 3.3 para copiar todavía.");
      return;
    }
    copiarTextoPlano([
      "3.3 ACTIVIDADES DE APROPIACIÓN DEL CONOCIMIENTO", "",
      els.fAprop1Titulo.value.trim(),
      `  a) (${els.fAprop1aDur.value.trim()}) ${els.fAprop1a.value.trim()}`,
      `  b) (${els.fAprop1bDur.value.trim()}) ${els.fAprop1b.value.trim()}`,
      `  c) (${els.fAprop1cDur.value.trim()}) ${els.fAprop1c.value.trim()}`, "",
      els.fAprop2Titulo.value.trim(),
      `  a) (${els.fAprop2aDur.value.trim()}) ${els.fAprop2a.value.trim()}`,
      `  b) (${els.fAprop2bDur.value.trim()}) ${els.fAprop2b.value.trim()}`,
      `  c) (${els.fAprop2cDur.value.trim()}) ${els.fAprop2c.value.trim()}`, "",
      els.fAprop3Titulo.value.trim(),
      `  a) (${els.fAprop3aDur.value.trim()}) ${els.fAprop3a.value.trim()}`,
      `  b) (${els.fAprop3bDur.value.trim()}) ${els.fAprop3b.value.trim()}`,
      `  c) [Producto esperado] (${els.fAprop3cDur.value.trim()}) ${els.fAprop3c.value.trim()}`
    ].join("\n"));
    mostrarEstadoCaja(els.apropStatus, "ok", "Roadmap 3.3 copiado al portapapeles.");
  });

  /* ========================================================================
     SECCIÓN 3.4: TRANSFERENCIA (INDIVIDUAL, 4 HORAS)
     ======================================================================== */
  transScenarioCards.forEach((card) => {
    card.addEventListener("click", async () => {
      const guiaActual = leerFormularioComoGuia();
      if (!guiaActual) {
        mostrarEstadoCaja(els.transStatus, "error", "No hay datos de una Guía cargados. Sube un archivo JSON o usa un demo primero.");
        return;
      }

      const idx = Number(card.getAttribute("data-trans-index") || 0);
      const tituloEscenario = $(`transScenTitle${idx}`)?.textContent?.trim() || `Escenario ${idx + 1}`;
      const esRandom = idx === 3;

      transScenarioCards.forEach((c) => { c.classList.remove("active"); c.disabled = true; });
      card.classList.add("active");
      setBadge(els.transBadge, "badge-complementaria", "Generando...");
      mostrarEstadoCaja(els.transStatus, "loading", `<span class="spinner"></span> Generando actividad individual (3.4) para: <strong>${tituloEscenario}</strong>...`);

      try {
        const indicacion = esRandom
          ? "Inventa una variación creativa, realista y retadora para evaluar individualmente en 4 horas."
          : `Usa este enfoque de reto individual (4 horas): "${tituloEscenario}".`;

        const mapaTexto = els.fMapaTexto?.value.trim() || "";
        const prod33c = els.fAprop3c?.value.trim() || "";
        const contextoExtra = [
          mapaTexto ? `Resumen del Mapa de Procesos (3.2.1):\n${mapaTexto}` : "",
          prod33c ? `Producto esperado en 3.3.3 c):\n${prod33c}` : ""
        ].filter(Boolean).join("\n\n");

        const raw = await callDeepSeek({
          systemPrompt: PROMPTS.transferencia,
          userPrompt: `${indicacion}\n\n${contextoExtra ? contextoExtra + "\n\n" : ""}Datos de la Guía de Aprendizaje:\n${JSON.stringify(guiaActual, null, 2)}`,
          temperature: esRandom ? 0.85 : 0.5
        });

        const parsed = JSON.parse(limpiarMarkdownJson(raw));
        els.fTransContexto.value = String(parsed.contexto || "").trim();
        els.fTransPasos.value = String(parsed.pasos || "").trim();
        els.fTransAmbiente.value = String(parsed.ambiente || "").trim();
        els.fTransEstrategias.value = String(parsed.estrategias || "").trim();
        els.fTransMateriales.value = String(parsed.materiales || "").trim();
        els.fTransApoyo.value = String(parsed.apoyo || "").trim();
        els.fTransEvidencias.value = String(parsed.evidencias || "").trim();
        els.fTransInstrumentos.value = String(parsed.instrumentos || "").trim();
        els.fTransDuracion.value = String(parsed.duracion || "4 horas presenciales").trim();

        [els.fTransContexto, els.fTransPasos, els.fTransAmbiente, els.fTransEstrategias, els.fTransMateriales, els.fTransApoyo].forEach(autoAjustarTextarea);
        setBadge(els.transBadge, "badge-titulada", "Transferencia lista");
        mostrarEstadoCaja(els.transStatus, "ok", "Actividad de Transferencia del Conocimiento (3.4) generada correctamente.");
      } catch (err) {
        setBadge(els.transBadge, "badge-na", "Error al generar");
        mostrarEstadoCaja(els.transStatus, "error", `No se pudo generar 3.4: ${err.message}.${corsHintMsg(err)}`);
      } finally {
        transScenarioCards.forEach((c) => { c.disabled = false; });
      }
    });
  });

  els.copyTransBtn?.addEventListener("click", () => {
    const contexto = els.fTransContexto.value.trim();
    if (!contexto && !els.fTransPasos.value.trim()) {
      mostrarEstadoCaja(els.transStatus, "error", "No hay contenido de 3.4 para copiar todavía.");
      return;
    }
    copiarTextoPlano([
      "3.4 ACTIVIDAD DE TRANSFERENCIA DEL CONOCIMIENTO (INDIVIDUAL)", "", contexto, "", els.fTransPasos.value.trim(), "",
      `Ambiente Requerido: ${els.fTransAmbiente.value.trim()}`,
      `Estrategias o Técnicas Didácticas Activas:\n${els.fTransEstrategias.value.trim()}`,
      `Materiales de Formación: ${els.fTransMateriales.value.trim()}`,
      `Material de Apoyo: ${els.fTransApoyo.value.trim()}`,
      `Evidencias de Aprendizaje: ${els.fTransEvidencias.value.trim()}`,
      `Instrumentos de Evaluación: ${els.fTransInstrumentos.value.trim()}`,
      `Duración: ${els.fTransDuracion.value.trim()}`
    ].join("\n"));
    mostrarEstadoCaja(els.transStatus, "ok", "Actividad de Transferencia (3.4) copiada al portapapeles.");
  });

  /* ========================================================================
     SECCIÓN 4: MATRIZ DE EVIDENCIAS
     ======================================================================== */
  const renderizarTablaEvidencias = (items) => {
    els.evidTableBody.innerHTML = "";
    const lista = Array.isArray(items) ? items : [];
    if (lista.length === 0) {
      els.evidTableBody.innerHTML = `<tr><td colspan="7" style="padding: 18px; color: var(--text-secondary);">No se generaron evidencias. Intenta nuevamente con <strong>Generar Evidencias</strong>.</td></tr>`;
      return;
    }

    const autoAreas = [];
    const makeCellInput = (val, center = false, bold = false) => {
      const td = document.createElement("td");
      td.style.textAlign = center ? "center" : "left";
      const inp = document.createElement("input");
      inp.type = "text";
      inp.className = "diag-q-input";
      if (center) inp.style.textAlign = "center";
      if (bold) inp.style.fontWeight = "700";
      inp.value = String(val || "").trim();
      td.appendChild(inp);
      return td;
    };
    const makeCellTextarea = (val) => {
      const td = document.createElement("td");
      td.style.textAlign = "left";
      const ta = document.createElement("textarea");
      ta.className = "diag-q-input";
      ta.rows = 3;
      ta.style.minHeight = "56px";
      ta.value = String(val || "").trim();
      ta.addEventListener("input", () => autoAjustarTextarea(ta));
      td.appendChild(ta);
      autoAreas.push(ta);
      return td;
    };

    lista.forEach((item) => {
      const tr = document.createElement("tr");
      tr.append(
        makeCellInput(item?.fase || "No aplica", true, false),
        makeCellTextarea(item?.actividadProyecto || "No aplica"),
        makeCellTextarea(item?.actividadAprendizaje || ""),
        makeCellInput(item?.tipo || "Evidencia", true, true),
        makeCellTextarea(item?.evidencia),
        makeCellTextarea(item?.criterios),
        makeCellTextarea(item?.instrumento)
      );
      els.evidTableBody.appendChild(tr);
    });
    requestAnimationFrame(() => autoAreas.forEach(autoAjustarTextarea));
  };

  els.generateEvidBtn.addEventListener("click", async () => {
    const guiaActual = leerFormularioComoGuia();
    if (!guiaActual) {
      mostrarEstadoCaja(els.evidStatus, "error", "No hay datos de una Guía cargados. Sube un archivo JSON o usa un demo primero.");
      return;
    }

    const contextoExtra = [
      els.fAprop3c.value.trim() ? `Producto esperado (3.3.3 c):\n${els.fAprop3c.value.trim()}` : "",
      els.fTransEvidencias.value.trim() ? `Evidencia de transferencia (3.4):\n${els.fTransEvidencias.value.trim()}` : "",
      els.fTransInstrumentos.value.trim() ? `Instrumento de transferencia (3.4):\n${els.fTransInstrumentos.value.trim()}` : ""
    ].filter(Boolean).join("\n\n");

    els.generateEvidBtn.disabled = true;
    els.generateEvidLabel.innerHTML = `<span class="spinner"></span> Generando...`;
    setBadge(els.evidBadge, "badge-complementaria", "Generando...");
    mostrarEstadoCaja(els.evidStatus, "loading", `<span class="spinner"></span> Consultando a DeepSeek para construir la matriz de evidencias...`);

    try {
      const raw = await callDeepSeek({
        systemPrompt: PROMPTS.evidencias,
        userPrompt: `Genera la matriz 4. Planteamiento de Evidencias de Aprendizaje para esta guía:\n\n${contextoExtra ? contextoExtra + "\n\n" : ""}${JSON.stringify(guiaActual, null, 2)}`,
        temperature: 0.4
      });
      const parsed = JSON.parse(limpiarMarkdownJson(raw));
      renderizarTablaEvidencias(parsed);
      setBadge(els.evidBadge, "badge-titulada", `${Array.isArray(parsed) ? parsed.length : 0} evidencias`);
      mostrarEstadoCaja(els.evidStatus, "ok", "Matriz de evidencias de aprendizaje generada correctamente.");
    } catch (err) {
      setBadge(els.evidBadge, "badge-na", "Error al generar");
      mostrarEstadoCaja(els.evidStatus, "error", `No se pudo generar la matriz de evidencias: ${err.message}.${corsHintMsg(err)}`);
    } finally {
      els.generateEvidBtn.disabled = false;
      els.generateEvidLabel.textContent = "Generar Evidencias";
    }
  });

  els.copyEvidBtn.addEventListener("click", () => {
    const lines = Array.from(els.evidTableBody.querySelectorAll("tr"))
      .map((tr) => {
        const fields = tr.querySelectorAll("input, textarea");
        if (fields.length < 7) return "";
        const vals = Array.from(fields).map((f) => f.value.trim().replace(/\r?\n/g, " "));
        return vals.some(Boolean) ? vals.join("\t") : "";
      })
      .filter(Boolean);

    if (lines.length === 0) {
      mostrarEstadoCaja(els.evidStatus, "error", "No hay evidencias en la tabla para copiar todavía.");
      return;
    }
    copiarTextoPlano([
      "Fase del proyecto formativo\tActividad del proyecto formativo\tActividad de Aprendizaje\tTipo\tEvidencia de Aprendizaje\tCriterios de Evaluación\tTécnicas e Instrumentos de Evaluación",
      ...lines
    ].join("\n"));
    mostrarEstadoCaja(els.evidStatus, "ok", "Matriz de evidencias (7 columnas) copiada (lista para pegar en Word o Excel).");
  });

  /* ========================================================================
     SECCIÓN 5: GLOSARIO
     ======================================================================== */
  const renderizarTablaGlosario = (items) => {
    els.glosTableBody.innerHTML = "";
    const lista = Array.isArray(items) ? items : [];
    if (lista.length === 0) {
      els.glosTableBody.innerHTML = `<tr><td colspan="3" style="padding: 18px; color: var(--text-secondary);">No se generaron términos. Intenta nuevamente con <strong>Generar Glosario</strong>.</td></tr>`;
      return;
    }

    lista.forEach((item) => {
      const tr = document.createElement("tr");
      const tdEs = document.createElement("td");
      tdEs.style.textAlign = "left";
      tdEs.style.fontWeight = "600";
      const iEs = document.createElement("input");
      iEs.type = "text";
      iEs.className = "diag-q-input";
      iEs.style.fontWeight = "600";
      iEs.value = String(item?.es || "").trim();
      tdEs.appendChild(iEs);

      const tdEn = document.createElement("td");
      tdEn.style.textAlign = "left";
      const iEn = document.createElement("input");
      iEn.type = "text";
      iEn.className = "diag-q-input";
      iEn.value = String(item?.en || "").trim();
      tdEn.appendChild(iEn);

      const tdDef = document.createElement("td");
      tdDef.style.textAlign = "left";
      const tDef = document.createElement("textarea");
      tDef.className = "diag-q-input";
      tDef.rows = 2;
      tDef.style.minHeight = "44px";
      tDef.value = String(item?.def || "").trim();
      tDef.addEventListener("input", () => autoAjustarTextarea(tDef));
      tdDef.appendChild(tDef);

      tr.append(tdEs, tdEn, tdDef);
      els.glosTableBody.appendChild(tr);
      requestAnimationFrame(() => autoAjustarTextarea(tDef));
    });
  };

  els.generateGlosBtn.addEventListener("click", async () => {
    const guiaActual = leerFormularioComoGuia();
    if (!guiaActual) {
      mostrarEstadoCaja(els.glosStatus, "error", "No hay datos de una Guía cargados. Sube un archivo JSON o usa un demo primero.");
      return;
    }

    els.generateGlosBtn.disabled = true;
    els.generateGlosLabel.innerHTML = `<span class="spinner"></span> Generando...`;
    setBadge(els.glosBadge, "badge-complementaria", "Generando...");
    mostrarEstadoCaja(els.glosStatus, "loading", `<span class="spinner"></span> Consultando a DeepSeek para construir el glosario bilingüe...`);

    try {
      const raw = await callDeepSeek({
        systemPrompt: PROMPTS.glosario,
        userPrompt: `Genera el glosario de términos en orden alfabético para esta guía:\n\n${JSON.stringify(guiaActual, null, 2)}`,
        temperature: 0.4
      });
      const parsed = JSON.parse(limpiarMarkdownJson(raw));
      renderizarTablaGlosario(parsed);
      setBadge(els.glosBadge, "badge-titulada", `${Array.isArray(parsed) ? parsed.length : 0} términos`);
      mostrarEstadoCaja(els.glosStatus, "ok", "Glosario bilingüe generado correctamente.");
    } catch (err) {
      setBadge(els.glosBadge, "badge-na", "Error al generar");
      mostrarEstadoCaja(els.glosStatus, "error", `No se pudo generar el glosario: ${err.message}.${corsHintMsg(err)}`);
    } finally {
      els.generateGlosBtn.disabled = false;
      els.generateGlosLabel.textContent = "Generar Glosario";
    }
  });

  els.copyGlosBtn.addEventListener("click", () => {
    const lines = Array.from(els.glosTableBody.querySelectorAll("tr"))
      .map((tr) => {
        const inputs = tr.querySelectorAll("input, textarea");
        if (inputs.length < 3) return "";
        const es = inputs[0].value.trim();
        return es ? `${es}\t${inputs[1].value.trim()}\t${inputs[2].value.trim().replace(/\r?\n/g, " ")}` : "";
      })
      .filter(Boolean);

    if (lines.length === 0) {
      mostrarEstadoCaja(els.glosStatus, "error", "No hay términos en la tabla para copiar todavía.");
      return;
    }
    copiarTextoPlano(["Término (Español)\tTérmino (Inglés)\tDefinición", ...lines].join("\n"));
    mostrarEstadoCaja(els.glosStatus, "ok", "Glosario copiado en formato de tabla (listo para pegar en Word o Excel).");
  });

  /* ========================================================================
     SECCIÓN 6: BIBLIOGRAFÍA Y WEBGRAFÍA
     ======================================================================== */
  els.generateBiblioBtn.addEventListener("click", async () => {
    const guiaActual = leerFormularioComoGuia();
    if (!guiaActual) {
      mostrarEstadoCaja(els.biblioStatus, "error", "No hay datos de una Guía cargados. Sube un archivo JSON o usa un demo primero.");
      return;
    }

    els.generateBiblioBtn.disabled = true;
    els.generateBiblioLabel.innerHTML = `<span class="spinner"></span> Generando...`;
    setBadge(els.biblioBadge, "badge-complementaria", "Generando...");
    mostrarEstadoCaja(els.biblioStatus, "loading", `<span class="spinner"></span> Consultando a DeepSeek para construir los referentes bibliográficos...`);

    try {
      const texto = await callDeepSeek({
        systemPrompt: PROMPTS.bibliografia,
        userPrompt: `Genera la sección 6. Referentes Bibliográficos (Bibliografía y Webgrafía) para esta guía:\n\n${JSON.stringify(guiaActual, null, 2)}`,
        temperature: 0.4
      });
      els.fBiblioTexto.value = texto;
      autoAjustarTextarea(els.fBiblioTexto);
      setBadge(els.biblioBadge, "badge-titulada", "Bibliografía lista");
      mostrarEstadoCaja(els.biblioStatus, "ok", "Referentes bibliográficos generados correctamente.");
    } catch (err) {
      setBadge(els.biblioBadge, "badge-na", "Error al generar");
      mostrarEstadoCaja(els.biblioStatus, "error", `No se pudo generar la bibliografía: ${err.message}.${corsHintMsg(err)}`);
    } finally {
      els.generateBiblioBtn.disabled = false;
      els.generateBiblioLabel.textContent = "Generar Bibliografía";
    }
  });

  els.copyBiblioBtn.addEventListener("click", () => {
    const texto = els.fBiblioTexto.value.trim();
    if (!texto) {
      mostrarEstadoCaja(els.biblioStatus, "error", "No hay referencias para copiar todavía.");
      return;
    }
    copiarTextoPlano(`6. REFERENTES BIBLIOGRÁFICOS\n\n${texto}`);
    mostrarEstadoCaja(els.biblioStatus, "ok", "Bibliografía y webgrafía copiadas al portapapeles.");
  });

  els.fBiblioTexto.addEventListener("input", () => autoAjustarTextarea(els.fBiblioTexto));

  /* ========================================================================
     PROYECCIÓN DEL JSON Y LECTURA DE ARCHIVO LOCAL
     ======================================================================== */
  const proyectarGuia = (data, nombreArchivo) => {
    if (!data || typeof data !== "object") {
      throw new Error("El archivo no contiene un objeto JSON válido para la Guía de Aprendizaje.");
    }

    const modalidad = (data.modalidad || "").toString().trim().toLowerCase();
    const esTitulada = modalidad === "titulada";
    const programa = data.programa || {};
    const proyecto = data.proyecto || null;
    const competencias = Array.isArray(data.competencias) ? data.competencias : [];

    els.fModalidad.value = modalidad || "no especificada";
    els.fProgramaCodigo.value = programa.codigo ?? "";
    els.fDuracion.value = data.duracion_horas ?? "";
    els.fProgramaDenom.value = programa.denominacion ?? "";
    autoAjustarTextarea(els.fProgramaDenom);

    els.headerModalidadHint.textContent = esTitulada
      ? "Estructura detectada: Formación Titulada"
      : modalidad === "complementaria"
        ? "Estructura detectada: Formación Complementaria"
        : "Estructura personalizada cargada";

    if (!proyecto || typeof proyecto !== "object") {
      els.proyectoBlock.classList.add("no-aplica");
      setBadge(els.proyectoBadge, "badge-na", "No aplica");
      [els.fProyectoNombre, els.fProyectoFase, els.fProyectoActividad].forEach((el) => { el.value = "No aplica"; el.disabled = true; });
    } else {
      els.proyectoBlock.classList.remove("no-aplica");
      setBadge(els.proyectoBadge, "badge-titulada", "Aplica (Proyecto activo)");
      els.fProyectoNombre.disabled = false;
      els.fProyectoFase.disabled = false;
      els.fProyectoActividad.disabled = false;
      els.fProyectoNombre.value = proyecto.nombre ?? "";
      els.fProyectoFase.value = proyecto.fase ?? "";
      els.fProyectoActividad.value = proyecto.actividad ?? "";
    }
    autoAjustarTextarea(els.fProyectoNombre);
    autoAjustarTextarea(els.fProyectoActividad);

    els.competenciasContainer.innerHTML = "";
    els.compCountLabel.textContent = `${competencias.length} ${competencias.length === 1 ? "competencia cargada" : "competencias cargadas"}`;

    if (competencias.length === 0) {
      els.competenciasContainer.innerHTML = `<div class="empty-state">El JSON no incluye competencias registradas en el arreglo 'competencias'.</div>`;
    } else {
      competencias.forEach((comp, idx) => {
        const card = document.createElement("article");
        card.className = "comp-card";

        const header = document.createElement("div");
        header.className = "comp-card-header";
        const title = document.createElement("div");
        title.className = "comp-title";
        title.textContent = `${comp.etiqueta ? comp.etiqueta + " " : ""}Competencia ${idx + 1}`;
        header.appendChild(title);

        const resultados = Array.isArray(comp.resultados) ? comp.resultados : [];
        const countBadge = document.createElement("span");
        countBadge.className = "badge badge-na";
        countBadge.textContent = `${resultados.length} ${resultados.length === 1 ? "Resultado" : "Resultados"}`;
        header.appendChild(countBadge);
        card.appendChild(header);

        const grid = document.createElement("div");
        grid.className = "form-grid";

        const makeField = (cls, labelText, inputEl) => {
          const f = document.createElement("div");
          f.className = `field ${cls}`;
          const l = document.createElement("label");
          l.textContent = labelText;
          f.append(l, inputEl);
          return f;
        };

        const iCod = document.createElement("input");
        iCod.type = "text"; iCod.value = comp.codigo ?? ""; iCod.placeholder = "Sin código";
        const iEtq = document.createElement("input");
        iEtq.type = "text"; iEtq.value = comp.etiqueta ?? ""; iEtq.placeholder = "Opcional";
        const tDen = document.createElement("textarea");
        tDen.rows = 2; tDen.value = comp.denominacion ?? ""; tDen.placeholder = "Descripción de la competencia...";
        tDen.addEventListener("input", () => autoAjustarTextarea(tDen));

        grid.append(
          makeField("col-3", "Código", iCod),
          makeField("col-3", "Etiqueta / Icono", iEtq),
          makeField("col-12", "Denominación de la Competencia", tDen)
        );
        card.appendChild(grid);

        const rapSection = document.createElement("div");
        rapSection.className = "rap-section";
        const rapHeading = document.createElement("div");
        rapHeading.className = "rap-heading";
        rapHeading.textContent = "Resultados de Aprendizaje (RAP)";
        rapSection.appendChild(rapHeading);

        const rapList = document.createElement("div");
        rapList.className = "rap-list";

        if (resultados.length === 0) {
          const noRap = document.createElement("p");
          noRap.className = "section-subtitle";
          noRap.textContent = "Sin resultados de aprendizaje registrados.";
          rapList.appendChild(noRap);
        } else {
          resultados.forEach((rap, rIdx) => {
            const row = document.createElement("div");
            row.className = "rap-row";
            const iRCod = document.createElement("input");
            iRCod.type = "text"; iRCod.value = rap.codigo ?? ""; iRCod.placeholder = "Sin código";
            const tRDesc = document.createElement("textarea");
            tRDesc.rows = 2; tRDesc.value = rap.descripcion ?? ""; tRDesc.placeholder = "Descripción del resultado...";
            tRDesc.addEventListener("input", () => autoAjustarTextarea(tRDesc));
            row.append(
              makeField("", `Código RAP ${rIdx + 1}`, iRCod),
              makeField("", "Descripción del Resultado de Aprendizaje", tRDesc)
            );
            rapList.appendChild(row);
            requestAnimationFrame(() => autoAjustarTextarea(tRDesc));
          });
        }

        rapSection.appendChild(rapList);
        card.appendChild(rapSection);
        els.competenciasContainer.appendChild(card);
        requestAnimationFrame(() => autoAjustarTextarea(tDen));
      });
    }

    mostrarEstado("success", `Archivo cargado correctamente: ${nombreArchivo}`, modalidad || "complementaria");
    [els.presBadge, els.mapaBadge, els.diagBadge, els.apropBadge, els.evidBadge, els.glosBadge, els.biblioBadge].forEach((b) => setBadge(b, "badge-titulada", "Listo para generar"));
    [els.presStatus, els.refStatus, els.mapaTextStatus, els.diagStatus, els.apropStatus, els.transStatus, els.evidStatus, els.glosStatus, els.biblioStatus].forEach(ocultarEstadoCaja);
    poblarEscenariosReflexion({ modalidad, programa, proyecto });
    poblarEscenariosTransferencia({ modalidad, programa, proyecto });
  };

  const procesarArchivo = (file) => {
    if (!file) return;
    if (!(file.name.toLowerCase().endsWith(".json") || file.type === "application/json")) {
      mostrarEstado("error", `El archivo "${file.name}" no tiene extensión .json.`);
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      try { proyectarGuia(JSON.parse(e.target.result), file.name); }
      catch (err) { mostrarEstado("error", `No se pudo leer "${file.name}": ${err.message}`); }
    };
    reader.onerror = () => mostrarEstado("error", `Error al leer "${file.name}".`);
    reader.readAsText(file, "UTF-8");
  };

  /* ========================================================================
     LIMPIAR TODO
     ======================================================================== */
  const limpiarTodo = () => {
    els.fileInput.value = "";
    [els.fModalidad, els.fProgramaCodigo, els.fDuracion, els.fProgramaDenom, els.fProyectoNombre, els.fProyectoFase, els.fProyectoActividad].forEach((el) => {
      el.value = "";
      el.disabled = false;
      if (el.tagName === "TEXTAREA") el.style.height = "auto";
    });
    els.proyectoBlock.classList.remove("no-aplica");
    setBadge(els.proyectoBadge, "badge-na", "Sin datos");
    els.headerModalidadHint.textContent = "Esperando archivo JSON...";
    els.compCountLabel.textContent = "0 competencias cargadas";
    els.competenciasContainer.innerHTML = `<div class="empty-state">Sube un archivo JSON o pulsa uno de los botones de demo para proyectar las competencias y sus Resultados de Aprendizaje aquí.</div>`;

    [
      els.fPresentacion, els.fRefNarrativa, els.fRefPreguntas, els.fRefAmbiente, els.fRefEstrategias, els.fRefMateriales, els.fRefDuracion,
      els.fImgPrompt, els.fMapaTexto, els.fMapaImgPrompt, els.fDiagIntro, els.fDiagAmbiente, els.fDiagEstrategias, els.fDiagMateriales, els.fDiagApoyo, els.fDiagDuracion,
      els.fAprop1Titulo, els.fAprop2Titulo, els.fAprop3Titulo,
      els.fAprop1a, els.fAprop1b, els.fAprop1c, els.fAprop2a, els.fAprop2b, els.fAprop2c, els.fAprop3a, els.fAprop3b, els.fAprop3c,
      els.fAprop1aDur, els.fAprop1bDur, els.fAprop1cDur, els.fAprop2aDur, els.fAprop2bDur, els.fAprop2cDur, els.fAprop3aDur, els.fAprop3bDur, els.fAprop3cDur,
      els.fTransContexto, els.fTransPasos, els.fTransAmbiente, els.fTransEstrategias, els.fTransMateriales, els.fTransApoyo, els.fTransEvidencias, els.fTransInstrumentos, els.fTransDuracion,
      els.fBiblioTexto
    ].forEach((el) => {
      if (!el) return;
      el.value = "";
      if (el.tagName === "TEXTAREA") el.style.height = "auto";
    });

    [els.imgPreview, els.mapaImgPreview].forEach((img) => { img.removeAttribute("src"); img.classList.remove("visible"); });
    [els.imgPlaceholderText, els.mapaImgPlaceholderText].forEach((p) => { p.style.display = ""; });
    [els.downloadImgBtn, els.downloadMapaImgBtn].forEach((a) => { a.style.display = "none"; });

    scenarioCards.forEach((c, i) => {
      c.classList.remove("active");
      c.disabled = true;
      const t = $(`scenTitle${i}`);
      if (t) t.textContent = i === 3 ? "Escenario creativo aleatorio del sector" : "Carga un JSON para habilitar...";
    });
    transScenarioCards.forEach((c, i) => {
      c.classList.remove("active");
      c.disabled = true;
      const t = $(`transScenTitle${i}`);
      if (t) t.textContent = i === 3 ? "Variación creativa aleatoria (4 horas)" : "Carga un JSON para habilitar...";
    });

    els.diagTableBody.innerHTML = `<tr><td colspan="6" style="padding: 18px; color: var(--text-secondary);">Pulsa <strong>Generar 3.2.2</strong> para crear las 20 preguntas de autodiagnóstico alineadas a la guía cargada.</td></tr>`;
    els.evidTableBody.innerHTML = `<tr><td colspan="7" style="padding: 18px; color: var(--text-secondary);">Pulsa <strong>Generar Evidencias</strong> para construir la matriz de evaluación alineada a la guía cargada.</td></tr>`;
    els.glosTableBody.innerHTML = `<tr><td colspan="3" style="padding: 18px; color: var(--text-secondary);">Pulsa <strong>Generar Glosario</strong> para crear los términos técnicos alineados a la guía cargada.</td></tr>`;

    [els.presBadge, els.refBadge, els.mapaBadge, els.diagBadge, els.apropBadge, els.transBadge, els.evidBadge, els.glosBadge, els.biblioBadge].forEach((b) => setBadge(b, "badge-na", "Esperando JSON"));
    setBadge(els.imgBadge, "badge-na", "Esperando prompt");
    [els.presStatus, els.refStatus, els.imgStatus, els.mapaTextStatus, els.mapaImgStatus, els.diagStatus, els.apropStatus, els.transStatus, els.evidStatus, els.glosStatus, els.biblioStatus].forEach(ocultarEstadoCaja);
    ocultarEstado();
  };

  /* ========================================================================
     CONFIGURACIÓN DE API KEYS, TEMA, NAVEGACIÓN Y EVENTOS
     ======================================================================== */
  const setupApiControls = ({ input, toggleBtn, saveBtn, testBtn, statusEl, storageKey, label, testFn }) => {
    toggleBtn.addEventListener("click", () => {
      const esPassword = input.type === "password";
      input.type = esPassword ? "text" : "password";
      toggleBtn.textContent = esPassword ? "Ocultar" : "Ver";
    });
    saveBtn.addEventListener("click", () => {
      const key = input.value.trim();
      if (!key) {
        localStorage.removeItem(storageKey);
        mostrarEstadoCaja(statusEl, "error", `Campo vacío: API Key de ${label} eliminada de localStorage.`);
        return;
      }
      try {
        localStorage.setItem(storageKey, key);
        mostrarEstadoCaja(statusEl, "ok", `API Key de ${label} guardada en localStorage.`);
      } catch (err) {
        mostrarEstadoCaja(statusEl, "error", `No se pudo guardar en localStorage: ${err.message}`);
      }
    });
    testBtn.addEventListener("click", async () => {
      const key = input.value.trim();
      if (!key) {
        mostrarEstadoCaja(statusEl, "error", `Ingresa una API Key de ${label} primero.`);
        return;
      }
      testBtn.disabled = true;
      mostrarEstadoCaja(statusEl, "loading", `<span class="spinner"></span> Probando conexión con ${label}...`);
      try {
        await testFn(key);
        mostrarEstadoCaja(statusEl, "ok", `Conexión exitosa con ${label}.`);
      } catch (err) {
        mostrarEstadoCaja(statusEl, "error", `Fallo al conectar con ${label}: ${err.message}`);
      } finally {
        testBtn.disabled = false;
      }
    });
  };

  const init = () => {
    try {
      const savedDs = localStorage.getItem(STORAGE_KEY_API);
      if (savedDs) { els.apiKeyInput.value = savedDs; mostrarEstadoCaja(els.apiStatus, "ok", "API Key de DeepSeek cargada desde localStorage."); }
      const savedOa = localStorage.getItem(STORAGE_KEY_OPENAI);
      if (savedOa) { els.openaiKeyInput.value = savedOa; mostrarEstadoCaja(els.openaiStatus, "ok", "API Key de OpenAI cargada desde localStorage."); }
    } catch (err) {
      console.warn("No se pudo acceder a localStorage:", err);
    }

    setupApiControls({
      input: els.apiKeyInput, toggleBtn: els.toggleKeyBtn, saveBtn: els.saveKeyBtn, testBtn: els.testKeyBtn,
      statusEl: els.apiStatus, storageKey: STORAGE_KEY_API, label: "DeepSeek",
      testFn: () => callDeepSeek({ systemPrompt: "Responde ok", userPrompt: "ok", maxTokens: 5 })
    });

    setupApiControls({
      input: els.openaiKeyInput, toggleBtn: els.toggleOpenaiKeyBtn, saveBtn: els.saveOpenaiKeyBtn, testBtn: els.testOpenaiKeyBtn,
      statusEl: els.openaiStatus, storageKey: STORAGE_KEY_OPENAI, label: "OpenAI",
      testFn: async (key) => {
        const resp = await fetch(OPENAI_MODELS_URL, { method: "GET", headers: { Authorization: `Bearer ${key}` } });
        if (!resp.ok) throw new Error(`HTTP ${resp.status}: ${(await resp.text()).slice(0, 160)}`);
      }
    });

    els.browseBtn.addEventListener("click", (e) => { e.stopPropagation(); els.fileInput.click(); });
    els.dropZone.addEventListener("click", () => els.fileInput.click());
    els.dropZone.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); els.fileInput.click(); } });
    els.fileInput.addEventListener("change", (e) => { const file = e.target.files?.[0]; if (file) procesarArchivo(file); });

    ["dragenter", "dragover"].forEach((evt) => els.dropZone.addEventListener(evt, (e) => { e.preventDefault(); e.stopPropagation(); els.dropZone.classList.add("drag-over"); }));
    ["dragleave", "drop"].forEach((evt) => els.dropZone.addEventListener(evt, (e) => { e.preventDefault(); e.stopPropagation(); els.dropZone.classList.remove("drag-over"); }));
    els.dropZone.addEventListener("drop", (e) => { const file = e.dataTransfer?.files?.[0]; if (file) procesarArchivo(file); });

    els.demoCompBtn.addEventListener("click", () => proyectarGuia(DEMO_COMPLEMENTARIA, "guia_complementaria_83230000.json (demo)"));
    els.demoTitBtn.addEventListener("click", () => proyectarGuia(DEMO_TITULADA, "guia_titulada_224233.json (demo)"));
    els.clearBtn.addEventListener("click", limpiarTodo);

    els.themeToggle.addEventListener("click", () => {
      const siguiente = (els.html.getAttribute("data-theme") || "light") === "light" ? "dark" : "light";
      els.html.setAttribute("data-theme", siguiente);
      els.themeIcon.textContent = siguiente === "dark" ? "☀️" : "🌙";
      els.themeLabel.textContent = siguiente === "dark" ? "Claro" : "Oscuro";
    });

    const navButtons = document.querySelectorAll(".nav-btn");
    const panels = document.querySelectorAll(".ph-panel");
    navButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-target");
        navButtons.forEach((b) => b.classList.remove("active"));
        panels.forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        $(targetId)?.classList.add("active");
      });
    });

    const subnavButtons = document.querySelectorAll(".subnav-btn");
    const subPanels = document.querySelectorAll(".sub-panel");
    subnavButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-subtarget");
        subnavButtons.forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-selected", "false"); });
        subPanels.forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        $(targetId)?.classList.add("active");
      });
    });
  };

  init();
})();

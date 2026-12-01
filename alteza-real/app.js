/**
 * ALTEZA REAL — LANDING SHOWCASE JAVASCRIPT
 * Directriz: /impeccable (Modo: Experience + Persuade)
 * Agencia: Tambonito Agencia de Marketing · Popayán, Cauca
 */

// 1. DATASET DE LOS 18 ENTREGABLES CURADOS (SERVICIOS CONTRATADOS)
const PRODUCTS_DATA = [
  // ==========================================
  // --- GRUPO 1: VARIANTES DE LOGO (3) ---
  // ==========================================
  {
    id: 'logo-01',
    category: 'logos',
    categoryLabel: 'Variantes de Logo',
    title: 'Logo Monocromático Negro Puro (1 Tinta)',
    desc: 'Composición vectorial maestra a una sola tinta negra litográfica (#000000). Esencial para timbrado litográfico de facturas, sellos secos, sellos de goma, bordados monocromáticos en forros portatrajes y preprensa a 300+ DPI.',
    badge: '🖤 Monocromático Negro · 1 Tinta',
    badgeClass: 'badge-uv',
    hasUv: false,
    isVectorLogo: true,
    themeClass: 'logo-theme-negro',
    img: 'assets/identidad/01_logo_alteza_negro_1tinta_transparente.png',
    specs: [
      { label: 'Tinta Oficial', val: 'Negro Puro Litográfico (#000000)' },
      { label: 'Uso Técnico', val: 'Talonarios, sellos secos y timbrado' },
      { label: 'Formato', val: 'Vectorial SVG, PDF Curvas y PNG Transparente HD' },
      { label: 'Fidelidad', val: 'Trazado Bézier milimétrico a 300+ DPI' }
    ],
    waMessage: 'Hola Smith, deseo consultar sobre la versión vectorial del Logo Monocromático Negro de Alteza Real'
  },
  {
    id: 'logo-02',
    category: 'logos',
    categoryLabel: 'Variantes de Logo',
    title: 'Logo Monocromático Vino Burdeos Real',
    desc: 'Versión heráldica en el color institucional insignia (#581826). Diseñada para membretes de lujo, papelería corporativa, bolsas boutique de regalo, etiquetas colgantes (hangtags) y sellos de cera lacrada.',
    badge: '🍷 Vino Burdeos Real · Insignia',
    badgeClass: 'badge-gold',
    hasUv: false,
    isVectorLogo: true,
    themeClass: 'logo-theme-burdeos',
    img: 'assets/identidad/03_logo_alteza_burdeos_real_transparente.png',
    specs: [
      { label: 'Tinta Oficial', val: 'Vino Burdeos Real de Alta Costura (#581826)' },
      { label: 'Aplicación', val: 'Papelería, bolsas boutique y etiquetas hangtags' },
      { label: 'Curvas Bézier', val: 'Vectores limpios y cerrados sin nodos sobrantes' },
      { label: 'Escalabilidad', val: 'Infinita sin pixelación para gran formato' }
    ],
    waMessage: 'Hola Smith, me interesa la versión del Logo Vino Burdeos Real de Alteza Real'
  },
  {
    id: 'logo-03',
    category: 'logos',
    categoryLabel: 'Variantes de Logo',
    title: 'Logo Monocromático Oro Rosa Champagne',
    desc: 'Versión refinada a una sola tinta metalizada de lujo (#C88A78). Diseñada para estampados en Hot Stamping foil, bordados dorados en forros portatrajes, avisos acrílicos LED y apliques sobre terciopelo oscuro.',
    badge: '✨ Foil Oro Rosa Champagne',
    badgeClass: 'badge-gold',
    hasUv: false,
    isVectorLogo: true,
    themeClass: 'logo-theme-ororosa',
    img: 'assets/identidad/04_logo_alteza_oro_rosa_transparente.png',
    specs: [
      { label: 'Tinta Metalizada', val: 'Oro Rosa Champagne (#C88A78)' },
      { label: 'Aplicación', val: 'Hot Stamping foil, bordados y avisos acrílicos' },
      { label: 'Contraste', val: 'Luminosidad sobre terciopelo y madera oscura' },
      { label: 'Geometría', val: 'Proporción áurea y retícula armónica' }
    ],
    waMessage: 'Hola Smith, deseo consultar sobre el Logo Monocromático Oro Rosa Champagne de Alteza Real'
  },

  // ==========================================
  // --- GRUPO 2: TARJETAS DE PRESENTACIÓN (3) ---
  // ==========================================
  {
    id: 'tarjeta-01',
    category: 'tarjetas',
    categoryLabel: 'Tarjetas de Presentación',
    title: 'Tarjeta Horizontal Fondo Oscuro · Lujo & Reserva UV',
    desc: 'Estilo apaisado de máxima solemnidad y distinción nocturna. Diseñada estratégicamente sobre fondo negro profundo aterciopelado con el monograma AR estampado en dorado y realzado con barniz ultravioleta (Reserva UV) brillante en alto relieve. Proyecta exclusividad, sobriedad y alto estatus para eventos de gala, 15 años de etiqueta y recepciones formales.',
    badge: '1. Horizontal · Color Oscuro',
    badgeClass: 'badge-uv',
    hasUv: true,
    isVectorLogo: false,
    img: 'assets/mockups/tarjeta_01_reserva_uv_brillo.jpg',
    specs: [
      { label: 'Estilo & Formato', val: 'Horizontal Clásico (9.0 × 5.0 cm) · Fondo Oscuro' },
      { label: 'Efecto Táctil', val: 'Mate Sedoso + Barniz UV Brillante en Alto Relieve' },
      { label: 'Sustrato', val: 'Propalcote 300g rígido de alta densidad' },
      { label: 'Rol Estratégico', val: 'Gala, 15 Años de Etiqueta & Clientes VIP' },
      { label: 'Inversión', val: '$150.000 COP / 1.000 uds (Opción A2 Recomendada)' }
    ],
    waMessage: 'Hola Smith, deseo cotizar la Tarjeta 1 (Horizontal Color Oscuro con Reserva UV) de Alteza Real'
  },
  {
    id: 'tarjeta-02',
    category: 'tarjetas',
    categoryLabel: 'Tarjetas de Presentación',
    title: 'Tarjeta Vertical · Arquitectura Vanguardista & QR',
    desc: 'Composición vertical contemporánea que rompe radicalmente el esquema tradicional de tarjetero. Su orientación estilizada de 5 × 9 cm jerarquiza la corona imperial AR en la cúspide y un código QR dinámico de alta precisión en el tercio inferior, facilitando la captura rápida desde smartphones y generando un 40% más de recordación táctil y visual en el cliente.',
    badge: '2. Vertical · Estilo Vanguardista',
    badgeClass: 'badge-gold',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/tarjeta_02_propalcote300g_mate.jpg',
    specs: [
      { label: 'Estilo & Formato', val: 'Vertical Estilizado (5.0 × 9.0 cm) · Diseño Moderno' },
      { label: 'Jerarquía Visual', val: 'Monograma en cúspide + Código QR escaneable al pie' },
      { label: 'Sustrato', val: 'Propalcote 300g plastificado mate sedoso antirreflejo' },
      { label: 'Rol Estratégico', val: 'Ruptura visual, omnicanalidad digital y público joven' },
      { label: 'Inversión', val: '$130.000 COP / 1.000 uds (Opción A1 Mate)' }
    ],
    waMessage: 'Hola Smith, deseo cotizar la Tarjeta 2 (Vertical Vanguardista con QR) de Alteza Real'
  },
  {
    id: 'tarjeta-03',
    category: 'tarjetas',
    categoryLabel: 'Tarjetas de Presentación',
    title: 'Tarjeta Horizontal Color Claro · Estilo Nupcial & Marfil',
    desc: 'Estilo apaisado luminoso sobre base Blanco Marfil cálido con termograbado en relieve oro champagne. Concebida estratégicamente para la línea nupcial, novias y quinceañeras de estética romántica, evocando la delicadeza de la alta costura parisina y transmitiendo frescura, transparencia y distinción diurna sin recargar la pieza.',
    badge: '3. Horizontal · Color Claro',
    badgeClass: 'badge-uv',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/tarjeta_03_tiro_retiro_qr.jpg',
    specs: [
      { label: 'Estilo & Formato', val: 'Horizontal Luminoso (9.0 × 5.0 cm) · Color Claro' },
      { label: 'Paleta & Textura', val: 'Blanco Marfil (#FAF6F0) + Monograma Oro Champagne' },
      { label: 'Sustrato', val: 'Propalcote 300g con acabado sedoso mate de alta pureza' },
      { label: 'Rol Estratégico', val: 'Línea Novias, 15 Años Románticos & Citas Diurnas' },
      { label: 'Inversión', val: '$130.000 COP mate / $150.000 COP con relieve UV' }
    ],
    waMessage: 'Hola Smith, deseo cotizar la Tarjeta 3 (Horizontal Color Claro Nupcial) de Alteza Real'
  },

  // ==========================================
  // --- GRUPO 4: FLYERS PUBLICITARIOS (3) ---
  // ==========================================
  {
    id: 'flyer-01',
    category: 'flyers',
    categoryLabel: 'Flyers Publicitarios',
    title: 'Flyer Media Carta · Gala & Etiqueta Pareja (Smoking + Vestido)',
    desc: 'Arte comercial de alto impacto en formato Media Carta (14 × 21.5 cm) Propalcote 150g. Proyecta la línea de etiqueta masculina, smoking y gala nocturna en pareja con llamado directo y QR a WhatsApp.',
    badge: 'Media Carta 4x4 · Gala & Etiqueta',
    badgeClass: 'badge-gold',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/flyer_01_doble_cara.webp',
    specs: [
      { label: 'Medida', val: 'Media Carta (14.0 × 21.5 cm)' },
      { label: 'Sustrato', val: 'Propalcote 150g satinado full color 4x4' },
      { label: 'Enfoque', val: 'Gala, Grados, Smoking & Parejas en Popayán' },
      { label: 'Tiraje', val: '1.000 unidades' },
      { label: 'Inversión', val: '$270.000 COP (Producción $220.000 + Arte $50.000)' }
    ],
    waMessage: 'Hola, deseo cotizar los 1.000 Flyers Media Carta 4x4 para Alteza Real ($270.000 COP)'
  },
  {
    id: 'flyer-02',
    category: 'flyers',
    categoryLabel: 'Flyers Publicitarios',
    title: 'Flyer Media Carta · Agenda Abierta 15 Años (Colección Imperial)',
    desc: 'Pieza publicitaria enfocada en captación de quinceañeras y grados en Popayán. Resalta los vestidos 100% estreno con volumen de 12 aros, chambelanes y coreografía de vals con ubicación en La Esmeralda.',
    badge: 'Propalcote 150g · 15 Años & Grados',
    badgeClass: 'badge-uv',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/flyer_02_perspectiva_satinado.webp',
    specs: [
      { label: 'Medida', val: 'Media Carta (14.0 × 21.5 cm) · 150g' },
      { label: 'Impresión', val: 'Prensa offset policromía 4x4 tiro y retiro' },
      { label: 'Propuesta', val: 'Vestidos 100% Estreno · Chambelanes · Vals' },
      { label: 'Tiraje', val: '1.000 unidades' }
    ],
    waMessage: 'Hola, quiero información de los flyers media carta Agenda Abierta 15 Años para Alteza Real'
  },
  {
    id: 'flyer-03',
    category: 'flyers',
    categoryLabel: 'Flyers Publicitarios',
    title: 'Flyer Media Carta · Agenda Abierta 15 Años (Edición Burdeos Real)',
    desc: 'Variante editorial en paleta Vino Burdeos Real y oro que destaca el volumen imperial de 12 aros, agenda abierta para 15 años y grados en Popayán, y código QR de agendamiento en La Esmeralda.',
    badge: 'Edición Burdeos · Agenda Abierta',
    badgeClass: '',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/flyer_03_detalle_editorial.webp',
    specs: [
      { label: 'Ubicación', val: 'Semáforos de La Esmeralda, Popayán' },
      { label: 'Sustrato', val: 'Propalcote 150g satinado alta definición' },
      { label: 'Llamado', val: 'Agenda Abierta 15 Años y Grados + QR directo' }
    ],
    waMessage: 'Hola, me gustaría cotizar los flyers media carta Edición Burdeos Real para Alteza Real'
  },

  // ==========================================
  // --- GRUPO 5: AVISO ACRÍLICO LUMINOSO (3) -
  // ==========================================
  {
    id: 'aviso-01',
    category: 'avisos',
    categoryLabel: 'Avisos Acrílicos Luminosos · Estilos',
    title: 'Estilo 1: Letras Block o Volumétricas 3D',
    desc: 'Letras corpóreas individuales cortadas a láser con relieve volumétrico de 5 a 10 cm. Iluminación interna o halo backlight LED cálido que proyecta profundidad tridimensional y máxima distinción arquitectónica sobre la fachada.',
    badge: 'Letras Block 3D · Alta Gama',
    badgeClass: 'badge-gold',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/aviso_led_01_nocturno.jpg',
    specs: [
      { label: 'Estructura & Relieve', val: 'Cuerpo corpóreo tridimensional (5 a 10 cm de canto en acrílico termoformado / aluminio)' },
      { label: 'Sistema Lumínico', val: 'Micro-LEDs 12V IP65 estancos con halo perimetral "backlit" o luz difusa frontal' },
      { label: 'Acabados & Sustrato', val: 'Acrílico fundido de 3 a 5 mm en tonos Burdeos Real, Oro y Blanco Pulido' },
      { label: 'Impacto Comercial', val: 'Jerarquía estética de alta costura, lectura tridimensional y elegancia premium' },
      { label: 'Entorno de Instalación', val: 'Muro frontal exterior o marquesina principal de vitrina' }
    ],
    waMessage: 'Hola Tambonito, deseo cotizar el Aviso Estilo 1: Letras Block o Volumétricas 3D para la fachada de Alteza Real'
  },
  {
    id: 'aviso-02',
    category: 'avisos',
    categoryLabel: 'Avisos Acrílicos Luminosos · Estilos',
    title: 'Estilo 2: Caja de Luz Plana',
    desc: 'Chasis perimetral cerrado en perfilería de aluminio con pantalla frontal plana en acrílico opal difusor y gráfica en vinilo traslúcido con protección UV. Iluminación interna homogénea sin puntos oscuros y alta resistencia a la intemperie.',
    badge: 'Caja de Luz Plana · Slim LED',
    badgeClass: 'badge-led',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/aviso_led_02_poste_bandera.jpg',
    specs: [
      { label: 'Estructura & Chasis', val: 'Perfilería de aluminio anodizado slim (8 a 12 cm de profundidad) sellada contra agua' },
      { label: 'Pantalla Frontal', val: 'Acrílico difusor blanco opal 100% plano (3 a 4 mm) de difusión lumínica balanceada' },
      { label: 'Gráfica Comercial', val: 'Vinilo traslúcido polimérico LG/3M de alta adherencia con filtro anti-decoloración UV' },
      { label: 'Iluminación', val: 'Módulos LED de alto rendimiento con distribución perimetral continua sin sombras' },
      { label: 'Impacto Comercial', val: 'Excelente relación costo-beneficio, durabilidad extrema bajo lluvia y fácil mantenimiento' }
    ],
    waMessage: 'Hola Tambonito, deseo cotizar el Aviso Estilo 2: Caja de Luz Plana para Alteza Real'
  },
  {
    id: 'aviso-03',
    category: 'avisos',
    categoryLabel: 'Avisos Acrílicos Luminosos · Estilos',
    title: 'Estilo 3: Caja de Luz con Relieve Volumétrico',
    desc: 'Solución híbrida de máximo impacto visual: combina una caja de luz base retroiluminada con el logotipo, monograma y tipografía de Alteza Real superpuestos en relieve volumétrico realzado (15 a 30 mm), creando sombras físicas y halo luminoso.',
    badge: 'Híbrido 3D & Relieve · Alto Impacto',
    badgeClass: 'badge-gold',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/aviso_led_03_fachada_diurna.jpg',
    specs: [
      { label: 'Composición Híbrida', val: 'Base luminosa difusora de fondo + elementos volumétricos sobrepuestos en alto relieve' },
      { label: 'Relieve & Capas', val: 'Logotipo y monograma en acrílico cristal bicapa de 15 a 30 mm con bordes diamantados' },
      { label: 'Efecto Visual Dual', val: 'Luz difusa de fondo combinada con halo perimetral y contraste de sombras reales' },
      { label: 'Alcance Visual', val: 'Captación vehicular inmediata a más de 60 metros sobre la zona de semáforos de La Esmeralda' },
      { label: 'Impacto Comercial', val: 'Presencia corporativa dominante que fusiona legibilidad a gran distancia con lujo táctil' }
    ],
    waMessage: 'Hola Tambonito, deseo cotizar el Aviso Estilo 3: Caja de Luz con Relieve Volumétrico para Alteza Real'
  },

  // ==========================================
  // --- GRUPO 6: PACKS DE LANZAMIENTO (3) ---
  // ==========================================
  {
    id: 'pack-01',
    category: 'packs',
    categoryLabel: 'Packs de Lanzamiento',
    title: 'Pack Lanzamiento Total Boutique (Mesa Completa)',
    desc: 'Visión coordinada de todas las piezas: Tarjetas con Reserva UV, Flyers Media Carta, Talonarios Comerciales y elementos de marca con armonía cromática.',
    badge: 'Pack Completo de Marca',
    badgeClass: 'badge-uv',
    hasUv: true,
    isVectorLogo: false,
    img: 'assets/mockups/pack_01_mesa_boutique.jpg',
    specs: [
      { label: 'Contenido', val: 'Tarjetas UV + Flyers 1/2 Carta + Talonarios' },
      { label: 'Ventaja', val: 'Unidad visual absoluta para la boutique' },
      { label: 'Ahorro', val: 'Diseños bonificados por contratación en combo' }
    ],
    waMessage: 'Hola, deseo cotizar el Pack Integral de Lanzamiento para Alteza Real'
  },
  {
    id: 'pack-02',
    category: 'packs',
    categoryLabel: 'Packs de Lanzamiento',
    title: 'Composición Vertical de Papelería & Packaging',
    desc: 'Encuadre editorial que destaca la convivencia del logotipo AR en diferentes soportes (papel mate sedoso, brillo UV y sustrato químico autocopiante).',
    badge: 'Coherencia de Marca',
    badgeClass: '',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/pack_02_composicion_vertical.jpg',
    specs: [
      { label: 'Paleta', val: 'Blanco Marfil, Rosa Cuarzo y Dorado Arena' },
      { label: 'Control', val: 'Cero morados oscuros lúgubres' }
    ],
    waMessage: 'Hola, me interesa el kit de papelería coordinada'
  },
  {
    id: 'pack-03',
    category: 'packs',
    categoryLabel: 'Packs de Lanzamiento',
    title: 'Vista Cenital de Piezas Terminadas & Portatrajes',
    desc: 'Perspectiva aérea limpia con luz natural que evidencia la calidad del troquelado y corte litográfico en guillotina industrial y acabado de empaque.',
    badge: 'Control de Calidad QA',
    badgeClass: '',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/pack_03_vista_cenital.jpg',
    specs: [
      { label: 'Corte', val: 'Desfilar a escuadra perfecta' },
      { label: 'Revisión', val: 'Inspección presencial previa a entrega' }
    ],
    waMessage: 'Hola, deseo más información sobre el control de calidad en los packs de Alteza Real'
  },

  // ==========================================
  // --- GRUPO 7: ETIQUETAS COLGANTES / HANG TAGS (3) ---
  // ==========================================
  {
    id: 'hangtag-01',
    category: 'hangtags',
    categoryLabel: 'Etiquetas Colgantes (Hang Tags)',
    title: 'Opción 1: Hang Tag Alta Costura para Vestidos de Gala',
    desc: 'Etiqueta colgante en Propalcote 300g con perforación y cinta de satín para identificar código de prenda, talla, valor de alquiler/venta y estado "RESERVADO" en vestidos de 15 años y gala.',
    badge: 'Opción 1 · Alta Costura',
    badgeClass: 'badge-gold',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/boutique_01_hangtags_alta_costura.webp',
    specs: [
      { label: 'Sustrato', val: 'Propalcote 300g plastificado mate con ojalete' },
      { label: 'Uso Doble', val: 'Ficha de inventario exhibido + Etiqueta "RESERVADO"' },
      { label: 'Complemento', val: 'Cinta satín burdeos / champaña + QR WhatsApp' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 1 de Etiquetas Colgantes (Alta Costura Vestidos) para Alteza Real'
  },
  {
    id: 'hangtag-02',
    category: 'hangtags',
    categoryLabel: 'Etiquetas Colgantes (Hang Tags)',
    title: 'Opción 2: Hang Tag Sastrería & Trajes Formales',
    desc: 'Versión sobria y elegante pensada para la línea de smokings, trajes de grado y chambelanes. Proyecta rigor de sastrería con ficha técnica de talla y cuidados en el reverso.',
    badge: 'Opción 2 · Traje Formal',
    badgeClass: '',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/hangtag_02_traje_formal.webp',
    specs: [
      { label: 'Aplicación', val: 'Smokings, trajes de grado y corte de chambelanes' },
      { label: 'Sustrato', val: 'Propalcote 300g mate antirreflejo tiro y retiro' },
      { label: 'Reverso', val: 'Espacio para talla, código de inventario y estado' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 2 de Etiquetas Colgantes (Traje Formal & Sastrería) para Alteza Real'
  },
  {
    id: 'hangtag-03',
    category: 'hangtags',
    categoryLabel: 'Etiquetas Colgantes (Hang Tags)',
    title: 'Opción 3: Hang Tag Edición Lujo con Logo Dorado',
    desc: 'Acabado de colección premium con protagonismo del monograma AR en tono dorado/champagne, ideal para prendas de estreno exclusivo traídas de Bogotá.',
    badge: 'Opción 3 · Logo Dorado',
    badgeClass: 'badge-uv',
    hasUv: true,
    isVectorLogo: false,
    img: 'assets/mockups/hangtag_03_logo_dorado_lujo.webp',
    specs: [
      { label: 'Acabado', val: 'Mate sedoso + realce dorado / Reserva UV selectiva' },
      { label: 'Rol', val: 'Prendas de estreno VIP y vestidos 12 aros' },
      { label: 'Percepción', val: 'Eleva el valor percibido en el showroom' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 3 de Etiquetas Colgantes (Edición Lujo Logo Dorado) para Alteza Real'
  },

  // ==========================================
  // --- GRUPO 8: TARJETAS DE CITAS & PRUEBAS (3) ---
  // ==========================================
  {
    id: 'citas-01',
    category: 'tarjetas_citas',
    categoryLabel: 'Tarjetas de Citas & Pruebas',
    title: 'Opción 1: Tarjeta de Control de Citas · Estilo Marfil Clásico',
    desc: 'Tarjeta formato billetera (9 × 5 cm) con casillas dedicadas para Prueba 1, Ajustes de Taller, Retiro en Portatrajes y Devolución. Elimina olvidos de fechas en quinceañeras y graduandos.',
    badge: 'Opción 1 · Marfil Clásico',
    badgeClass: 'badge-gold',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/boutique_02_tarjetas_citas_pruebas.webp',
    specs: [
      { label: 'Formato', val: '9.0 × 5.0 cm (tamaño billetera, reverso escribible)' },
      { label: 'Campos', val: 'Prueba 1 · Ajuste Final · Entrega · Devolución · Abono' },
      { label: 'Beneficio', val: 'Reduce inasistencias y profesionaliza la agenda' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 1 de Tarjetas de Citas (Estilo Marfil Clásico) para Alteza Real'
  },
  {
    id: 'citas-02',
    category: 'tarjetas_citas',
    categoryLabel: 'Tarjetas de Citas & Pruebas',
    title: 'Opción 2: Tarjeta de Citas · Edición Boutique de Taller',
    desc: 'Composición editorial de alta legibilidad diseñada para entrega en mostrador junto al recibo de abono, integrando datos de contacto y recordatorio de puntualidad para entalle.',
    badge: 'Opción 2 · Edición Taller',
    badgeClass: '',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/citas_02_boutique_mesa.webp',
    specs: [
      { label: 'Sustrato', val: 'Opalina / Propalcote mate apto para bolígrafo' },
      { label: 'Estructura', val: 'Tiro institucional AR + Retiro tabla de 4 citas' },
      { label: 'Uso', val: 'Seguimiento de pruebas de vestido y chambelanes' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 2 de Tarjetas de Citas (Edición Boutique de Taller) para Alteza Real'
  },
  {
    id: 'citas-03',
    category: 'tarjetas_citas',
    categoryLabel: 'Tarjetas de Citas & Pruebas',
    title: 'Opción 3: Tarjeta de Citas · Estilo Elegante Contraste',
    desc: 'Variante refinada en contraste Burdeos y Marfil con jerarquía limpia de horarios y dirección en La Esmeralda, pensada para conservarse en la billetera hasta el día del evento.',
    badge: 'Opción 3 · Contraste Real',
    badgeClass: 'badge-uv',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/citas_03_marmol_elegante.webp',
    specs: [
      { label: 'Paleta', val: 'Vino Burdeos Real + Marfil cálido y oro' },
      { label: 'Geolocalización', val: 'Referencia Semáforos La Esmeralda + WhatsApp' },
      { label: 'Formato', val: '9.0 × 5.0 cm de alta durabilidad' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 3 de Tarjetas de Citas (Estilo Elegante Contraste) para Alteza Real'
  },

  // ==========================================
  // --- GRUPO 9: SOBRES DE CONTRATO LEY 1231 (3) ---
  // ==========================================
  {
    id: 'sobre-01',
    category: 'sobres_contrato',
    categoryLabel: 'Sobres de Contrato Ley 1231',
    title: 'Opción 1: Sobre Porteador Media Carta · Clásico Escritorio',
    desc: 'Sobre editorial a medida para entregar la copia oficial del talonario de alquiler junto con la tarjeta de citas y la tarjeta UV, sustituyendo la hoja suelta por una entrega de alta costura.',
    badge: 'Opción 1 · Clásico',
    badgeClass: 'badge-gold',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/boutique_03_sobre_contrato_ley1231.webp',
    specs: [
      { label: 'Medida', val: 'Media Carta (compatible con Talonario Oficial V1)' },
      { label: 'Contenido', val: 'Copia de contrato + tarjeta de citas + bono VIP' },
      { label: 'Sello', val: 'Compatible con sticker circular AR dorado' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 1 de Sobres de Contrato (Clásico Escritorio) para Alteza Real'
  },
  {
    id: 'sobre-02',
    category: 'sobres_contrato',
    categoryLabel: 'Sobres de Contrato Ley 1231',
    title: 'Opción 2: Sobre de Contrato · Edición Burdeos Editorial',
    desc: 'Propuesta con identidad visual protagonista en paleta institucional, ideal para reforzar el prestigio legal y el respaldo familiar al momento de firmar la reserva del vestido.',
    badge: 'Opción 2 · Editorial',
    badgeClass: '',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/sobre_02_edicion_burdeos.webp',
    specs: [
      { label: 'Sustrato', val: 'Papel bond 115g / cartulina fina con solapa en V' },
      { label: 'Impresión', val: 'Monograma AR en solapa y datos en pie de página' },
      { label: 'Impacto', val: 'Entrega solemne de documentos contractuales' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 2 de Sobres de Contrato (Edición Burdeos Editorial) para Alteza Real'
  },
  {
    id: 'sobre-03',
    category: 'sobres_contrato',
    categoryLabel: 'Sobres de Contrato Ley 1231',
    title: 'Opción 3: Sobre Protocolo de Entrega & Cierre Sellado',
    desc: 'Formato estilizado de protocolo boutique diseñado para sellarse con sticker troquelado AR al cierre de la cita, protegiendo recibos de abono y recomendaciones de cuidado de prenda.',
    badge: 'Opción 3 · Protocolo',
    badgeClass: 'badge-uv',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/sobre_03_cierre_protocolo.webp',
    specs: [
      { label: 'Función', val: 'Kit de bienvenida y respaldo documental del evento' },
      { label: 'Compatibilidad', val: 'Talonario 14 × 21.5 cm sin necesidad de doblar' },
      { label: 'Cierre', val: 'Solapa limpia lista para sello adhesivo AR' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 3 de Sobres de Contrato (Protocolo de Entrega) para Alteza Real'
  },

  // ==========================================
  // --- GRUPO 10: TARJETAS VIP "CORTE REAL" (3) ---
  // ==========================================
  {
    id: 'vip-01',
    category: 'tarjetas_vip',
    categoryLabel: 'Tarjetas VIP Corte Real',
    title: 'Opción 1: Tarjetas VIP Corte Real · Abanico de Referidos',
    desc: 'Bono físico de beneficio preferencial entregado a cada quinceañera o novia al reservar su vestido para invitar a sus chambelanes, padres e invitados a alquilar sus trajes en Alteza Real.',
    badge: 'Opción 1 · Abanico VIP',
    badgeClass: 'badge-uv',
    hasUv: true,
    isVectorLogo: false,
    img: 'assets/mockups/boutique_04_tarjetas_vip_corte_real.webp',
    specs: [
      { label: 'Objetivo', val: 'Captar de 4 a 8 acompañantes/chambelanes por evento' },
      { label: 'Sustrato', val: 'Propalcote 300g mate + acabado dorado / UV' },
      { label: 'Conversión', val: 'QR directo a agendamiento de grupo en WhatsApp' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 1 de Tarjetas VIP Corte Real (Abanico de Referidos) para Alteza Real'
  },
  {
    id: 'vip-02',
    category: 'tarjetas_vip',
    categoryLabel: 'Tarjetas VIP Corte Real',
    title: 'Opción 2: Tarjeta VIP · Presentación Mostrador Mármol',
    desc: 'Diseño de pase preferencial tipo membresía para exhibición en caja y entrega en mano a familias que cierran paquetes completos de 15 años, grados o bodas.',
    badge: 'Opción 2 · Membresía',
    badgeClass: 'badge-gold',
    hasUv: true,
    isVectorLogo: false,
    img: 'assets/mockups/vip_02_mostrador_marmol.webp',
    specs: [
      { label: 'Estética', val: 'Acabado de tarjeta exclusiva tipo club VIP' },
      { label: 'Beneficio', val: 'Descuento escalonado para corte de chambelanes' },
      { label: 'Sustrato', val: 'Cartulina rígida 300g plastificado mate sedoso' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 2 de Tarjetas VIP Corte Real (Presentación Mostrador) para Alteza Real'
  },
  {
    id: 'vip-03',
    category: 'tarjetas_vip',
    categoryLabel: 'Tarjetas VIP Corte Real',
    title: 'Opción 3: Tarjeta VIP · Edición Dorada de Invitación',
    desc: 'Versión ceremonial pensada para entregarse como invitación oficial a la corte de honor, reforzando el sentido de pertenencia y multiplicando el ticket promedio por fiesta.',
    badge: 'Opción 3 · Edición Dorada',
    badgeClass: 'badge-gold',
    hasUv: true,
    isVectorLogo: false,
    img: 'assets/mockups/vip_03_edicion_dorada.webp',
    specs: [
      { label: 'Rol Comercial', val: 'Herramienta de venta cruzada (cross-selling) en eventos' },
      { label: 'Personalización', val: 'Espacio para nombre de la quinceañera y fecha' },
      { label: 'Impacto', val: 'Alto valor percibido que evita que se deseche' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 3 de Tarjetas VIP Corte Real (Edición Dorada) para Alteza Real'
  },

  // ==========================================
  // --- GRUPO 11: BONOS DE REGALO / GIFT CARDS (3) ---
  // ==========================================
  {
    id: 'giftcard-01',
    category: 'gift_cards',
    categoryLabel: 'Bonos de Regalo (Gift Cards)',
    title: 'Opción 1: Gift Card Foil Dorado Clásico',
    desc: 'Certificado de regalo de lujo pensado para padrinos, abuelos y familiares que obsequian el alquiler del vestido de 15 años, traje de grado o accesorios, generando ventas anticipadas.',
    badge: 'Opción 1 · Foil Dorado',
    badgeClass: 'badge-gold',
    hasUv: true,
    isVectorLogo: false,
    img: 'assets/mockups/boutique_05_gift_card_foil_dorado.webp',
    specs: [
      { label: 'Presentación', val: 'Tarjeta rígida 300g en paleta Marfil / Burdeos / Oro' },
      { label: 'Uso', val: 'Regalo de padrinos para 15 años, grados y bodas' },
      { label: 'Control', val: 'Espacio para monto, beneficiaria, vigencia y firma' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 1 de Bonos de Regalo (Foil Dorado Clásico) para Alteza Real'
  },
  {
    id: 'giftcard-02',
    category: 'gift_cards',
    categoryLabel: 'Bonos de Regalo (Gift Cards)',
    title: 'Opción 2: Gift Card con Sobre a Juego',
    desc: 'Set completo de certificado + sobre coordinado listo para obsequiar en celebraciones familiares, convirtiendo el alquiler o abono en un regalo físico memorable.',
    badge: 'Opción 2 · Con Sobre',
    badgeClass: 'badge-uv',
    hasUv: true,
    isVectorLogo: false,
    img: 'assets/mockups/giftcard_02_sobre_juego.webp',
    specs: [
      { label: 'Incluye', val: 'Bono impreso 4x4 + sobre boutique a juego' },
      { label: 'Temporadas', val: 'Ideal para grados, diciembre, cumpleaños y 15 años' },
      { label: 'Flujo de Caja', val: 'Genera liquidez anticipada antes de la fecha del evento' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 2 de Bonos de Regalo (Gift Card con Sobre a Juego) para Alteza Real'
  },
  {
    id: 'giftcard-03',
    category: 'gift_cards',
    categoryLabel: 'Bonos de Regalo (Gift Cards)',
    title: 'Opción 3: Gift Card Edición Gala & Corona Real',
    desc: 'Diseño ceremonial con marco dorado y tipografía de alta costura, pensado para bonos de alto monto o paquetes completos de vestuario y accesorios.',
    badge: 'Opción 3 · Edición Gala',
    badgeClass: 'badge-gold',
    hasUv: true,
    isVectorLogo: false,
    img: 'assets/mockups/giftcard_03_edicion_gala.webp',
    specs: [
      { label: 'Acabado', val: 'Plastificado mate sedoso + detalles dorados' },
      { label: 'Seguridad', val: 'Campo para consecutivo y sello oficial de la boutique' },
      { label: 'Formato', val: 'Tarjeta postal de lujo lista para entregar' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 3 de Bonos de Regalo (Edición Gala & Corona Real) para Alteza Real'
  },

  // ==========================================
  // --- GRUPO 12: STICKERS TROQUELADOS AR (3) ---
  // ==========================================
  {
    id: 'sticker-01',
    category: 'stickers',
    categoryLabel: 'Stickers Troquelados AR',
    title: 'Opción 1: Stickers de Cierre en Empaque Boutique',
    desc: 'Sellos adhesivos circulares de 4 a 5 cm con el monograma AR para cerrar cajas de tiaras/coronas, bolsas boutique y papel seda con acabado impecable a bajo costo por unidad.',
    badge: 'Opción 1 · Empaque',
    badgeClass: '',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/boutique_06_stickers_cierre_troquelados.webp',
    specs: [
      { label: 'Material', val: 'Vinilo adhesivo de alta adherencia con precorte circular' },
      { label: 'Medida', val: '4.0 a 5.0 cm de diámetro (listo para despegar)' },
      { label: 'Aplicación', val: 'Bolsas de accesorios, cajas de coronas y papel seda' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 1 de Stickers Troquelados (Empaque Boutique) para Alteza Real'
  },
  {
    id: 'sticker-02',
    category: 'stickers',
    categoryLabel: 'Stickers Troquelados AR',
    title: 'Opción 2: Trío de Variantes Cromáticas (Burdeos, Marfil y Oro)',
    desc: 'Planilla combinada con las 3 variantes oficiales de la paleta Alteza Real para adaptar el sello al color de cada bolsa, caja de regalo o prenda entregada.',
    badge: 'Opción 2 · 3 Variantes',
    badgeClass: 'badge-gold',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/sticker_02_tres_variantes.webp',
    specs: [
      { label: 'Colores', val: 'Vino Burdeos Real · Blanco Marfil · Oro Rosa' },
      { label: 'Versatilidad', val: 'Se adapta a empaques claros y oscuros sin perder contraste' },
      { label: 'Corte', val: 'Troquelado limpio en plotter de precisión' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 2 de Stickers Troquelados (Trío de Variantes Cromáticas) para Alteza Real'
  },
  {
    id: 'sticker-03',
    category: 'stickers',
    categoryLabel: 'Stickers Troquelados AR',
    title: 'Opción 3: Sello Adhesivo Circular para Sobres Burdeos',
    desc: 'Sticker tipo lacre moderno con monograma AR para sellar sobres de contrato Ley 1231 y sobres de Gift Cards, elevando la ceremonia de entrega al cliente.',
    badge: 'Opción 3 · Sello Sobre',
    badgeClass: 'badge-uv',
    hasUv: true,
    isVectorLogo: false,
    img: 'assets/mockups/sticker_03_sello_sobre_burdeos.webp',
    specs: [
      { label: 'Uso Clave', val: 'Cierre de solapa en sobres de contrato y bonos de regalo' },
      { label: 'Acabado', val: 'Vinilo mate / metalizado dorado resistente a humedad' },
      { label: 'Rentabilidad', val: 'Alto impacto visual con costo unitario mínimo' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 3 de Stickers Troquelados (Sello para Sobres Burdeos) para Alteza Real'
  },

  // ==========================================
  // --- GRUPO 13: HABLADORES ACRÍLICOS & MOSTRADOR (3) ---
  // ==========================================
  {
    id: 'hablador-01',
    category: 'habladores',
    categoryLabel: 'Habladores Acrílicos de Mostrador',
    title: 'Opción 1: Set de Habladores Acrílicos con Códigos QR',
    desc: 'Displays minimalistas en acrílico para vitrina y caja que conectan el tráfico físico de La Esmeralda con TikTok (@Altezareal10), WhatsApp y reseñas en Google Maps.',
    badge: 'Opción 1 · Set QR',
    badgeClass: 'badge-led',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/escaparate_01_habladores_acrilico_qr.webp',
    specs: [
      { label: 'Formato', val: 'Set de 3 habladores acrílicos A5 / 1/2 Carta' },
      { label: 'Funciones QR', val: 'Catálogo WhatsApp · TikTok Live · Reseña Google Maps' },
      { label: 'Fase 2B', val: 'Incluido en Nivel 1 Vitrina Esencial' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 1 de Habladores Acrílicos (Set con Códigos QR) para Alteza Real'
  },
  {
    id: 'hablador-02',
    category: 'habladores',
    categoryLabel: 'Habladores Acrílicos de Mostrador',
    title: 'Opción 2: Señalética Acrílica de Caja & Políticas de Reserva',
    desc: 'Habladores de mostrador en acrílico cristal con base estable para comunicar medios de pago, anticipo del 50% y horarios de prueba con estética boutique limpia.',
    badge: 'Opción 2 · Mostrador Caja',
    badgeClass: 'badge-gold',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/hablador_02_acrilico_mostrador.webp',
    specs: [
      { label: 'Material', val: 'Acrílico cristal 3 mm con inserto intercambiable HD' },
      { label: 'Ubicación', val: 'Escritorio de recepción y punto de pago' },
      { label: 'Ventaja', val: 'Evita hojas pegadas con cinta en paredes o vitrinas' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 2 de Habladores Acrílicos (Señalética de Caja) para Alteza Real'
  },
  {
    id: 'hablador-03',
    category: 'habladores',
    categoryLabel: 'Habladores Acrílicos de Mostrador',
    title: 'Opción 3: Display Publicitario Promocional de Vitrina',
    desc: 'Pieza de exhibición en mostrador diseñada para destacar promociones de temporada (Grados, 15 Años, Paquetes Chambelanes) frente a las familias que visitan el local.',
    badge: 'Opción 3 · Display Promo',
    badgeClass: '',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/hablador_03_display_promocional.webp',
    specs: [
      { label: 'Gráfica', val: 'Impresión fotográfica HD intercambiable por temporada' },
      { label: 'Enfoque', val: 'Promociones de combos de 15 años y grados' },
      { label: 'Durabilidad', val: 'Estructura rígida reutilizable todo el año' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 3 de Habladores Acrílicos (Display Promocional) para Alteza Real'
  },

  // ==========================================
  // --- GRUPO 14: SELLOS AUTOMÁTICOS OFICIALES (3) ---
  // ==========================================
  {
    id: 'sello-01',
    category: 'sellos',
    categoryLabel: 'Sellos Automáticos Oficiales',
    title: 'Opción 1: Sello Automático Institucional para Contratos',
    desc: 'Sello autoentintable con el monograma AR, razón social y datos de contacto para autenticar talonarios Ley 1231, recibos de abono y comprobantes de depósito en segundos.',
    badge: 'Opción 1 · Contratos',
    badgeClass: 'badge-gold',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/sello_01_estandar_contrato.webp',
    specs: [
      { label: 'Mecanismo', val: 'Carcasa automática autoentintable (Trodat / Shiny)' },
      { label: 'Tinta', val: 'Almohadilla recargable negra o vino burdeos' },
      { label: 'Uso', val: 'Validación instantánea de contratos y abonos' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 1 de Sello Automático (Institucional para Contratos) para Alteza Real'
  },
  {
    id: 'sello-02',
    category: 'sellos',
    categoryLabel: 'Sellos Automáticos Oficiales',
    title: 'Opción 2: Sello de Control de Entregas & Verificación',
    desc: 'Sello operativo de mostrador para marcar estado "PAGADO / RESERVADO / VERIFICADO" en copias de talonario y tarjetas de citas, agilizando la operación en días pico.',
    badge: 'Opción 2 · Control Caja',
    badgeClass: '',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/sello_02_control_entregas.webp',
    specs: [
      { label: 'Precisión', val: 'Caucho grabado láser de alta definición en 1 tinta' },
      { label: 'Función', val: 'Control interno de abonos, retiros y devoluciones' },
      { label: 'Durabilidad', val: 'Miles de impresiones nítidas antes de recargar' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 2 de Sello Automático (Control de Entregas) para Alteza Real'
  },
  {
    id: 'sello-03',
    category: 'sellos',
    categoryLabel: 'Sellos Automáticos Oficiales',
    title: 'Opción 3: Sello Monograma AR para Bolsas & Papelería',
    desc: 'Sello con protagonismo del monograma heráldico AR ideal para personalizar bolsas kraft/marfil, papel seda, etiquetas y sobres sin depender de grandes tirajes.',
    badge: 'Opción 3 · Monograma AR',
    badgeClass: 'badge-uv',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/sello_03_monograma_ar.webp',
    specs: [
      { label: 'Versatilidad', val: 'Estampa sobres, bolsas, etiquetas y tarjetas al instante' },
      { label: 'Grabado', val: 'Vector maestro AR a 1 tinta con corona nítida' },
      { label: 'Ahorro', val: 'Branding inmediato en cualquier empaque de papel' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 3 de Sello Automático (Monograma AR para Empaques) para Alteza Real'
  },

  // ==========================================
  // --- GRUPO 15: PENDONES ROLL-UP & DISPLAYS (3) ---
  // ==========================================
  {
    id: 'pendon-01',
    category: 'pendones',
    categoryLabel: 'Pendones Roll-Up & Displays',
    title: 'Opción 1: Pendón Roll-Up Showroom & TikTok Lives',
    desc: 'Estructura portátil con impresión en lona mate antirreflejo diseñada como fondo oficial para pruebas de vestidos, fotos del momento "¡Dije SÍ!" y transmisiones en vivo por TikTok.',
    badge: 'Opción 1 · Set TikTok Live',
    badgeClass: 'badge-gold',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/escaparate_02_pendon_rollup_showroom.webp',
    specs: [
      { label: 'Sustrato', val: 'Lona mate antirreflejo HD en estructura Roll-Up' },
      { label: 'Uso Clave', val: 'Fondo oficial de TikTok Lives y fotos de clientas' },
      { label: 'Portabilidad', val: 'Armado en 30 segundos con maleta de transporte' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 1 de Pendón Roll-Up (Showroom & TikTok Lives) para Alteza Real'
  },
  {
    id: 'pendon-02',
    category: 'pendones',
    categoryLabel: 'Pendones Roll-Up & Displays',
    title: 'Opción 2: Pendón Roll-Up Colección Gala & 15 Años',
    desc: 'Variante visual de alto impacto enfocada en destacar vestidos imperiales de estreno y servicios integrales (chambelanes + coreografía) en la entrada del local o ferias.',
    badge: 'Opción 2 · Colección Gala',
    badgeClass: 'badge-uv',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/pendon_02_rollup_gala.webp',
    specs: [
      { label: 'Medida Estándar', val: '85 × 200 cm (gran visibilidad peatonal)' },
      { label: 'Impresión', val: 'Alta resolución fotográfica con tintas resistentes' },
      { label: 'Ubicación', val: 'Acceso a boutique, centros comerciales o eventos' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 2 de Pendón Roll-Up (Colección Gala & 15 Años) para Alteza Real'
  },
  {
    id: 'pendon-03',
    category: 'pendones',
    categoryLabel: 'Pendones Roll-Up & Displays',
    title: 'Opción 3: Pendón Roll-Up Vitrina & Captación QR',
    desc: 'Diseño vertical limpio con jerarquía de marca, dirección en La Esmeralda y código QR grande para que transeúntes guarden el WhatsApp de Alteza Real al pasar.',
    badge: 'Opción 3 · Vitrina QR',
    badgeClass: 'badge-led',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/pendon_03_rollup_vitrina.webp',
    specs: [
      { label: 'Conversión', val: 'Código QR de gran formato escaneable a distancia' },
      { label: 'Estructura', val: 'Base de aluminio anodizado de alta estabilidad' },
      { label: 'Acabado', val: 'Mate profesional sin brillos molestos en cámara' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 3 de Pendón Roll-Up (Vitrina & Captación QR) para Alteza Real'
  },

  // ==========================================
  // --- GRUPO 16: PORTATRAJES DE GALA 12 AROS (3) ---
  // ==========================================
  {
    id: 'portatrajes-01',
    category: 'portatrajes',
    categoryLabel: 'Portatrajes de Gala 12 Aros',
    title: 'Opción 1: Portatrajes de Gran Formato (Exhibición de Gala)',
    desc: 'Forro protector antipolvo de gran formato con estampado del monograma AR y datos de contacto. Resguarda pedrería y tules en el transporte y convierte a cada familia en publicidad caminante.',
    badge: 'Opción 1 · Fuelle 12 Aros',
    badgeClass: 'badge-uv',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/escaparate_03_portatrajes_gala_12aros.webp',
    specs: [
      { label: 'Capacidad', val: 'Largo 160–180 cm con fuelle amplio para 12 aros' },
      { label: 'Material', val: 'Cambrel / TNT transpirable con cierre reforzado' },
      { label: 'Impacto', val: 'Publicidad móvil en La Esmeralda y salones de Popayán' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 1 de Portatrajes (Gran Formato 12 Aros) para Alteza Real'
  },
  {
    id: 'portatrajes-02',
    category: 'portatrajes',
    categoryLabel: 'Portatrajes de Gala 12 Aros',
    title: 'Opción 2: Portatrajes Colgado de Showroom Boutique',
    desc: 'Estilo editorial con estampado frontal limpio y abertura superior reforzada para gancho de exhibición, ideal para mantener un showroom uniforme y libre de polvo.',
    badge: 'Opción 2 · Showroom',
    badgeClass: 'badge-gold',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/portatrajes_02_colgado_boutique.webp',
    specs: [
      { label: 'Organización', val: 'Visor transparente superior para ficha de prenda' },
      { label: 'Estampado', val: 'Serigrafía textil nítida a 1 tinta de alta resistencia' },
      { label: 'Protección', val: 'Evita roces, polvo y enganches en tules y bordados' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 2 de Portatrajes (Colgado de Showroom) para Alteza Real'
  },
  {
    id: 'portatrajes-03',
    category: 'portatrajes',
    categoryLabel: 'Portatrajes de Gala 12 Aros',
    title: 'Opción 3: Portatrajes Plegable de Entrega en Mostrador',
    desc: 'Diseño con manijas reforzadas que permite doblar el portatrajes como maletín elegante al momento de la entrega en caja, facilitando el traslado en carro o taxi.',
    badge: 'Opción 3 · Tipo Maletín',
    badgeClass: '',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/portatrajes_03_entrega_mostrador.webp',
    specs: [
      { label: 'Ergonomía', val: 'Asas superiores e inferiores para plegado cómodo' },
      { label: 'Experiencia', val: 'Entrega limpia tipo boutique internacional en mostrador' },
      { label: 'Reutilizable', val: 'Alta resistencia para múltiples ciclos de alquiler' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 3 de Portatrajes (Plegable de Entrega) para Alteza Real'
  },

  // ==========================================
  // --- GRUPO 17: BOLSAS BOUTIQUE DE LUJO (3) ---
  // ==========================================
  {
    id: 'bolsa-01',
    category: 'bolsas_boutique',
    categoryLabel: 'Bolsas Boutique de Lujo',
    title: 'Opción 1: Bolsa Boutique de Regalo & Accesorios',
    desc: 'Bolsa rígida de papel fino con cordón trenzado y logotipo Alteza Real, ideal para entregar tiaras, coronas, guantes, ramos, velos y accesorios complementarios del evento.',
    badge: 'Opción 1 · Regalo Lujo',
    badgeClass: 'badge-gold',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/bolsa_01_boutique_regalo.webp',
    specs: [
      { label: 'Sustrato', val: 'Propalcote / Cartulina fina laminada mate con refuerzo' },
      { label: 'Manijas', val: 'Cordón de seda / cinta satín a tono institucional' },
      { label: 'Uso', val: 'Tiaras, coronas, joyería, guantes y detalles' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 1 de Bolsas Boutique (Bolsa de Regalo & Accesorios) para Alteza Real'
  },
  {
    id: 'bolsa-02',
    category: 'bolsas_boutique',
    categoryLabel: 'Bolsas Boutique de Lujo',
    title: 'Opción 2: Shopping Bag Vertical con Cordón Trenzado',
    desc: 'Formato vertical estilizado con gran presencia de marca para salidas de compra y venta directa de prendas, multiplicando la recordación de Alteza Real en las calles de Popayán.',
    badge: 'Opción 2 · Shopping Bag',
    badgeClass: 'badge-uv',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/bolsa_02_shopping_cordon.webp',
    specs: [
      { label: 'Formato', val: 'Bolsa vertical boutique con base reforzada' },
      { label: 'Acabado', val: 'Paleta Marfil / Burdeos + monograma AR protagónico' },
      { label: 'Impacto', val: 'Publicidad ambulante elegante de alta recordación' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 2 de Bolsas Boutique (Shopping Bag Vertical) para Alteza Real'
  },
  {
    id: 'bolsa-03',
    category: 'bolsas_boutique',
    categoryLabel: 'Bolsas Boutique de Lujo',
    title: 'Opción 3: Bolsa Edición Compacta para Kit de Entrega',
    desc: 'Versión compacta de acabado minimalista para entregar el paquete de accesorios y papelería (sobre de contrato + tarjeta de citas + bono Corte Real) en un solo empaque.',
    badge: 'Opción 3 · Kit Entrega',
    badgeClass: '',
    hasUv: false,
    isVectorLogo: false,
    img: 'assets/mockups/bolsa_03_edicion_accesorios.webp',
    specs: [
      { label: 'Uso', val: 'Kit de entrega de accesorios + papelería oficial' },
      { label: 'Complemento', val: 'Ideal para combinar con papel seda y sticker AR' },
      { label: 'Presentación', val: 'Experiencia unboxing memorable para cada familia' }
    ],
    waMessage: 'Hola Tambonito, elijo la Opción 3 de Bolsas Boutique (Edición Compacta Kit Entrega) para Alteza Real'
  }
];

// 2. INICIALIZACIÓN DEL DOM
document.addEventListener('DOMContentLoaded', () => {
  renderProductGrid(PRODUCTS_DATA);
  setupFilterTabs();
  setupLightbox();
  setupCardLighting();
  setupAvisoAsesoria();
  setupHeroLogoInteractive();
  setupFooterInteractions();
});

// MAPA DE MICRO-COPY NEURO-ATÓMICO ( <= 14 PALABRAS · FLUIDEZ COGNITIVA + IMPACTO LÍMBICO )
// La descripción técnica extensa permanece intacta exclusivamente dentro del Modal Lightbox.
const NEURO_ATOMIC_HOOKS = {
  'logo-01': 'Matriz pura a 1 tinta para timbrado legal, sellos secos y bordado nítido.',
  'logo-02': 'Tono heráldico insignia que imprime autoridad real en papelería y bolsas de lujo.',
  'logo-03': 'Acabado champagne luminoso diseñado para foil metalizado, acrílico LED y terciopelo.',
  'tarjeta-01': 'Mate aterciopelado con relieve brillante UV que proyecta estatus inmediato al tacto.',
  'tarjeta-02': 'Formato vertical disruptivo con QR directo que eleva un 40% la recordación.',
  'tarjeta-03': 'Pureza marfil de inspiración nupcial para quinceañeras, novias y citas diurnas.',
  'flyer-01': 'Impacto visual en pareja para captar graduandos, smokings y galas con QR directo.',
  'flyer-02': 'Activa reservas tempranas destacando vestidos de estreno de 12 aros y chambelanes.',
  'flyer-03': 'Contraste burdeos y oro que posiciona el showroom en los semáforos de La Esmeralda.',
  'aviso-01': 'Volumen corpóreo 3D con halo cálido LED de máxima distinción arquitectónica.',
  'aviso-02': 'Luminosidad continua y sellado intemperie de alta visibilidad día y noche.',
  'aviso-03': 'Doble impacto: base retroiluminada con monograma AR en relieve físico a 60 metros.',
  'pack-01': 'Coherencia táctil absoluta unificando tarjetas UV, volantes y respaldo legal.',
  'pack-02': 'Armonía editorial entre acabados mate sedosos, reserva UV y papel autocopiante.',
  'pack-03': 'Corte industrial a escuadra perfecta verificado pieza por pieza antes de entrega.',
  'hangtag-01': 'Identifica talla, código y estado «RESERVADO» elevando el valor percibido en percha.',
  'hangtag-02': 'Sobriedad de sastrería europea para smokings, trajes de grado y corte de honor.',
  'hangtag-03': 'Sello dorado distintivo para destacar colecciones de estreno traídas de Bogotá.',
  'citas-01': 'Cuatro casillas de control en billetera que eliminan olvidos de entalle y entrega.',
  'citas-02': 'Respaldo inmediato en mostrador para agendar pruebas de vestido y chambelanes.',
  'citas-03': 'Contraste elegante de alta conservación hasta el día del evento y devolución.',
  'sobre-01': 'Transforma la entrega del contrato Ley 1231 en una ceremonia de alta costura.',
  'sobre-02': 'Presencia institucional en burdeos que refuerza la seriedad jurídica del alquiler.',
  'sobre-03': 'Formato exacto media carta sin dobleces, listo para sellar con lacre adhesivo AR.',
  'vip-01': 'Convierte cada vestido reservado en 4 a 8 alquileres extra de chambelanes e invitados.',
  'vip-02': 'Pase tipo membresía exclusiva para familias que contratan paquetes completos.',
  'vip-03': 'Invitación dorada para la corte de honor que multiplica el ticket promedio por fiesta.',
  'giftcard-01': 'Captura liquidez anticipada convirtiendo padrinos y abuelos en compradores de bonos.',
  'giftcard-02': 'Certificado rígido con sobre coordinado listo para obsequiar en fechas especiales.',
  'giftcard-03': 'Marco ceremonial de gala diseñado para obsequios familiares de alto valor.',
  'sticker-01': 'Cierre impecable en papel seda, cajas de tiaras y bolsas con costo mínimo unitario.',
  'sticker-02': 'Tres variantes cromáticas listas para contrastar sobre empaques claros u oscuros.',
  'sticker-03': 'Efecto sello real en solapas de contratos y bonos que eleva el unboxing.',
  'hablador-01': 'Conecta el mostrador físico con TikTok Live, catálogo WhatsApp y Google Maps.',
  'hablador-02': 'Comunica anticipo del 50% y políticas en caja sin papeles pegados en vitrina.',
  'hablador-03': 'Destaca paquetes de temporada frente a cada familia que ingresa al showroom.',
  'sello-01': 'Autentica contratos Ley 1231 y comprobantes de depósito en un solo toque.',
  'sello-02': 'Agiliza el control de «PAGADO / RESERVADO» en mostrador durante horas pico.',
  'sello-03': 'Personaliza bolsas, sobres y papel seda al instante sin depender de grandes tirajes.',
  'pendon-01': 'Escenario antirreflejo oficial para TikTok Lives y fotos del momento «¡Dije SÍ!».',
  'pendon-02': 'Presencia vertical de 2 metros para captar miradas en entrada y ferias locales.',
  'pendon-03': 'Código QR de gran formato escaneable desde el andén en La Esmeralda.',
  'portatrajes-01': 'Protege faldas de 12 aros y convierte cada traslado en publicidad caminante.',
  'portatrajes-02': 'Mantiene el showroom uniforme, libre de polvo y con visor superior de prenda.',
  'portatrajes-03': 'Plegado ergonómico tipo maletín para entrega impecable y traslado cómodo.',
  'bolsa-01': 'Empaque rígido con cordón de seda para coronas, tiaras, guantes y joyería.',
  'bolsa-02': 'Presencia vertical de boutique que proyecta prestigio por las calles de Popayán.',
  'bolsa-03': 'Reúne contrato, tarjeta de citas y accesorios en una sola entrega memorable.'
};

// 3. RENDERIZADO DEL GRID DE PRODUCTOS (DISEÑO ATÓMICO + NEUROMARKETING)
function renderProductGrid(items) {
  const grid = document.getElementById('productGrid');
  grid.innerHTML = '';

  let lastCategory = null;
  let categoryIndex = 0;

  items.forEach((item, index) => {
    // Insertar encabezado monumental centrado por cada categoría (sin numeración decorativa superior — /impeccable Regla #8)
    if (item.category !== lastCategory) {
      lastCategory = item.category;
      const header = document.createElement('div');
      header.className = 'category-row-header';
      header.setAttribute('data-category', item.category);
      header.innerHTML = `
        <h3 class="category-row-title">${item.categoryLabel}</h3>
        <span class="category-row-subtitle">Tres propuestas visuales de alta precisión · Clic para ampliar a 300 DPI</span>
      `;
      grid.appendChild(header);
    }

    const card = document.createElement('article');
    card.className = `product-card ${item.hasUv ? 'has-uv' : ''} ${item.isVectorLogo ? 'is-vector-logo' : ''} ${item.themeClass || ''}`;
    card.setAttribute('data-category', item.category);

    const shortTitle = item.title.replace(/^Opción\s+\d+:\s*/i, '');
    const neuroCopy = NEURO_ATOMIC_HOOKS[item.id] || (item.desc.split('.')[0] + '.');
    const primarySpec = item.specs && item.specs[0] ? item.specs[0].val.split('(')[0].trim() : '300 DPI';

    card.innerHTML = `
      <div class="product-thumb-wrap" onclick="openLightbox(${index})" title="Clic para ampliar en alta definición">
        <img src="${item.img}" alt="${shortTitle}" class="product-img" loading="lazy">
        <div class="product-overlay-zoom">
          <span>Ampliar Muestra 300 DPI</span>
        </div>
      </div>
      <div class="product-body">
        <h4 class="product-name" onclick="openLightbox(${index})" style="cursor: pointer;" title="Clic para ver ficha técnica completa">${shortTitle}</h4>
        <p class="product-desc">${neuroCopy}</p>
        <div class="product-atomic-meta">${primarySpec}</div>
        <div class="product-footer">
          <button type="button" class="btn-card-inspect" onclick="openLightbox(${index})" title="Abrir ficha técnica y especificaciones completas">
            <span>Ver Ficha Técnica &amp; Alta Resolución</span>
          </button>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });

  // Re-enlazar el efecto luminoso dinámico
  setupCardLighting();
}

// 4. LÓGICA DE FILTRADO POR CATEGORÍAS (TABS CON ACCESIBILIDAD ARIA)
function setupFilterTabs() {
  const tabs = document.querySelectorAll('.filter-tab');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      const filter = tab.getAttribute('data-filter');
      const cards = document.querySelectorAll('.product-card');
      const headers = document.querySelectorAll('.category-row-header');

      headers.forEach(header => {
        const cat = header.getAttribute('data-category');
        header.style.display = (filter === 'all' || cat === filter) ? 'flex' : 'none';
      });

      cards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.35s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

// 5. EFECTO INTERACTIVO LUMINOSO REACTIVO AL MOUSE (SPOTLIGHT AURORA TRACKING)
function setupCardLighting() {
  const cards = document.querySelectorAll('.product-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--glow-x', `${x}px`);
      card.style.setProperty('--glow-y', `${y}px`);
      card.style.setProperty('--glow-opacity', '1');
    });

    card.addEventListener('mouseleave', () => {
      card.style.setProperty('--glow-opacity', '0');
    });
  });
}

// 6. LIGHTBOX MODAL DE ALTA DEFINICIÓN
let currentLightboxIndex = 0;

function setupLightbox() {
  const modal = document.getElementById('lightboxModal');
  const closeBtn = document.getElementById('lightboxClose');
  const backdrop = document.getElementById('lightboxBackdrop');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');

  if (!modal) return;

  closeBtn.addEventListener('click', closeLightbox);
  backdrop.addEventListener('click', closeLightbox);

  prevBtn.addEventListener('click', () => navigateLightbox(-1));
  nextBtn.addEventListener('click', () => navigateLightbox(1));

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
  });
}

function openLightbox(index) {
  currentLightboxIndex = index;
  updateLightboxContent(index);

  const modal = document.getElementById('lightboxModal');
  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const modal = document.getElementById('lightboxModal');
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function navigateLightbox(direction) {
  currentLightboxIndex = (currentLightboxIndex + direction + PRODUCTS_DATA.length) % PRODUCTS_DATA.length;
  updateLightboxContent(currentLightboxIndex);
}

function updateLightboxContent(index) {
  const item = PRODUCTS_DATA[index];
  if (!item) return;

  const img = document.getElementById('lightboxImg');
  const cat = document.getElementById('lightboxCategory');
  const title = document.getElementById('lightboxTitle');
  const desc = document.getElementById('lightboxDesc');
  const specsWrap = document.getElementById('lightboxSpecs');
  const waBtn = document.getElementById('lightboxWaBtn');

  img.src = item.img;
  img.alt = item.title;
  cat.textContent = item.categoryLabel;
  title.textContent = item.title;
  desc.textContent = item.desc;

  specsWrap.innerHTML = `
    <h4 class="specs-heading">Ficha Técnica & Parámetros</h4>
    <ul class="specs-list">
      ${item.specs.map(s => `<li><span class="spec-label">${s.label}:</span> <span class="spec-val">${s.val}</span></li>`).join('')}
    </ul>
  `;

  const waUrl = `https://wa.me/573226190088?text=${encodeURIComponent(item.waMessage)}`;
  waBtn.href = waUrl;

  const imageWrap = document.querySelector('.lightbox-image-wrap');
  if (imageWrap) {
    if (item.themeClass === 'logo-theme-negro') {
      imageWrap.style.background = 'radial-gradient(circle, #FFFFFF 0%, #F5F1EA 100%)';
    } else if (item.themeClass === 'logo-theme-burdeos') {
      imageWrap.style.background = 'radial-gradient(circle, #FFFDF9 0%, #EDE1D8 100%)';
    } else if (item.themeClass === 'logo-theme-ororosa') {
      imageWrap.style.background = 'radial-gradient(circle, #2B0710 0%, #0D0205 100%)';
    } else {
      imageWrap.style.background = '#111111';
    }
  }
}

// 6.1 VISOR MODAL DE ALTA RESOLUCIÓN PARA EL TALONARIO OFICIAL V1
function openTalonarioModal() {
  const talonarioItem = {
    title: 'Talonario Oficial de Facturación & Orden de Alquiler (V1)',
    categoryLabel: 'Documento Litográfico Oficial · Fase 1 Entregada',
    desc: 'Orden de Alquiler y Factura Comercial con mérito ejecutivo bajo la Ley 1231 de 2008. Formato Media Carta (14 × 21.5 cm) en papel químico autocopiante (Original blanco + Copia color) con foliado en tinta roja, matriz logística de 4 fechas, checklist de accesorios, cláusula penal de $7.000 COP/día y captura biométrica de huella dactilar.',
    img: 'assets/talonario/talonario_v1_alta_definicion.png',
    specs: [
      { label: 'Formato de Pliego', val: 'Media Carta (14.0 × 21.5 cm)' },
      { label: 'Sustrato', val: 'Papel Químico Autocopiante (Original + Copia)' },
      { label: 'Foliado Consecutivo', val: 'Tinta Roja Numerada (Nº 0001 en adelante)' },
      { label: 'Marco Jurídico', val: 'Ley 1231 de 2008 (Mérito Ejecutivo / Título Valor)' },
      { label: 'Penalidad de Mora', val: '$7.000 COP por día calendario de retraso' },
      { label: 'Garantía & Reserva', val: '50% Anticipo obligatorio + Depósito reembolsable' },
      { label: 'Biometría', val: 'Recuadro de Huella Dactilar (Índice Derecho)' },
      { label: 'Tiraje Aprobado', val: '10 Talonarios (50 juegos duplicados c/u)' }
    ],
    waMessage: 'Hola Smith (Tambonito), estuve revisando el Talonario Oficial V1 en la vitrina de Alteza Real y deseo confirmar los detalles de impresión de los 10 talonarios.'
  };

  const img = document.getElementById('lightboxImg');
  const cat = document.getElementById('lightboxCategory');
  const title = document.getElementById('lightboxTitle');
  const desc = document.getElementById('lightboxDesc');
  const specsWrap = document.getElementById('lightboxSpecs');
  const waBtn = document.getElementById('lightboxWaBtn');
  const modal = document.getElementById('lightboxModal');

  if (!modal) return;

  img.src = talonarioItem.img;
  img.alt = talonarioItem.title;
  cat.textContent = talonarioItem.categoryLabel;
  title.textContent = talonarioItem.title;
  desc.textContent = talonarioItem.desc;

  specsWrap.innerHTML = `
    <h4 class="specs-heading">Ficha Técnica & Parámetros Legales</h4>
    <ul class="specs-list">
      ${talonarioItem.specs.map(s => `<li><span class="spec-label">${s.label}:</span> <span class="spec-val">${s.val}</span></li>`).join('')}
    </ul>
  `;

  const waUrl = `https://wa.me/573226190088?text=${encodeURIComponent(talonarioItem.waMessage)}`;
  waBtn.href = waUrl;

  const imageWrap = document.querySelector('.lightbox-image-wrap');
  if (imageWrap) {
    imageWrap.style.background = '#1E1E1E';
  }

  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

window.openTalonarioModal = openTalonarioModal;

// 7. SIMULADOR DE ASESORÍA PARA AVISO LUMINOSO
function setupAvisoAsesoria() {
  const diametroSlider = document.getElementById('diametroRange');
  const diametroVal = document.getElementById('diametroVal');
  const chasisSelect = document.getElementById('chasisSelect');
  const ledSelect = document.getElementById('ledSelect');
  const precioEst = document.getElementById('precioEstimado');
  const btnSolicitar = document.getElementById('btnSolicitarAviso');

  if (!diametroSlider || !chasisSelect || !ledSelect || !precioEst) return;

  function calcularEstimado() {
    const diametro = parseInt(diametroSlider.value, 10);
    diametroVal.textContent = `${diametro} cm`;

    // Base según diámetro
    let base = 380000;
    if (diametro === 70) base = 480000;
    if (diametro === 80) base = 580000;
    if (diametro === 90) base = 690000;

    // Adicional chasis
    const chasis = chasisSelect.value;
    let extraChasis = 0;
    if (chasis === 'poste') extraChasis = 120000;
    if (chasis === 'fachada') extraChasis = 60000;
    if (chasis === 'pedestal') extraChasis = 90000;

    // Adicional LED
    const led = ledSelect.value;
    let extraLed = 0;
    if (led === 'ip65') extraLed = 50000;
    if (led === 'rgb') extraLed = 90000;

    const total = base + extraChasis + extraLed;
    precioEst.textContent = `$${total.toLocaleString('es-CO')} COP`;

    if (btnSolicitar) {
      const msg = `Hola Tambonito, deseo cotizar el Aviso LED circular de ${diametro} cm con soporte ${chasis} y módulos ${led} para Alteza Real (Estimado aprox: $${total.toLocaleString('es-CO')} COP)`;
      btnSolicitar.href = `https://wa.me/573226190088?text=${encodeURIComponent(msg)}`;
    }
  }

  diametroSlider.addEventListener('input', calcularEstimado);
  chasisSelect.addEventListener('change', calcularEstimado);
  ledSelect.addEventListener('change', calcularEstimado);

  calcularEstimado();
}

// 7. INTERACTIVIDAD LUMINOSA EN EL LOGO MAESTRO (DORADO LÍQUIDO)
function setupHeroLogoInteractive() {
  const spotlight = document.getElementById('heroLogoSpotlight');
  if (!spotlight) return;

  spotlight.addEventListener('mousemove', (e) => {
    const rect = spotlight.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    spotlight.style.setProperty('--mouse-glow-x', `${x.toFixed(1)}%`);
    spotlight.style.setProperty('--mouse-glow-y', `${y.toFixed(1)}%`);
  });

  spotlight.addEventListener('mouseleave', () => {
    spotlight.style.setProperty('--mouse-glow-x', '50%');
    spotlight.style.setProperty('--mouse-glow-y', '50%');
  });
}

// 8. INTERACCIONES DEL PIE DE PÁGINA (SIMBIOSIS TAMBONITO × ALTEZA REAL)
function setupFooterInteractions() {
  const inspectBtn = document.getElementById('btnFooterInspectPack');
  const footerImg = document.getElementById('footerMockupImg');

  const handleOpenPackInspect = () => {
    const packIndex = PRODUCTS_DATA.findIndex(p => p.id === 'pack-01');
    if (packIndex !== -1) {
      openLightbox(packIndex);
    } else {
      openLightbox(0);
    }
  };

  if (inspectBtn) {
    inspectBtn.addEventListener('click', handleOpenPackInspect);
  }

  if (footerImg) {
    footerImg.style.cursor = 'pointer';
    footerImg.title = 'Clic para inspeccionar el Pack de Entrega Integral en Alta Resolución';
    footerImg.addEventListener('click', handleOpenPackInspect);
  }
}

// 9. VISOR DE LÁMINAS TÉCNICAS DEL MANUAL DE IDENTIDAD
const MANUAL_SHEETS_DATA = [
  {
    title: 'Lámina 01: Construcción Geométrica & Área de Reserva',
    desc: 'Retícula del monograma AR, proporción de ligadura lírica y margen de respeto perimetral equivalente a la altura de la corona.',
    img: 'assets/manual_identidad/Lamina_01_Construccion_y_Area_Reserva_1080x1080.webp',
    categoryLabel: 'Manual de Identidad Oficial (1080×1080)'
  },
  {
    title: 'Lámina 02: Variaciones de Marca & Fondos Permitidos',
    desc: 'Comportamiento del logotipo sobre Blanco Marfil (#FAF6F0), Vino Burdeos (#581826), Negro Carbón y Rosa Cuarzo.',
    img: 'assets/manual_identidad/Lamina_02_Variaciones_de_Marca_y_Fondos_1080x1080.webp',
    categoryLabel: 'Manual de Identidad Oficial (1080×1080)'
  },
  {
    title: 'Lámina 03: Aplicación Textil, Marquillas & Etiquetas',
    desc: 'Normativa técnica para marquillas tejidas en hilo damasco, etiquetas colgantes en propalcote y estampación en cintas de empaque.',
    img: 'assets/manual_identidad/Lamina_03_Aplicacion_Textil_y_Marquillas_1080x1080.webp',
    categoryLabel: 'Manual de Identidad Oficial (1080×1080)'
  },
  {
    title: 'Lámina 04: Papelería Comercial & Talonario Legal',
    desc: 'Despliegue de tarjetas de visita con Reserva UV brillante y formato Media Carta para talonarios con blindaje Ley 1231.',
    img: 'assets/manual_identidad/Lamina_04_Papeleria_Comercial_y_Talonario_1080x1080.webp',
    categoryLabel: 'Manual de Identidad Oficial (1080×1080)'
  },
  {
    title: 'Lámina 05: Packaging de Lujo, Portatrajes & Bolsas',
    desc: 'Diseño para forros portatrajes antipolvo con cierre reforzado, bolsas boutique con manija de cordón y papel seda brandeado.',
    img: 'assets/manual_identidad/Lamina_05_Packaging_Portatrajes_y_Entrega_1080x1080.webp',
    categoryLabel: 'Manual de Identidad Oficial (1080×1080)'
  },
  {
    title: 'Lámina 06: Señalética Exterior & Vitrina Comercial',
    desc: 'Proyección para aviso circular luminoso LED de 60 a 90 cm para poste y vinilos decorativos para vitrina en La Esmeralda.',
    img: 'assets/manual_identidad/Lamina_06_Senaletica_Exterior_y_Vitrina_1080x1080.webp',
    categoryLabel: 'Manual de Identidad Oficial (1080×1080)'
  }
];

function openManualSheetModal(index) {
  const sheet = MANUAL_SHEETS_DATA[index];
  if (!sheet) return;

  const img = document.getElementById('lightboxImg');
  const cat = document.getElementById('lightboxCategory');
  const title = document.getElementById('lightboxTitle');
  const desc = document.getElementById('lightboxDesc');
  const specsWrap = document.getElementById('lightboxSpecs');
  const waBtn = document.getElementById('lightboxWaBtn');
  const modal = document.getElementById('lightboxModal');

  if (img) {
    img.src = sheet.img;
    img.alt = sheet.title;
  }
  if (cat) cat.textContent = sheet.categoryLabel;
  if (title) title.textContent = sheet.title;
  if (desc) desc.textContent = sheet.desc;
  if (specsWrap) {
    specsWrap.innerHTML = '<span class="strip-pill">Vectorial 300 DPI</span><span class="strip-pill">Normativa Aprobada</span><span class="strip-pill highlight">Alta Costura</span>';
  }
  if (waBtn) {
    const msg = `Hola Tambonito, deseo consultar sobre la especificación técnica de la ${sheet.title} para Alteza Real.`;
    waBtn.href = `https://wa.me/573226190088?text=${encodeURIComponent(msg)}`;
  }

  if (modal) {
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
}

// 8. VISOR LIGHTBOX PARA LOS 4 MÓDULOS VISUALES DE FASE 3 (GOOGLE FLOW STUDIO)
const FASE3_MODULES_DATA = [
  {
    title: 'Módulo 3A · Google Maps #1 + Sesión Fotográfica Real',
    categoryLabel: 'Escalamiento Digital · Fase 3A',
    desc: 'Posicionamiento local dominante en Popayán: verificación oficial de ficha en La Esmeralda eliminando confusión con homónimos, sesión fotográfica real de 15 vestidos de 12 aros, smoking y fachada, y sistema QR en mostrador para consolidar más de 30 reseñas verificadas.',
    img: 'assets/mockups/fase3_01_google_maps_popayan.webp',
    specs: [
      { label: 'Canal Principal', val: 'Google Business Profile & Google Maps Local SEO' },
      { label: 'Producción Visual', val: '15 fotografías reales de gala en alta definición' },
      { label: 'Inversión', val: '$650.000 COP (Anticipo 50%: $325.000 COP)' }
    ],
    waMessage: 'Hola Smith (Tambonito), revisé la vista práctica del Módulo 3A (Google Maps #1 + Fotos Reales) y deseo activarlo para Alteza Real.'
  },
  {
    title: 'Módulo 3B · Catálogo Web Ultrarrápido (<0.8s) por Talla y Evento',
    categoryLabel: 'Escalamiento Digital · Fase 3B',
    desc: 'Vitrina móvil B2C de alta costura con carga inferior a 0.8 segundos: permite filtrar vestidos de 15 años (6, 8 y 12 aros), smoking, trajes de chambelanes y paquetes de vals por talla y color desde el celular, con agendamiento directo y cumplimiento Ley 1581 / SIC 001-2025.',
    img: 'assets/mockups/fase3_02_catalogo_web_movil.webp',
    specs: [
      { label: 'Velocidad Móvil', val: 'First Contentful Paint < 0.8s en red 4G' },
      { label: 'Filtros Activos', val: 'Tipo de evento, talla, línea cromática y corte' },
      { label: 'Inversión', val: '$850.000 COP (Anticipo 50%: $425.000 COP)' }
    ],
    waMessage: 'Hola Smith (Tambonito), revisé la vista práctica del Módulo 3B (Catálogo Web B2C <0.8s) y deseo activarlo para Alteza Real.'
  },
  {
    title: 'Módulo 3C · Concierge WhatsApp IA 24/7 + Encuesta Pos-Evento',
    categoryLabel: 'Automatización Conversacional · Fase 3C',
    desc: 'Integración oficial en Meta WhatsApp Cloud API directa (cero riesgo de bloqueo): captura al instante los prospectos que escriben durante y después de los TikTok Lives, filtra fecha del evento y talla, agenda cita en La Esmeralda y dispara encuesta CX de 1 toque 24h después del evento.',
    img: 'assets/mockups/fase3_03_concierge_whatsapp_ia.webp',
    specs: [
      { label: 'Infraestructura', val: 'Meta WhatsApp Cloud API Oficial + Horario Ley 2300' },
      { label: 'Fidelización CX', val: 'Encuesta automática de satisfacción 24h pos-evento' },
      { label: 'Inversión', val: '$1.450.000 COP (Anticipo 50%: $725.000 COP)' }
    ],
    waMessage: 'Hola Smith (Tambonito), revisé la vista práctica del Módulo 3C (Concierge WhatsApp IA 24/7) y deseo activarlo para Alteza Real.'
  },
  {
    title: 'Módulo 3D · Agenda Anti-Doble Reserva & Tablero CREMAS',
    categoryLabel: 'Operaciones con Datos · Fase 3D',
    desc: 'Sincroniza el consecutivo del talonario físico Ley 1231 con un calendario operativo inteligente que bloquea automáticamente días de prueba, evento y lavandería por prenda, alimentando un Tablero Ejecutivo CREMAS con la rentabilidad neta real de cada vestido.',
    img: 'assets/mockups/fase3_04_agenda_tablero_cremas.webp',
    specs: [
      { label: 'Control Operativo', val: 'Bloqueo automático de entalle, evento y lavandería' },
      { label: 'Analítica CREMAS', val: 'Rotación y margen neto real por prenda (>35%)' },
      { label: 'Inversión', val: '$1.350.000 COP (Anticipo 50%: $675.000 COP)' }
    ],
    waMessage: 'Hola Smith (Tambonito), revisé la vista práctica del Módulo 3D (Agenda Anti-Doble Reserva y Tablero CREMAS) y deseo activarlo para Alteza Real.'
  }
];

function openFase3Modal(index) {
  const mod = FASE3_MODULES_DATA[index];
  if (!mod) return;

  const img = document.getElementById('lightboxImg');
  const cat = document.getElementById('lightboxCategory');
  const title = document.getElementById('lightboxTitle');
  const desc = document.getElementById('lightboxDesc');
  const specsWrap = document.getElementById('lightboxSpecs');
  const waBtn = document.getElementById('lightboxWaBtn');
  const modal = document.getElementById('lightboxModal');

  if (!modal) return;

  img.src = mod.img;
  img.alt = mod.title;
  cat.textContent = mod.categoryLabel;
  title.textContent = mod.title;
  desc.textContent = mod.desc;

  specsWrap.innerHTML = `
    <h4 class="specs-heading">Especificación Operativa &amp; Alcance</h4>
    <ul class="specs-list">
      ${mod.specs.map(s => `<li><span class="spec-label">${s.label}:</span> <span class="spec-val">${s.val}</span></li>`).join('')}
    </ul>
  `;

  waBtn.href = `https://wa.me/573226190088?text=${encodeURIComponent(mod.waMessage)}`;

  const imageWrap = document.querySelector('.lightbox-image-wrap');
  if (imageWrap) {
    imageWrap.style.background = '#0D0205';
  }

  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

window.openFase3Modal = openFase3Modal;

// 9. ESCUDO DE PROPIEDAD INTELECTUAL (ANTI-DESCARGA, ANTI-ARRASTRE & DISUASIÓN DE CAPTURA)
function setupContentProtectionShield() {
  const shieldOverlay = document.getElementById('captureShieldOverlay');
  let shieldTimer = null;

  function triggerCaptureShield() {
    document.body.classList.add('tb-capture-lock');
    if (shieldOverlay) {
      shieldOverlay.classList.add('active');
      shieldOverlay.setAttribute('aria-hidden', 'false');
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText('Propiedad intelectual protegida © Tambonito Consultoría & Diseño (Ley 23 de 1982).').catch(() => {});
    }
    clearTimeout(shieldTimer);
    shieldTimer = setTimeout(() => {
      document.body.classList.remove('tb-capture-lock');
      if (shieldOverlay) {
        shieldOverlay.classList.remove('active');
        shieldOverlay.setAttribute('aria-hidden', 'true');
      }
    }, 2200);
  }

  // Bloquear menú contextual (Guardar imagen como...) sobre imágenes, tarjetas y visores
  document.addEventListener('contextmenu', (e) => {
    if (e.target.closest('img, .product-card, .lightbox-modal, .talonario-paper-display, .media-card-frame, .preview-frame')) {
      e.preventDefault();
    }
  });

  // Bloquear arrastre de imágenes al escritorio
  document.addEventListener('dragstart', (e) => {
    if (e.target.tagName === 'IMG' || e.target.closest('.product-thumb-wrap, .lightbox-image-wrap')) {
      e.preventDefault();
    }
  });

  // Interceptar PrintScreen, atajos de recorte, guardado HTML e impresión
  window.addEventListener('keyup', (e) => {
    if (e.key === 'PrintScreen' || e.keyCode === 44) {
      triggerCaptureShield();
    }
  });

  window.addEventListener('keydown', (e) => {
    const key = (e.key || '').toLowerCase();
    if (e.key === 'PrintScreen') {
      triggerCaptureShield();
    }
    if ((e.ctrlKey || e.metaKey) && (key === 's' || key === 'p' || key === 'u')) {
      e.preventDefault();
      triggerCaptureShield();
    }
    if ((e.metaKey || e.ctrlKey) && e.shiftKey && (key === 's' || key === '3' || key === '4')) {
      triggerCaptureShield();
    }
  });

  if (shieldOverlay) {
    shieldOverlay.addEventListener('click', () => {
      document.body.classList.remove('tb-capture-lock');
      shieldOverlay.classList.remove('active');
      shieldOverlay.setAttribute('aria-hidden', 'true');
    });
  }
}

document.addEventListener('DOMContentLoaded', setupContentProtectionShield);

// =========================================================================
// SPEC-022 & SPEC-023: SHOWROOM INMERSIVO DE LOS 8 ESTILOS DE AVISOS LED
// =========================================================================
const AVISOS_ESTILOS_DATA = {
  'estilo-01': {
    nombre: 'Base Acrílico Opal Iluminado + Acrílico Oro Rosa Espejo (Ref. BEKIME)',
    refTaller: 'BEKIME',
    desc: 'Placa posterior de acrílico opal traslúcido de 4 mm con iluminación LED difusa cálida (3000K). Monograma AR y tipografía en corte láser de acrílico oro rosa espejo de 3 mm montados en relieve de 5 mm con halo perimetral suave.',
    materiales: 'Acrílico opal difusor 4mm, acrílico oro rosa espejo 3mm, módulo LED Samsung IP65 3000K, anclaje posterior oculto.',
    img: 'assets/mockups/aviso_var03_hibrido_relieve_bicapa.webp',
    alt: 'Simulación del aviso acrílico en estilo Base Opal Iluminado y Oro Rosa Espejo (Ref. BEKIME) para Alteza Real',
    imgMacro: 'assets/mockups/aviso_macro_01_bekime.webp',
    altMacro: 'Detalle macro de letra «A» en acrílico oro rosa espejo 3mm biselado sobre base opal iluminada (Ref. BEKIME)',
    haloColor: 'rgba(229, 178, 122, 0.34)',
    accentColor: '#E5B27A',
    bgTint: 'rgba(54, 18, 22, 0.68)',
    watermarkBg: 'BEKIME',
    spec1Val: '3000K',
    spec1Label: 'LED IP65 Cálido',
    spec2Val: '3 + 4 mm',
    spec2Label: 'Oro Rosa & Opal',
    luzDefault: 'Cálida Boutique (3000K)',
    waTexto: '01. Base Opal + Oro Rosa (BEKIME)'
  },
  'estilo-02': {
    nombre: 'Cantoneras Acrílico Iluminadas + Letras Acero Inoxidable (Ref. RIA)',
    refTaller: 'RIA',
    desc: 'Letras corpóreas en acero inoxidable satinado cepillado montadas sobre cantos de acrílico difusor que proyectan halo de luz periférica LED hacia el muro y laterales.',
    materiales: 'Acero inoxidable 304 satinado cepillado, cantos en acrílico cristal/opal, tira LED perimetral cálida, anclaje de escuadra oculta.',
    img: 'assets/mockups/aviso_var01_letras_corporeas_3d_halo.webp',
    alt: 'Simulación del aviso con cantoneras acrílicas iluminadas y letras en acero inoxidable (Ref. RIA) para Alteza Real',
    imgMacro: 'assets/mockups/aviso_macro_02_ria.webp',
    altMacro: 'Detalle macro de letra «A» en acero inoxidable 304 cepillado con cantonera acrílica iluminada (Ref. RIA)',
    haloColor: 'rgba(218, 228, 240, 0.28)',
    accentColor: '#DCE6F2',
    bgTint: 'rgba(26, 30, 38, 0.72)',
    watermarkBg: 'ACERO',
    spec1Val: '4000K',
    spec1Label: 'Halo Neutro Inox',
    spec2Val: 'Acero 304',
    spec2Label: 'Satinado & Cristal',
    luzDefault: 'Blanco Neutro Elegante (4500K)',
    waTexto: '02. Cantoneras Iluminadas + Acero Inox (RIA)'
  },
  'estilo-03': {
    nombre: 'Letra Volumétrica / Frente Opal / Cantoneras Negras (Ref. Medipiel)',
    refTaller: 'Medipiel',
    desc: 'Tipografía corpórea de 8 cm de profundidad. Frente en acrílico opal blanco difusor con rotulación directa; laterales y cantoneras en aluminio negro mate micro-esmaltado que concentran la luz hacia el frente.',
    materiales: 'Frente acrílico opal 3mm, cantoneras aluminio negro mate micro-esmaltado 8cm, módulos LED de alta potencia, sellado anti-humedad IP65.',
    img: 'assets/mockups/aviso_led_01_nocturno.jpg',
    alt: 'Simulación del aviso con letra volumétrica frente opal y cantonera negra (Ref. Medipiel) para Alteza Real',
    imgMacro: 'assets/mockups/aviso_macro_03_medipiel.webp',
    altMacro: 'Detalle macro de letra «A» corpórea de 8cm con cantonera de aluminio negro mate y frente opal (Ref. Medipiel)',
    haloColor: 'rgba(232, 236, 244, 0.28)',
    accentColor: '#F3D27A',
    bgTint: 'rgba(22, 18, 24, 0.78)',
    watermarkBg: 'VOLUMEN',
    spec1Val: '8 cm',
    spec1Label: 'Profundidad Real',
    spec2Val: 'Aluminio',
    spec2Label: 'Cantonera Negra',
    luzDefault: 'Blanco Neutro Elegante (4500K)',
    waTexto: '03. Volumétrico Negro + Frente Opal (Medipiel)'
  },
  'estilo-04': {
    nombre: 'Aviso Fondo Opal Iluminado + Vinilo Alta Adherencia (Ref. Donde Laurita)',
    refTaller: 'Donde Laurita',
    desc: 'Caja de luz silueteada termoformada con fondo total en acrílico opal retroiluminado. Rotulación en vinilo fundición de alta adherencia con líneas perimetrales en burdeos y dorado.',
    materiales: 'Acrílico opal termoformado 4mm, vinilo fundición exterior anti-UV, módulos LED perimetrales 12V, perfil estructural en aluminio.',
    img: 'assets/mockups/aviso_var02_caja_luz_slim_led.webp',
    alt: 'Simulación del aviso caja de luz fondo opal con vinilo (Ref. Donde Laurita) para Alteza Real',
    imgMacro: 'assets/mockups/aviso_macro_04_colonial.webp',
    altMacro: 'Detalle macro de caja circular iluminada con herrería colonial negra y difusor opal cálido (Ref. Donde Laurita)',
    haloColor: 'rgba(224, 168, 108, 0.34)',
    accentColor: '#F0C07A',
    bgTint: 'rgba(46, 22, 16, 0.72)',
    watermarkBg: 'COLONIAL',
    spec1Val: '3000K',
    spec1Label: 'Difusión Continua',
    spec2Val: 'Opal 4mm',
    spec2Label: 'Termoformado UV',
    luzDefault: 'Cálida Boutique (3000K)',
    waTexto: '04. Fondo Opal + Vinilo (Donde Laurita)'
  },
  'estilo-05': {
    nombre: "Fondo Madera Roble CNC / Letras Volumétricas Opal LED (Ref. Levi's)",
    refTaller: "Levi's",
    desc: "Panel base en madera noble ranurada en CNC con veta cálida vista. Letras corpóreas fresadas en acrílico opal con iluminación interna individual y cantoneras en tono oscuro.",
    materiales: "Tablero de roble macizo tratado para intemperie, letras acrílico opal 10mm, micro-LEDs interiores cálidos, fijaciones mecánicas ocultas.",
    img: "assets/mockups/aviso_var05_interior_recepcion_cristal.webp",
    alt: "Simulación del aviso fondo madera CNC y letras opal iluminadas (Ref. Levi's) para Alteza Real",
    imgMacro: "assets/mockups/aviso_macro_05_bekime_detalle.webp",
    altMacro: "Detalle macro del relieve biselado y halo cálido perimetral sobre sustrato boutique (Ref. Levi's)",
    haloColor: 'rgba(212, 156, 98, 0.35)',
    accentColor: '#E6B87A',
    bgTint: 'rgba(44, 24, 14, 0.74)',
    watermarkBg: 'ROBLE',
    spec1Val: 'CNC 3D',
    spec1Label: 'Roble Ranurado',
    spec2Val: '10 mm',
    spec2Label: 'Opal Corpóreo',
    luzDefault: 'Cálida Boutique (3000K)',
    waTexto: "05. Madera Roble CNC + Opal (Levi's)"
  },
  'estilo-06': {
    nombre: 'Acero Inoxidable Corpóreo + Retroiluminación Halo (Ref. Superdry)',
    refTaller: 'Superdry',
    desc: 'Fabricación en chapa de acero inoxidable doblada y pulida con acabado satinado. Letras corpóreas retroiluminadas hacia el muro mediante separadores flotantes de 25 mm.',
    materiales: 'Chapa de acero inoxidable 304 doblada y soldada, espárragos separadores de 25mm, luz LED posterior de halo rasante cálido.',
    img: 'assets/mockups/aviso_led_02_poste_bandera.jpg',
    alt: 'Simulación del aviso en acero inoxidable corpóreo con halo posterior (Ref. Superdry) para Alteza Real',
    imgMacro: 'assets/mockups/aviso_macro_06_ria_detalle.webp',
    altMacro: 'Detalle macro de letra «A» en acero inoxidable 304 con soldadura limpia y luz rasante de muro (Ref. Superdry)',
    haloColor: 'rgba(216, 226, 240, 0.28)',
    accentColor: '#E2EAF4',
    bgTint: 'rgba(24, 28, 36, 0.74)',
    watermarkBg: 'HALO',
    spec1Val: '25 mm',
    spec1Label: 'Separador Flotante',
    spec2Val: 'Inox 304',
    spec2Label: 'Soldadura Pulida',
    luzDefault: 'Blanco Neutro Elegante (4500K)',
    waTexto: '06. Acero Inoxidable Corpóreo (Superdry)'
  },
  'estilo-07': {
    nombre: 'Bicapa Acrílico Alto Brillo + Madera Natural CNC (Ref. MIC)',
    refTaller: 'MIC',
    desc: 'Composición arquitectónica bicapa: base estructural en acrílico oscuro de alto brillo y superposición de marcos y letras esculpidas en madera natural CNC o calado a ras milimétrico.',
    materiales: 'Placa base acrílico negro/vino espejo 5mm, apliques CNC fresados, iluminación indirecta embutida a ras, perfilería oculta.',
    img: 'assets/mockups/aviso_var04_bandera_circular_bifacial.webp',
    alt: 'Simulación del aviso bicapa acrílico alto brillo y madera CNC (Ref. MIC) para Alteza Real',
    imgMacro: 'assets/mockups/aviso_macro_07_blackout.webp',
    altMacro: 'Detalle macro del calado CNC a 45 grados sobre sustrato oscuro con acrílico opal embutido a ras (Ref. MIC)',
    haloColor: 'rgba(168, 27, 38, 0.36)',
    accentColor: '#F2C97D',
    bgTint: 'rgba(42, 8, 16, 0.76)',
    watermarkBg: 'BICAPA',
    spec1Val: '45° CNC',
    spec1Label: 'Bisel Milimétrico',
    spec2Val: '5 mm',
    spec2Label: 'Acrílico Alto Brillo',
    luzDefault: 'Blanco Neutro Elegante (4500K)',
    waTexto: '07. Bicapa Acrílico + Madera (MIC)'
  },
  'estilo-08': {
    nombre: 'Tótem Paleta / Lollipop Autoportante (Poste a Suelo)',
    refTaller: 'Tótem Paleta / Lollipop',
    desc: 'Estructura exterior autoportante con poste tubular de acero estructural de 2.2 m en pintura electrostática negra mate anclado al piso con brida. Sostiene caja luminosa bifacial LED de alto impacto en andén.',
    materiales: 'Poste tubular de acero estructural 2.2m, platina con pernos de anclaje a piso, caja luminosa bifacial acrílico opal 4mm, LED IP65.',
    img: 'assets/mockups/aviso_estilo_08_paleta_lollipop.webp',
    alt: 'Simulación exterior del aviso Tótem Paleta / Lollipop autoportante con poste a suelo para Alteza Real',
    imgMacro: 'assets/mockups/aviso_macro_08_paleta_lollipop.webp',
    altMacro: 'Detalle macro de letras corpóreas luminosas y unión estructural en caja paleta de Alteza Real',
    haloColor: 'rgba(212, 175, 55, 0.35)',
    accentColor: '#E5C358',
    bgTint: 'rgba(38, 12, 18, 0.76)',
    watermarkBg: 'LOLLIPOP',
    spec1Val: '2.2 m',
    spec1Label: 'Poste Estructural',
    spec2Val: 'Bifacial',
    spec2Label: 'Anclaje a Piso',
    luzDefault: 'Cálida Boutique (3000K)',
    waTexto: '08. Tótem Paleta / Lollipop (Poste a Suelo)'
  }
};

function setupAvisosConfigurador() {
  const ESTILO_ORDER = ['estilo-01', 'estilo-02', 'estilo-03', 'estilo-04', 'estilo-05', 'estilo-06', 'estilo-07', 'estilo-08'];
  const stageEl = document.getElementById('aviso-asesoria');
  const estiloPills = document.querySelectorAll('#estiloPills .pill-btn');
  const diametroPills = document.querySelectorAll('#diametroPills .pill-btn');
  const luzPills = document.querySelectorAll('#luzPills .pill-btn');
  const soportePills = document.querySelectorAll('#soportePills .pill-btn');

  const previewFrame = document.getElementById('showroomPreviewFrame');
  const previewImg = document.getElementById('avisoPreviewImg');
  const bgWatermark = document.getElementById('showroomBgWatermark');
  const refLabel = document.getElementById('estiloRefLabel');
  const estiloNombre = document.getElementById('estiloNombre');
  const estiloDesc = document.getElementById('estiloDesc');
  const estiloMateriales = document.getElementById('estiloMateriales');

  const toggleMacroBtn = document.getElementById('toggleVistaMacro');
  const vistaThumb = document.getElementById('vistaSwitchThumb');
  const vistaLabel = document.getElementById('vistaSwitchLabel');
  const vistaSub = document.getElementById('vistaSwitchSub');
  const vistaModeBtns = document.querySelectorAll('.vista-mode-btn');

  const progressFill = document.getElementById('showroomProgressFill');
  const counterEl = document.getElementById('showroomCounter');
  const prevBtn = document.getElementById('btnShowroomPrev');
  const nextBtn = document.getElementById('btnShowroomNext');

  const specVal1 = document.getElementById('specVal1');
  const specLbl1 = document.getElementById('specLbl1');
  const specVal2 = document.getElementById('specVal2');
  const specLbl2 = document.getElementById('specLbl2');

  const summaryEl = document.getElementById('asesoriaSummary');
  const waBtn = document.getElementById('btnAvisoWaDirect');

  if (!estiloPills.length || !previewImg) return;

  let currentEstilo = 'estilo-01';
  let currentVista = 'fachada';
  let currentDiametro = '70 cm';
  let currentLuz = 'Cálida Boutique (3000K)';
  let currentSoporte = 'Abrazaderas para Poste Vial (Semáforo)';
  let switchTimer = null;

  function syncPillActive(pills, attrName, activeValue) {
    pills.forEach(p => {
      const matches = p.getAttribute(attrName) === activeValue;
      p.classList.toggle('active', matches);
      if (p.hasAttribute('aria-pressed')) {
        p.setAttribute('aria-pressed', matches ? 'true' : 'false');
      }
    });
  }

  function updateAvisoDisplay(animate = true) {
    const data = AVISOS_ESTILOS_DATA[currentEstilo] || AVISOS_ESTILOS_DATA['estilo-01'];
    const idx = Math.max(0, ESTILO_ORDER.indexOf(currentEstilo));
    const isMacro = currentVista === 'macro';

    // Halo reactivo dinámico según estilo y temperatura seleccionada
    if (stageEl) {
      const haloColor = currentLuz.includes('4500K') ? 'rgba(226, 236, 248, 0.30)' : data.haloColor;
      stageEl.style.setProperty('--halo-glow', haloColor);
      stageEl.style.setProperty('--stage-accent', data.accentColor);
      stageEl.style.setProperty('--stage-bg-tint', data.bgTint);
    }

    if (bgWatermark) bgWatermark.textContent = data.watermarkBg;
    if (refLabel) refLabel.textContent = `MANUFACTURA TALLER · REF. ${data.refTaller.toUpperCase()}`;
    if (estiloNombre) estiloNombre.textContent = data.nombre;
    if (estiloDesc) estiloDesc.textContent = data.desc;
    if (estiloMateriales) estiloMateriales.innerHTML = `<strong>Materiales:</strong> ${data.materiales}`;

    if (specVal1) specVal1.textContent = data.spec1Val;
    if (specLbl1) specLbl1.textContent = data.spec1Label;
    if (specVal2) specVal2.textContent = data.spec2Val;
    if (specLbl2) specLbl2.textContent = data.spec2Label;

    // Cambio de imagen con transición fluida sin saltos CLS
    const targetSrc = isMacro ? data.imgMacro : data.img;
    const targetAlt = isMacro ? data.altMacro : data.alt;
    if (previewFrame) previewFrame.classList.toggle('is-macro', isMacro);

    if (previewImg) {
      if (animate) {
        clearTimeout(switchTimer);
        previewImg.classList.add('is-switching');
        switchTimer = setTimeout(() => {
          previewImg.src = targetSrc;
          previewImg.alt = targetAlt;
          previewImg.classList.remove('is-switching');
        }, 140);
      } else {
        previewImg.src = targetSrc;
        previewImg.alt = targetAlt;
      }
    }

    // Sincronizar conmutador inferior izquierdo y tabs
    if (toggleMacroBtn) {
      toggleMacroBtn.setAttribute('aria-pressed', isMacro ? 'true' : 'false');
    }
    if (vistaThumb) {
      vistaThumb.src = isMacro ? data.img : data.imgMacro;
      vistaThumb.alt = isMacro ? data.alt : data.altMacro;
    }
    if (vistaLabel) {
      vistaLabel.textContent = isMacro ? 'Volver a Vista Fachada' : 'Ver Detalle Macro · Letra «A»';
    }
    if (vistaSub) {
      vistaSub.textContent = isMacro ? 'Encuadre completo del aviso instalado' : 'Zoom milimétrico de materialidad';
    }
    vistaModeBtns.forEach(btn => {
      const btnVista = btn.getAttribute('data-vista');
      const active = btnVista === currentVista;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    // Barra de progreso y contador 01 / 08
    if (progressFill) {
      progressFill.style.width = `${((idx + 1) / ESTILO_ORDER.length) * 100}%`;
    }
    if (counterEl) {
      counterEl.textContent = `0${idx + 1} / 0${ESTILO_ORDER.length}`;
    }

    syncPillActive(estiloPills, 'data-estilo', currentEstilo);

    const vistaEtiqueta = isMacro ? 'Detalle Macro (Letra A)' : 'Vista Fachada';
    if (summaryEl) {
      summaryEl.innerHTML = `Configuración: <strong>${data.waTexto} · ${vistaEtiqueta} · ${currentDiametro} · ${currentLuz} · ${currentSoporte}</strong>`;
    }

    if (waBtn) {
      const msg = `Hola Tambonito, deseo cotización para Alteza Real (iniciando con 50% de anticipo) del Aviso LED en Estilo: ${data.waTexto}, Vista revisada: ${vistaEtiqueta}, Medida: ${currentDiametro}, Luz: ${currentLuz}, Soporte: ${currentSoporte}.`;
      waBtn.href = `https://wa.me/573226190088?text=${encodeURIComponent(msg)}`;
    }
  }

  function selectEstilo(estiloId) {
    currentEstilo = AVISOS_ESTILOS_DATA[estiloId] ? estiloId : 'estilo-01';
    const data = AVISOS_ESTILOS_DATA[currentEstilo];
    if (data && data.luzDefault) {
      currentLuz = data.luzDefault;
      syncPillActive(luzPills, 'data-val', currentLuz);
    }
    if (currentEstilo === 'estilo-08') {
      currentSoporte = 'Poste Tubular Anclado a Suelo (Lollipop)';
      syncPillActive(soportePills, 'data-val', currentSoporte);
    }
    updateAvisoDisplay(true);
  }

  estiloPills.forEach(pill => {
    pill.addEventListener('click', () => {
      selectEstilo(pill.getAttribute('data-estilo') || 'estilo-01');
    });
  });

  if (toggleMacroBtn) {
    toggleMacroBtn.addEventListener('click', () => {
      currentVista = currentVista === 'fachada' ? 'macro' : 'fachada';
      updateAvisoDisplay(true);
    });
  }

  vistaModeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetVista = btn.getAttribute('data-vista');
      if (targetVista && targetVista !== currentVista) {
        currentVista = targetVista;
        updateAvisoDisplay(true);
      }
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      const idx = ESTILO_ORDER.indexOf(currentEstilo);
      const prevIdx = (idx - 1 + ESTILO_ORDER.length) % ESTILO_ORDER.length;
      selectEstilo(ESTILO_ORDER[prevIdx]);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const idx = ESTILO_ORDER.indexOf(currentEstilo);
      const nextIdx = (idx + 1) % ESTILO_ORDER.length;
      selectEstilo(ESTILO_ORDER[nextIdx]);
    });
  }

  if (stageEl) {
    stageEl.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        const idx = ESTILO_ORDER.indexOf(currentEstilo);
        selectEstilo(ESTILO_ORDER[(idx - 1 + ESTILO_ORDER.length) % ESTILO_ORDER.length]);
      } else if (e.key === 'ArrowRight') {
        const idx = ESTILO_ORDER.indexOf(currentEstilo);
        selectEstilo(ESTILO_ORDER[(idx + 1) % ESTILO_ORDER.length]);
      }
    });
  }

  diametroPills.forEach(pill => {
    pill.addEventListener('click', () => {
      currentDiametro = pill.getAttribute('data-val') || '70 cm';
      syncPillActive(diametroPills, 'data-val', currentDiametro);
      updateAvisoDisplay(false);
    });
  });

  luzPills.forEach(pill => {
    pill.addEventListener('click', () => {
      currentLuz = pill.getAttribute('data-val') || 'Cálida Boutique (3000K)';
      syncPillActive(luzPills, 'data-val', currentLuz);
      updateAvisoDisplay(false);
    });
  });

  soportePills.forEach(pill => {
    pill.addEventListener('click', () => {
      currentSoporte = pill.getAttribute('data-val') || 'Abrazaderas para Poste Vial (Semáforo)';
      syncPillActive(soportePills, 'data-val', currentSoporte);
      updateAvisoDisplay(false);
    });
  });

  updateAvisoDisplay(false);
}

document.addEventListener('DOMContentLoaded', setupAvisosConfigurador);





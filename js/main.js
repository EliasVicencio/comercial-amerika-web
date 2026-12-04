/* ============================================
   AMERIKA - JavaScript principal
   Multi-idioma (ES / EN / PT-BR)
   + Menú móvil + Modal
   + Filtro de marcas + Control de edad + Formulario

   Español: idioma principal.
   Inglés y portugués brasileño: idiomas adicionales.
   ============================================ */

(function () {
  'use strict';

  const DEFAULT_LANG = 'es';
  const SUPPORTED_LANGS = ['es', 'en', 'pt'];
  const STORAGE_KEY = 'amerika-lang';

  const translations = {
    es: {
      // ---------- Navegación / comunes ----------
      'nav.home': 'Inicio',
      'nav.brands': 'Nuestras marcas',
      'nav.about': 'Quiénes somos',
      'nav.route': 'Cómo trabajamos',
      'nav.contact': 'Contáctanos',
      'nav.distribute': 'Distribuye con nosotros',
      'nav.menu': 'Menú',
      'nav.menu.close': 'Cerrar menú',
      'aria.lang': 'Seleccionar idioma',
      'aria.nav.left': 'Menú principal izquierda',
      'aria.nav.right': 'Menú principal derecha',
      'aria.stats': 'Cifras de Comercial Amerika',
      'common.close': 'Cerrar',
      'footer.legal': 'Comercial Amerika SpA · RUT 78.474.378-0',
      'footer.contactline': 'contacto@comercialamerika.cl · Tel./WhatsApp +56 9 5610 0329',
      'footer.location': 'Colina, Región Metropolitana · Chile',
      'footer.rights': '© 2026 Comercial Amerika SpA. Todos los derechos reservados.',
      'footer.age': 'Venta de alcohol prohibida a menores de 18 años.',
      'footer.privacy': 'Política de privacidad',
      'footer.nav.title': 'Navegación',
      'footer.team': 'Nuestro equipo',
      'footer.brands.title': 'Nuestras marcas',
      'footer.allbrands': 'Todas nuestras marcas',
      'footer.info.title': 'Información',
      'footer.contactinfo': 'Información de contacto',
      'footer.description': 'Potenciamos marcas y conectamos productos con nuevos mercados. Desarrollamos oportunidades comerciales para impulsar su crecimiento.',
      'wa.aria': 'Escríbenos por WhatsApp',

      // ---------- Títulos de página / SEO ----------

      'page.index.title': 'Importación y distribución de marcas en Chile | Comercial Amerika',
      'page.index.desc': 'Desarrollamos, importamos y distribuimos marcas de alimentos y bebidas en Chile, con estrategia comercial, posicionamiento y ejecución en punto de venta.',

      'page.brands.title': 'Portafolio de marcas | Comercial Amerika',
      'page.brands.desc': 'Conoce nuestro portafolio de marcas de alimentos y bebidas: DrinkBall, Pink Moon, Comary y Vieira. Desarrollo y distribución de marcas en Chile.',

      'page.about.title': 'Quiénes somos | Comercial Amerika',
      'page.about.desc': 'Conoce Comercial Amerika, empresa especializada en el desarrollo y posicionamiento de marcas de consumo masivo en Chile. Nuestra historia, misión y valores.',

      'page.route.title': 'Desarrollo y distribución de marcas | Comercial Amerika',
      'page.route.desc': 'Soluciones para marcas en Chile: importación, gestión normativa, estrategia comercial por canal, distribución y ejecución en punto de venta.',

      'page.contact.title': 'Contacto comercial y distribución | Comercial Amerika',
      'page.contact.desc': '¿Buscas un distribuidor en Chile o incorporar nuevas marcas a tu negocio? Contacta al equipo comercial de Comercial Amerika.',

      'page.team.title': 'Equipo directivo | Comercial Amerika',
      'page.team.desc': 'Conoce al equipo directivo de Comercial Amerika y a las personas que lideran el desarrollo y la distribución de nuestras marcas.',

      'page.drinkball.title': 'DrinkBall Chile – Cócteles RTD | Comercial Amerika',
      'page.drinkball.desc': 'Conoce DrinkBall, marca brasileña de cócteles listos para beber de Comary. Portafolio e información comercial para distribuidores y negocios en Chile.',

      'page.pinkmoon.title': 'Pink Moon Chile – Bebidas frisantes | Comercial Amerika',
      'page.pinkmoon.desc': 'Conoce Pink Moon, marca brasileña de bebidas frisantes de Comary. Portafolio e información comercial para distribuidores y negocios en Chile.',

      // ---------- Inicio ----------
      'hero.label': 'Chile · Perú · Argentina',
      'hero.title': 'Llevamos grandes marcas a la mesa de Chile y la Región Andina',
      'hero.subtitle': 'Comercial Amerika desarrolla y posiciona marcas de alto potencial para el mercado chileno y la región',
      'hero.cta1': 'Ver nuestras marcas',
      'hero.cta2': 'Distribuye con nosotros',
      'hero.rot1': 'Cobertura real: supermercados, conveniencia, canal tradicional y HORECA',
      'hero.kicker': 'Potenciadora de marcas de consumo masivo',
      'hero.headline': 'Potenciamos y desarrollamos marcas para conquistar mercados',
      'impact.title': 'Marcas que se venden solas',
      'impact.cta': 'Ver portafolio',
      'hero.image': '[VIDEO CORTO O CARRUSEL: góndola con productos · bodega en Colina · brindis con DrinkBall]',
      'paths.brand.title': 'Soy una marca o fabricante',
      'paths.brand.text': 'Busco un socio comercial para posicionar mi marca de alimentos o bebidas en Chile.',
      'paths.brand.cta': 'Ver cómo trabajamos',
      'paths.client.title': 'Soy cliente',
      'paths.client.text': 'Quiero comprar para mi supermercado, almacén, tienda de conveniencia o negocio HORECA.',
      'paths.client.cta': 'Quiero comprar',
      'stats.years.lbl': 'años en consumo masivo',
      'stats.countries.lbl': 'países',
      'stats.brands.lbl': 'marcas en portafolio',
      'stats.sku.lbl': 'SKU en grandes cadenas',
      'stats.pv.lbl': 'puntos de venta',
      'allies.title': 'Trabajamos con',
      'brands.title': 'Nuestras marcas',
      'brands.note': 'Logos en blanco sobre fondo uniforme (pedir material a Comary y demás fabricantes).',
      'brands.drinkball.name': 'DrinkBall',
      'brands.drinkball.desc': 'Cócteles listos para beber · RTD',
      'brands.pinkmoon.name': 'Pink Moon',
      'brands.pinkmoon.desc': 'Frisante · Experiencia y estilo', 'featured.label': 'Lanzamiento',
      'featured.title': 'DrinkBall y Pink Moon llegan a Chile',
      'featured.text': 'En Comercial Amerika nos enorgullece anunciar nuestra alianza estratégica con Comary, empresa brasileña especializada en la exportación de bebidas tropicales, que apuesta por expandir su presencia y llevar sus productos al mercado chileno. Esta colaboración representa una nueva oportunidad para conectar mercados, acercar nuevos sabores a Chile y fortalecer los lazos comerciales entre ambos países. ¡Comercial Amerika y Comary, creciendo juntos y creando nuevas oportunidades!',
      'featured.cta': 'Conocer DrinkBall',
      'featured.pinkmoon': 'Conocer Pink Moon',
      'featured.image': '[FOTO DE OCASIÓN DE CONSUMO: terraza frente al mar, personas adultas (campañas: solo +25 años)]',
      'how.title': 'Impulsamos marcas. Creamos oportunidades. Generamos crecimiento.',
      'how.item1.title': 'Desarrollo y posicionamiento',
      'how.item1.text': 'Fortalecemos la propuesta de cada marca, identificando su potencial y construyendo una estrategia para destacar y conectar con nuevos consumidores.',
      'how.item2.title': 'Expansión y oportunidades comerciales',
      'how.item2.text': 'Conectamos las marcas con nuevos mercados, canales y clientes, desarrollando oportunidades que impulsan su crecimiento y presencia comercial.',
      'how.item3.title': 'Visibilidad y conexión con el consumidor',
      'how.item3.text': 'Potenciamos la presencia de cada marca mediante estrategias de exhibición, activaciones y acciones que generan reconocimiento y preferencia.',
      'how.item4.title': 'Socios estratégicos de crecimiento',
      'how.item4.text': 'Trabajamos junto a cada marca con compromiso, cercanía y una gestión orientada a construir relaciones sólidas y resultados sostenibles.',
      'cta.title': '¿Tienes una marca con potencial? Conversemos.',
      'cta.button': 'Agenda una reunión',

      // ---------- Nuestras marcas (página índice) ----------
      'bp.h1': 'Marcas que hacemos crecer',
      'bp.intro': 'Cada marca de nuestro portafolio tiene un plan propio: posicionamiento, canales, precios y ejecución en punto de venta. Conoce las marcas que representamos en Chile.',
      'bp.filter.all': 'Todas',
      'bp.filter.alcohol': 'Bebidas con alcohol',
      'bp.filter.noalcohol': 'Bebidas sin alcohol',
      'bp.filter.alimentos': 'Alimentos y mascotas',
      'bp.card.drinkball': 'Cócteles listos para beber · Comary, Brasil · "Innovación y actitud"',
      'bp.card.pinkmoon': 'Frisante · Comary, Brasil · "Experiencia y estilo"', 'representa.title': '¿Quieres que tu marca sea la próxima?',
      'representa.text': 'Buscamos marcas de alimentos y bebidas con calidad probada y potencial de crecimiento. Nosotros ponemos el conocimiento del mercado, la red comercial y la ejecución.',

      // ---------- Quiénes somos ----------
      'about.label': 'Quiénes somos',
      'about.h1': 'Somos la potenciadora que convierte marcas con potencial en marcas que crecen',
      'about.image': '[FOTO / VIDEO CORPORATIVO]',
      'about.history.title': 'Nuestra historia',
      'about.history.p1': '<strong>Comercial Amerika SpA</strong> es una empresa chilena que desarrolla, posiciona y distribuye marcas de alimentos y bebidas, llevándolas desde el origen hasta el consumidor de Chile y la Región Andina.',
      'about.history.p2': 'Llevamos más de 30 años liderando equipos comerciales en multinacionales de consumo masivo, en Chile y en el extranjero. Hoy ponemos esa experiencia al servicio de fabricantes que no buscan solo un distribuidor: buscan un socio que desarrolle su marca, la posicione y la haga crecer.',
      'about.dedicated.title': 'Cómo potenciamos tu marca',
      'about.dedicated.sub': 'Cada etapa suma. Gestionamos el camino completo, desde el origen hasta la góndola, para que tu marca llegue más lejos.',
      'about.mission.eyebrow': 'Propósito',
      'about.vision.eyebrow': 'Aspiración',
      'about.ded1.title': 'Importación',
      'about.ded1.text': 'Trabajamos directo con fabricantes de trayectoria —como Comary (Brasil, 1952) y Vieira (Portugal, 1943)— y gestionamos cada detalle de comercio exterior y aduanas.',
      'about.ded2.title': 'Registros y cumplimiento',
      'about.ded2.text': 'Despejamos el camino regulatorio: registros ante SAG, SEREMI de Salud, Aduanas y municipio, con etiquetado y sellos adecuados desde el origen.',
      'about.ded3.title': 'Posicionamiento y estrategia comercial',
      'about.ded3.text': 'Construimos el posicionamiento de tu marca y una estrategia comercial a medida: precios por canal, surtido y planes promocionales que venden.',
      'about.ded4.title': 'Distribución',
      'about.ded4.text': 'Ponemos tu producto en supermercados, conveniencia, canal tradicional, mayoristas, HORECA y tiendas especializadas, con logística propia desde Colina.',
      'about.ded5.title': 'Ejecución en el punto de venta',
      'about.ded5.text': 'Activamos la marca donde se decide la compra: lanzamientos, degustaciones, exhibiciones y trade marketing para que rote y se vuelva a comprar.',
      'about.mission': 'Misión',
      'about.mission.text': "Brindar soluciones comerciales de alto valor, por medio de un servicio excepcional y una gestión eficiente de ventas, conectando productos de calidad con las necesidades de nuestros clientes y consumidores, para garantizar su satisfacción.",
      'about.vision': 'Visión',
      'about.vision.text': "Ser referente en excelencia comercial, tanto en el mercado nacional como internacional, reconocidos por nuestra capacidad en el desarrollo y posicionamiento de marcas, la innovación en ventas y la fidelización de nuestros clientes y consumidores.",
      'about.why.title': 'Por qué Amerika',
      'about.why.text': 'Nuestra diferencia no está en <em>qué</em> vendemos, sino en <em>cómo</em> hacemos crecer una marca. Combinamos inteligencia de mercado, velocidad para detectar tendencias y una relación de asesoría —no solo de venta— con las marcas y los clientes con los que trabajamos.',
      'about.why1': 'Inteligencia de mercado',
      'about.why2': 'Velocidad (time to market)',
      'about.why3': 'Asesoría, no solo venta',
      'about.why4': 'Relaciones de largo plazo',
      'about.r1.lbl': 'crecimiento en líneas core vs. año anterior',
      'about.r2.lbl': 'SKU incorporados en grandes cadenas',
      'about.r3.lbl': 'SKU nuevos desarrollados',
      'about.ally.title': 'Aliados',
      'about.ally.intro': 'Fabricantes de trayectoria que confían en nosotros para desarrollar y hacer crecer sus marcas en Chile.',
      'about.ally.comary': 'Brasil · Desde 1952',
      'about.ally.comary.name': 'Comary',
      'about.ally.vieira': 'Portugal · Desde 1943',
      'about.ally.vieira.name': 'Vieira',




      'about.team.title': 'Nuestro equipo',
      'about.team.text': 'Un equipo que ha gestionado marcas y canales en multinacionales de consumo masivo, ahora al servicio del crecimiento de tu marca.',
      'about.team.cta': 'Conocer al equipo',
      'about.team.modal.title': 'Equipo directivo',
      "about.ally.eyebrow": "Nuestra red de colaboración",
      "about.ally.comary.description": "Compañía brasileña de bebidas con más de siete décadas de trayectoria. Cuenta con un portafolio multicategoría y marcas reconocidas, combinando experiencia industrial, innovación y conocimiento del mercado para llegar a distintos consumidores y ocasiones de consumo.",
      "about.ally.vieira.description": "Empresa portuguesa con una larga tradición en la industria alimentaria. Especializada en la elaboración de galletas, almendras y caramelos, combina tradición, calidad e innovación para desarrollar productos que llegan a distintos mercados internacionales.",
      "about.ally.visit": "Conocer empresa",
      "about.ally.closing": "Creemos en las relaciones que generan valor a largo plazo: conectamos experiencia internacional con oportunidades reales de crecimiento en el mercado chileno.",
      'role.commercial': 'Gerente Comercial',
      'role.ceo': 'Gerente General',
      'role.community': 'Community Manager',
      'role.supply': 'Jefe De abastecimiento',
      'eq.eyebrow': 'COMERCIAL AMERIKA',
      'eq.h1': 'Las personas que potencian tus marcas',
      'eq.intro': 'Un equipo comprometido con desarrollar, posicionar y hacer crecer marcas en el mercado chileno.',
      'eq.team.label': 'NUESTRO EQUIPO',
      'eq.team.title': 'Equipo directivo',
      'eq.team.text': 'Experiencia, criterio comercial y compromiso al servicio de cada marca.',
      'eq.back': 'Volver a Quiénes somos',
      // ---------- Biografías del equipo ----------
      'eq.ignacio.experience': 'Más de 30 años de experiencia',
      'eq.ignacio.bio': 'Trayectoria comercial en Nestlé y Arcor.',
      'eq.linkedin': 'Ver perfil de LinkedIn',

      // ---------- Route to market ----------
      'route.h1': 'Tu marca, del origen a la góndola',
      'route.intro': 'Potenciamos tu marca en cada etapa del camino al mercado: importación, cumplimiento normativo, estrategia por canal, distribución y activación en punto de venta. Una sola contraparte, enfocada en hacer crecer tu marca.',
      'route.channels.title': 'Canales que atendemos',
      'route.ch1.title': 'Supermercados',
      'route.ch1.text': 'Llegamos a supermercados nacionales y regionales del país, asegurando exhibición, disponibilidad y una ejecución impecable en cada sala.',
      'route.ch2.title': 'Tiendas de conveniencia',
      'route.ch2.text': 'Puntos de compra rápida con alta rotación diaria. El canal ideal para bebidas RTD, snacks y productos de consumo inmediato.',
      'route.ch3.title': 'Canal tradicional y mayoristas',
      'route.ch3.text': 'Almacenes de barrio, botillerías y mayoristas. Cobertura capilar para que tu marca esté presente en cada comuna.',
      'route.ch4.title': 'HORECA',
      'route.ch4.text': 'Hoteles, restaurantes, bares y cafeterías. Ocasiones de consumo que construyen valor de marca y fidelidad.',
      'route.ch5.title': 'Tiendas especializadas',
      'route.ch5.text': 'Establecimientos gourmet, tiendas de nicho y de salud. Un espacio directo para conectar con consumidores premium y exigentes.',
      'route.ch6.title': 'E-commerce',
      'route.ch6.text': 'Plataformas digitales, marketplaces y apps de despacho rápido para llegar al cliente final de forma directa.',
      'route.coverage.title': 'Cobertura y logística regional',
      'route.coverage.p1': 'Operamos desde nuestro centro de almacenaje y distribución en <strong>Colina, Región Metropolitana</strong>. Desde ahí coordinamos la importación y la distribución en <strong>Chile, con proyección a Perú y Argentina</strong>.',
      'route.coverage.p2': '[Completar: cadenas y canales cubiertos hoy por país, y lo que viene.]',
      'route.coverage.image': '[MAPA DE CHILE, PERÚ Y ARGENTINA: cobertura hoy y proyectada]',
      'route.services.title': 'Servicios que suman valor',
      'route.srv1.title': 'Marketing y trade marketing',
      'route.srv1.text': 'Lanzamientos, degustaciones, activaciones y presencia en ferias para dar a conocer tu marca.',
      'route.srv2.title': 'Asesoría regulatoria',
      'route.srv2.text': 'Resolvemos el etiquetado y los registros chilenos desde el país de origen, sin frenar tu entrada al mercado.',
      'route.srv3.title': 'Reportes de venta y rotación',
      'route.srv3.text': 'Reportes periódicos de venta y rotación para decidir con datos, no con intuición.',
      'route.steps.title': 'Cómo trabajamos con tu marca',
      'route.step1.title': 'Evaluación de la marca y del mercado',
      'route.step1.text': 'Analizamos el potencial de tu producto, la competencia local y las oportunidades reales en cada canal antes de dar un solo paso.',
      'route.step2.title': 'Registros y cumplimiento normativo',

      "route.step2.text": "Gestionamos registros, autorizaciones y requisitos normativos para comercializar tu producto en Chile, incluyendo etiquetado y sellos locales adaptados desde origen.",
      'route.step3.title': 'Estrategia comercial y precios por canal',
      'route.step3.text': 'Definimos la arquitectura de precios, el surtido óptimo y un plan promocional a la medida de cada cliente.',
      'route.step4.title': 'Ingreso a cadenas y distribución eficiente',
      'route.step4.text': 'Negociamos la entrada al retail y aseguramos distribución continua desde nuestro centro logístico en Colina.',
      'route.step5.title': 'Ejecución en punto de venta y marketing',
      'route.step5.text': 'Activaciones, lanzamientos, degustaciones y trade marketing para impulsar la rotación y la recompra.',
      'route.model.title': 'Modelo de acuerdo transparente:',
      'route.model.text': ' Las condiciones comerciales (márgenes, plazos y compromisos de servicio) se conversan en reunión con cada marca.',
      'route.trends.title': 'Lo que vemos en el mercado',
      'route.trends.subtitle': 'Leemos el mercado y adaptamos la estrategia de tu marca a lo que el consumidor realmente está pidiendo.',
      'route.trend1.title': 'Conveniencia',
      'route.trend1.text': 'Más alimentos preparados, compras online y entregas a domicilio: la conveniencia manda.',
      'route.trend2.title': 'Salud y bienestar',
      'route.trend2.text': 'Los consumidores buscan productos saludables, con etiquetas claras y decisiones informadas.',
      'route.trend3.title': 'Precio-calidad',
      'route.trend3.text': 'La relación precio-calidad sigue siendo decisiva, tanto en el canal moderno como en el tradicional.',
      'route.cta.title': '¿Tu marca está lista para crecer en Chile?',

      // ---------- Contáctanos ----------
      'contact.h1': 'Conversemos',
      'contact.subtitle': 'Elige la opción que mejor te describa en el formulario y te contactaremos en menos de 24 horas hábiles.',
      'contact.email.lbl': 'Correo comercial',
      'contact.email.val': 'contacto@comercialamerika.cl',
      'contact.phone.lbl': 'Teléfono / WhatsApp',
      'contact.phone.val': '+56 9 5610 0329',
      'contact.hours': 'Horario de atención: lunes a viernes, 09:00 - 18:00 hrs',
      'contact.office.lbl': 'Bodega y oficina',
      'contact.office.val': 'Colina, Región Metropolitana · Chile',
      'contact.office.note': 'Solo distribución y despacho (no se recibe público)',
      'contact.map': '[MAPA: bodega en Colina, Región Metropolitana]',
      'contact.form.perfil': 'Soy…',
      'contact.perfil1': 'Marca o fabricante',
      'contact.perfil2': 'Cliente: supermercado, almacén, HORECA',
      'contact.perfil3': 'Proveedor de servicios',
      'contact.perfil4': 'Postulante (trabaja con nosotros)',
      'contact.pais1': 'Chile',
      'contact.pais2': 'Perú',
      'contact.pais3': 'Argentina',
      'contact.pais4': 'Otro',
      'contact.form.name': 'Nombre',
      'contact.ph.name': 'Tu nombre',
      'contact.form.company': 'Empresa',
      'contact.ph.company': 'Nombre de tu empresa',
      'contact.form.cargo': 'Cargo',
      'contact.ph.cargo': 'Ej: Jefe de compras',
      'contact.form.country': 'País',
      'contact.form.email': 'Correo',
      'contact.ph.email': 'correo@empresa.com',
      'contact.form.phone': 'Teléfono',
      'contact.ph.phone': '+56 9 ...',
      'contact.form.message': 'Mensaje',
      'contact.ph.message': 'Cuéntanos qué buscas: distribuir una marca (fabricantes) o comprar nuestros productos (clientes)',
      'contact.form.privacy': "Autorizo el tratamiento de mis datos para responder mi consulta, según la <a href=\"privacidad.html\" data-consent-open>política de privacidad</a> (Ley 19.628 vigente).",
      'contact.form.submit': 'Enviar mensaje',
      'contact.alert.success': '¡Mensaje enviado! Te contactaremos en menos de 24 horas hábiles.',
      'contact.alert.error': 'Hubo un problema al enviar el mensaje. Revisa tus datos e inténtalo de nuevo.',

      // ---------- Control de edad (páginas de alcohol) ----------
      'age.title': 'Contenido para mayores de 18 años',
      'age.text': 'Esta página muestra bebidas alcohólicas. Su venta está prohibida a menores de 18 años (Ley 21.363).',
      'age.yes': 'Sí, soy mayor de 18 años',
      'age.no': 'No, salir',
      'age.badge': '⚠ Bebida alcohólica · Solo para mayores de 18 años',
      'age.restricted.title': 'Lo sentimos, no puedes ingresar',
      'age.restricted.badge': '⛔ Acceso Restringido',
      'age.restricted.text': 'De acuerdo con la Ley 21.363, debes ser mayor de 18 años para visualizar contenido relacionado con bebidas alcohólicas.',
      'age.retry': 'Volver a verificar',

      // ---------- DrinkBall ----------
      'db.tagline': 'Enfrió, abrió, disfrutó: una nueva categoría de consumo',
      'db.cta': 'Quiero venderla en mi negocio',
      'db.hero.photo': '[HERO "GELOU, ABRIU, CURTIU": lata saliendo de un balde con hielo, fondo de playa desenfocado]',
      'db.history': "DrinkBall es la línea de cócteles listos para beber (RTD) de <strong>Comary</strong>, fabricante brasileño de bebidas. Comercial Amerika importa y distribuye la marca en Chile.",
      'db.portfolio.title': '10 sabores listos para disfrutar',
      'db.portfolio.note': 'Sabores conocidos de la línea DrinkBall (formatos por confirmar con Comary).',
      'db.f1.name': 'Piña Bolada',
      'db.f1.desc': 'Piña y coco · Tropical',
      'db.f2.name': 'Mate Limao Spritz',
      'db.f2.desc': 'Hojas de mate y limón · Clásicos',
      'db.f3.name': 'Torta de Limao',
      'db.f3.desc': "Crema chantilly y limón · Cremosos",
      'db.f4.name': 'Caipiríssima',
      'db.f4.desc': 'Limón y menta · El clásico brasileño listo para servir.',
      'db.f5.name': 'Summer Blue',
      'db.f5.desc': 'Maracuyá y menta · Frescura herbal de playa.',
      'db.f.ph1': '[PACKSHOT: lata Caipiríssima]',
      'db.f.ph2': '[PACKSHOT: lata Mate Limao Spritz]',
      'db.f.ph3': '[PACKSHOT: lata Piña Bolada]',
      'db.f.ph4': '[PACKSHOT: lata Banana Split]',
      'db.f.ph5': '[PACKSHOT: lata Doce de Leite]',
      'db.occasion.title': 'Ocasión de consumo',
      'db.occasion.note': 'Fiestas, playa, festivales y reuniones. Donde quieras y cuando quieras, solo quita la tapa y a relajarse.',
      'db.occ1.title': 'Terraza y Verano Chileno',
      'db.occ1.text': 'Atardecer, cooler con hielo y botellas de 300 ml listas para abrir y compartir sin preparación previa.',
      'db.occ1.ph': '[FOTO: consumo en terraza frente al mar]',
      'db.occ2.title': 'Servido en Vaso / Coctelería Real',
      'db.occ2.text': 'Recetas equilibradas con graduación alcohólica real (10% - 14%), ideales para servir con hielo y garnish.',
      'db.occ2.ph': '[FOTO: servido en vaso con hielo y decoración]',
      'db.occ3.title': 'Canal HORECA y Retail',
      'db.occ3.text': 'Alto impacto visual en góndolas de supermercados, tiendas de conveniencia, botillerías y canal tradicional.',
      'db.occ3.ph': '[FOTO: lata en la góndola o cooler de conveniencia]',
      'db.cta2.title': '¿Quieres vender DrinkBall en tu negocio?',
      'db.label': 'Cócteles Listos para Beber (RTD) · Comary',
      'db.signature': 'Importa y distribuye: Comercial Amerika SpA · RUT 78.474.378-0 · Colina, Región Metropolitana, Chile.',
      'db.caption': 'DRINKBALL · READY TO DRINK',
      'db.toast': 'Redirigiendo a formulario de contacto Comercial Amerika...',
      'db.abv': "Graduación alcohólica: 10%–14% vol.",
      'db.format': 'Formato oficial: 300 ml · Exclusiva Chile: Comercial Amerika',
      'db.explore': 'Ver los 10 sabores',
      'db.port.label': 'Portafolio Oficial Comary',
      'db.cat.classic': 'Clásico',
      'db.cat.tropical': 'Tropical',
      'db.cat.creamy': 'Cremoso',
      'db.filter.all': 'Todos (10)',
      'db.filter.tropical': 'Clásicos y Tropicales (6)',
      'db.filter.creamy': 'Cremosos y Milkshakes (4)',
      'db.occ.label': 'Experiencia y Punto de Venta',
      'db.ed.badge': 'I+D · Innovación y Experiencia',
      'db.ed.title': 'Enfrió, abrió, disfrutó: una nueva categoría de consumo',
      'db.ed.text': 'Con un formato redondo patentado y un alto impacto visual, Drinkball destaca por su practicidad, conveniencia y variedad de sabores. Su catálogo incluye opciones clásicas, tropicales y cremosas, con bebidas más refrescantes, sabores más dulces y combinaciones pensadas para diferentes paladares. Una propuesta sencilla y sin complicaciones para quienes buscan bebidas listas para beber, sabrosas y accesibles.',
      'db.ed.s1': 'Formato individual',
      'db.ed.s2': 'Graduación ABV',
      'db.ed.s3': 'Tropicales y Cremosos',
      'db.ed.flavors': '10 Sabores',
      'db.f6.name': 'Tropical Sunset',
      'db.f6.desc': 'Jengibre y limón · Inspirado en el icónico Moscow Mule.',
      'db.f7.name': 'Banana Split',
      'db.f7.desc': 'Plátano y crema · Textura aterciopelada e indulgente.',
      'db.f8.name': 'Milkshake Chocolate',
      'db.f8.desc': 'Chocolate cremoso · Cacao intenso con notas lácteas.',
      'db.f9.name': 'Milkshake Morango',
      'db.f9.desc': 'Frutilla cremosa · Dulzor equilibrado y cuerpo suave.',
      'db.f10.name': 'Doce de Leite',
      'db.f10.desc': "Doce de Leite · Manjar cremoso",

      // ---------- Pink Moon ----------
      'pm.label': "Bebidas frisantes · Comary",
      'pm.tagline': '"Ligero, refrescante y hecho para celebrar." Una propuesta pensada para transformar los encuentros cotidianos en momentos especiales, con una personalidad fresca y llena de estilo.',
      'pm.abv': "Graduación alcohólica: 6% vol.",
      'pm.exclusive': "Importador en Chile: Comercial Amerika",
      'pm.signature': 'Importa y distribuye: Comercial Amerika SpA · RUT 78.474.378-0 · Colina, Región Metropolitana, Chile.',
      'pm.caption': 'PINK MOON · MOMENTOS PARA CELEBRAR',
      'pm.promo.badge': 'Comary Brasil • Desde 1952',
      'pm.promo.title': 'Más color, brillo y actitud en cada brindis',
      'pm.promo.text': 'Con un perfil versátil y agradable, Pink Moon combina ligereza, frescura y personalidad en una propuesta diseñada para compartir buenos momentos. Una marca que traduce el estilo de vida joven, social y espontáneo de quienes celebran la vida con más color, brillo y actitud. Con una graduación alcohólica suave, sabor equilibrado y un perfil sencillo, Pink Moon ofrece una experiencia agradable, versátil y refrescante. Sus sabores combinan ligereza y personalidad, lo que convierte el producto en ideal para quienes buscan una bebida práctica, sabrosa y perfecta para compartir buenos momentos.',
      'pm.history': 'Con un perfil versátil y agradable, <strong>Pink Moon</strong> combina ligereza, frescura y personalidad en una propuesta diseñada para compartir buenos momentos. Una marca que traduce el estilo de vida joven, social y espontáneo de quienes celebran la vida con más color, brillo y actitud. Producida por <strong>Comary</strong> (Brasil, desde 1952) y potenciada en exclusiva en Chile por <strong>Comercial Amerika</strong>.',
      'pm.portfolio.title': 'Portafolio Oficial Pink Moon',
      'pm.portfolio.note': 'Variedad de perfiles refrescantes adaptados para cada ocasión y canal de distribución.',
      'pm.p1.formats': '750ml • Lata 310ml • 275ml',
      'pm.p1.name': 'Rosado (Rosé)',
      'pm.p1.desc': 'El clásico de la marca. Coloración rosada delicada, burbujas suaves y notas de frutos rojos y flores. Formato Botella 750ml, Lata 310ml y 275ml.',
      'pm.p2.formats': '750ml • Lata 310ml',
      'pm.p2.name': 'Melocotón (Pêssego)',
      'pm.p2.desc': 'Fresco toque de durazno con la vivacidad del frisante suave. Ideal bien helado para tardes de terraza. Formato 750ml y Lata 310ml.',
      'pm.p3.formats': '750ml • 275ml',
      'pm.p3.name': 'Blanco (Blanc)',
      'pm.p3.desc': 'Perfil limpio, equilibrado y muy refrescante. Notas cítricas y tropicales sutiles. Disponible en 750ml y 275ml.',
      'pm.p4.formats': '0.0% Alcohol • Red Draft',
      'pm.p4.name': 'Zero Álcool & Red Draft',
      'pm.p4.desc': 'Opciones sin alcohol y coctelería ligera para sumar a todos tus invitados a la celebración sin perder el estilo Pink Moon.',
      'pm.occasion.title': 'De lo cotidiano a las grandes celebraciones',
      'pm.occasion.note': 'Cobertura completa de categorías y momentos de consumo con una experiencia sin complicaciones.',
      'pm.occ1.title': 'Fiestas y Encuentros',
      'pm.occ1.text': 'El formato ideal en lata o botella para compartir con amigos, con un sabor equilibrado que agrada a todos los paladares.',
      'pm.occ2.title': 'Terraza / After Office',
      'pm.occ2.text': 'Luz cálida de atardecer, buena música y la frescura de un frisante servido siempre bien helado.',
      'pm.occ3.title': 'Canal HORECA y Retail',
      'pm.occ3.text': "Propuesta comercial orientada a supermercados, tiendas de conveniencia, botillerías y canal tradicional chileno.",
      'pm.cta2.title': '¿Quieres comercializar Pink Moon en tu negocio?',

      // ---------- Ficha comercial (común a ambas marcas) ----------

      // ---------- Política de privacidad ----------
      'page.privacy.title': 'Política de Privacidad | Comercial Amerika SpA',
      'page.privacy.desc': "Cómo Comercial Amerika trata tus datos, los conserva y permite ejercer derechos bajo la Ley 19.628 vigente en Chile.",
      'privacy.label': 'Legal',
      'privacy.h1': 'Política de privacidad',
      'privacy.s1.title': 'Responsable',
      'privacy.s1.text': '<strong>Comercial Amerika SpA</strong>, con domicilio y centro de distribución en Colina, Región Metropolitana, Chile, es el responsable del tratamiento de los datos personales del usuario. Correo de contacto: contacto@comercialamerika.cl.',
      'privacy.s2.title': 'Datos tratados',
      'privacy.s2.text': 'Los datos que entregas voluntariamente en el formulario de contacto: nombre, empresa, cargo, correo electrónico, teléfono, país, tipo de perfil y el contenido de tu mensaje. No solicitamos datos sensibles (salud, origen étnico, creencias, etc.). No recopilamos conscientemente datos de personas menores de 18 años.',
      'privacy.s3.title': 'Finalidad y base legal',
      'privacy.s3.text': "Utilizamos los datos para responder consultas, gestionar solicitudes comerciales y coordinar reuniones o cotizaciones, con la autorización entregada al enviar el formulario, según la Ley 19.628 vigente. Las comunicaciones comerciales son opcionales y requieren una casilla independiente.",
      'privacy.s4.title': 'Plazo de conservación',
      'privacy.s4.text': "Los mensajes se reciben en el correo corporativo y el servidor intenta guardar una constancia del consentimiento. El registro técnico no tiene actualmente una eliminación automática programada; su depuración requiere una gestión administrativa. Comercial Amerika debe definir y aplicar plazos internos adecuados según cada finalidad y las obligaciones legales. Puedes solicitar eliminación cuando proceda.",
      'privacy.s5.title': 'Terceros y transferencia internacional',
      'privacy.s5.text': "Los datos son recibidos por Comercial Amerika SpA y pueden ser tratados por los proveedores tecnológicos necesarios para alojar el sitio y operar el correo electrónico. Si una consulta requiere compartir datos con fabricantes u otros terceros, se informará la finalidad y se solicitará autorización cuando corresponda. No vendemos datos personales.",
      'privacy.s6.title': "Derechos conforme a la Ley 19.628 vigente",
      'privacy.s6.text': "Puedes solicitar <strong>información y acceso</strong> a los datos tratados, su origen, destinatarios y finalidad; <strong>rectificación o modificación</strong> de datos erróneos; <strong>eliminación o cancelación</strong> cuando proceda; y <strong>bloqueo</strong> en los supuestos previstos por la ley. Puedes <strong>oponerte al uso de tus datos para publicidad</strong> y dejar de recibir comunicaciones comerciales. Para ejercer estos derechos escribe a <strong>contacto@comercialamerika.cl</strong> con el asunto «Protección de datos personales». Las solicitudes se tramitan según los artículos 12 a 16 de la Ley 19.628. La portabilidad incorporada por la Ley 21.719 no está todavía vigente.",
      'privacy.s7.title': 'Seguridad y registro de consentimiento',
      'privacy.s7.text': "El formulario remite los mensajes al correo corporativo e intenta almacenar fuera de la carpeta pública una constancia de fecha, hora, versión del consentimiento, nombre, correo y preferencias de comunicaciones. Si falla el registro del consentimiento, el formulario detiene el envío y muestra un aviso de error. Los controles operativos de acceso, respaldo y eliminación deben verificarse con el proveedor de alojamiento.",
      'privacy.s8.title': 'Medición y cookies',
      'privacy.s8.text': "Utilizamos Google Analytics 4 mediante Google Tag Manager para fines estadísticos, previa aceptación del usuario. Puedes retirar tu consentimiento en cualquier momento desde nuestra <a href=\"cookies.html\">política de cookies</a>.",
      'privacy.s9.title': 'Cambios en la política',
      'privacy.s9.text': "Esta política describe el tratamiento conforme a la <strong>Ley 19.628 vigente</strong>. La Ley 21.719, modificada por la Ley 21.855, tiene entrada en vigor diferida al <strong>15 de octubre de 2027</strong>. Revisaremos la política si cambian las operaciones o la normativa aplicable.",
      'privacy.version': "Versión 1.1 · 3 de diciembre de 2026 · Comercial Amerika SpA",
      'page.cookies.title': 'Política de Cookies | Comercial Amerika SpA',
      'page.cookies.desc': 'Cómo Comercial Amerika SpA usa cookies en su sitio: cookies técnicas y de medición, gestión desde tu navegador y desde el aviso de cookies.',
      'cookiep.label': 'Legal',
      'cookiep.h1': 'Política de cookies',
      'cookiep.s1.title': '1. Qué son las cookies',
      'cookiep.s1.text': 'Las cookies son pequeños archivos de texto que los sitios web almacenan en el dispositivo del usuario cuando los visita. Se utilizan para recordar preferencias, mejorar la experiencia de navegación y obtener información estadística sobre el uso del sitio.',
      'cookiep.s2.title': '2. Tipos de cookies que utilizamos',
      'cookiep.s2.text': "<strong>Almacenamiento técnico:</strong> permite recordar el idioma, la mayoría de edad y las preferencias de cookies. <strong>Cookies de medición:</strong> Google Analytics 4, gestionado mediante Google Tag Manager, permite analizar estadísticamente el uso del sitio. La medición requiere consentimiento previo. No utilizamos estas herramientas para personalización publicitaria.<br><br><strong>Cookie temporal de conversión:</strong> la cookie amerika_lead_confirmed permite contabilizar una consulta comercial cuando el sistema de correo acepta su envío y has autorizado la medición. Tiene una duración máxima de 120 segundos y se elimina al procesar la confirmación. No contiene datos personales introducidos en el formulario.",
      'cookiep.s3.title': '3. Gestión de cookies',
      'cookiep.s3.text': "Puedes aceptar o rechazar las cookies de medición antes de su activación. Para cambiar tu decisión o retirar tu consentimiento, utiliza el botón disponible a continuación. Rechazar la medición no impide navegar por el sitio. Consulta nuestra <a href=\"privacidad.html\">política de privacidad</a>.",
      'cookiep.s4.title': '4. Actualización de la política',
      'cookiep.s4.text': 'Comercial Amerika SpA se reserva el derecho de modificar esta política de cookies para adaptarla a novedades legislativas o cambios en nuestras prácticas. Recomendamos revisar esta política periódicamente.',
      'footer.cookies': 'Política de cookies',
      'consent.link': 'Información básica sobre protección de datos',
      'consent.title': 'Información básica sobre protección de datos',
      'consent.intro': 'Conoce cómo tratamos y protegemos tu información personal.',
      'consent.footer': 'Tu información personal merece un tratamiento responsable.',
      'consent.r1.lbl': 'Responsable del Tratamiento:',
      'consent.r1.val': 'Comercial Amerika SpA, RUT 78.474.378-0, domiciliado en Colina, Región Metropolitana, Chile.',
      'consent.r2.lbl': 'Finalidad Principal:',
      'consent.r2.val': 'Gestionar su solicitud de contacto, procesar su solicitud de compra o distribución y/o responder a las consultas enviadas a través de este formulario.',
      'consent.r3.lbl': 'Bases de Licitud:',
      'consent.r3.val': "Autorización para gestionar esta consulta conforme a la Ley 19.628. Las comunicaciones comerciales requieren aceptación separada y opcional.",
      'consent.r4.lbl': 'Plazo de Conservación:',
      'consent.r4.val': "Los mensajes se reciben en el correo corporativo y las constancias de consentimiento se registran en el servidor. No existe eliminación automática programada; los plazos internos y la depuración deben definirse y aplicarse.",
      'consent.r5.lbl': 'Destinatarios:',
      'consent.r5.val': "Personal autorizado de Comercial Amerika y proveedores necesarios de alojamiento y correo; cualquier otra comunicación se informará cuando corresponda.",
      'consent.r6.lbl': "Derechos bajo la Ley 19.628:",
      'consent.r6.val': "Puedes solicitar información o acceso, rectificación, eliminación y bloqueo, y oponerte al uso de tus datos para publicidad. Escribe a contacto@comercialamerika.cl con el asunto «Protección de datos personales». Consulta la <a href=\"privacidad.html\">política de privacidad</a>.",
      'consent.accept': 'Aceptar y continuar',
      'contact.form.comms': 'Autorizo el envío de comunicaciones comerciales, ofertas y novedades de Comercial Amerika SpA por medios electrónicos (Email/WhatsApp). Opcional.',
      'cookies.text': "Usamos Google Analytics mediante Google Tag Manager para medir el uso del sitio, únicamente con tu consentimiento. Puedes aceptar o rechazar la medición. Consulta nuestra <a href=\"cookies.html\">política de cookies</a>.",
      'cookies.manage': "Gestionar preferencias de cookies",
      'cookies.accept': 'Aceptar',
      // ---------- Nosotros: stepper (textos ES) ----------
      'ns.l1': '1. Importación',
      'ns.l2': '2. Cumplimiento',
      'ns.l3': '3. Estrategia',
      'ns.l4': '4. Distribución',
      'ns.l5': '5. Punto de Venta',
      'ns.b1': 'ETAPA 01 DE 05',
      'ns.b2': 'ETAPA 02 DE 05',
      'ns.b3': 'ETAPA 03 DE 05',
      'ns.b4': 'ETAPA 04 DE 05',
      'ns.b5': 'ETAPA 05 DE 05',
      'ns.t1': 'Importación',
      'ns.t2': 'Registros y cumplimiento',
      'ns.t3': 'Estrategia comercial',
      'ns.t4': 'Distribución',
      'ns.t5': 'Ejecución en el punto de venta',
      'ns.d1': 'Trabajamos directo con fabricantes de trayectoria —como Comary (Brasil, 1952) y Vieira (Portugal, 1943)— y gestionamos cada detalle de comercio exterior y aduanas.',
      'ns.d2': 'Despejamos el camino regulatorio: registros ante SAG, SEREMI de Salud, Aduanas y municipio, con etiquetado y sellos adecuados desde el origen.',
      'ns.d3': 'Construimos el posicionamiento de tu marca y una estrategia comercial a medida: precios por canal, surtido y planes promocionales que venden.',
      'ns.d4': 'Ponemos tu producto en supermercados, conveniencia, canal tradicional, mayoristas, HORECA y tiendas especializadas, con logística propia desde Colina.',
      'ns.d5': 'Activamos la marca donde se decide la compra: lanzamientos, degustaciones, exhibiciones y trade marketing para que rote y se vuelva a comprar.',
      'ns.tt1': 'Comercio Exterior',
      'ns.tt2': 'Regulación Local',
      'ns.tt3': 'Posicionamiento',
      'ns.tt4': 'Logística Central',
      'ns.tt5': 'Trade Marketing',
      'ns.td1': 'Trato directo con orígenes en Brasil y Portugal.',
      'ns.td2': 'Cumplimiento normativo y rotulado desde origen.',
      'ns.td3': 'Marca, precio y estrategia por canal.',
      'ns.td4': 'Despacho directo desde bodega en Colina.',
      'ns.td5': 'Rotación activa y recompra en góndola.',
      'ns.prev': 'Anterior',
      'ns.next': 'Siguiente etapa →',
      'ns.first': 'Volver al inicio',
      'bg.badge': 'Portafolio exclusivo Chile',
      'bg.view.label': 'Cambiar vista de la galería',
      'bg.view.accordion': 'Acordeón',
      'bg.view.grid': 'Mosaico',
      'bg.filters.label': 'Filtrar por categoría',
      'bg.open': 'Ver ficha completa',
      'bg.open.sr': 'Ver ficha de',
      'bg.details': 'Ver detalles',
      'bg.close': 'Cerrar',
      'bg.modal.about': 'Sobre la marca',
      'bg.modal.origin': 'Origen',
      'bg.modal.maker': 'Fabricante',
      'bg.modal.dist': 'Distribución',
      'bg.modal.dist.val': 'Exclusiva en Chile',
      'bg.modal.flavors': 'Sabores',
      'bg.modal.page': 'Ver página de la marca',
      'bg.modal.cta': '¿Interesado en comercializar esta marca?',
      'bg.modal.btn': 'Consultar por esta marca',
      'bg.about.drinkball': 'Cócteles listos para disfrutar, directo desde Brasil. De Comary, fabricante con más de 70 años de historia (1952).',
      'bg.about.pinkmoon': 'Frisante de Comary, Brasil. Lema de la marca: “Experiencia y estilo”.', 'bg.country.br': 'Brasil',
      'bg.country.es': 'España',
      'route.lbl.multicanal': 'Estrategia Multicanal',
      'route.lbl.infra': 'Infraestructura',
    "home.selection.title": "Identificamos marcas con potencial",
    'how.selection.text': "Seleccionamos marcas mediante una metodología de diez criterios que nos permite identificar, analizar y detectar su potencial de desarrollo en Chile y la región.",
    'how.selection.link': "Conoce nuestra metodología",
    'route.selection.label': "Selección estratégica",
    'route.selection.title': "Nuestra metodología de selección de marcas",
    'route.selection.intro': "Evaluamos oportunidades de desarrollo mediante una metodología que considera diez etapas de análisis y selección.",
    'route.selection.item1.title': "Definición estratégica",
    'route.selection.item1.text': "Categorías, mercados y canales objetivo.",
    'route.selection.item2.title': "Búsqueda de oportunidades",
    'route.selection.item2.text': "Identificación de marcas internacionales.",
    'route.selection.item3.title': "Viabilidad inicial",
    'route.selection.item3.text': "Requisitos comerciales, normativos y operativos.",
    'route.selection.item4.title': "Éxito en origen",
    'route.selection.item4.text': "Trayectoria y desempeño en su mercado de origen.",
    'route.selection.item5.title': "Potencial de mercado",
    'route.selection.item5.text': "Demanda, competencia y consumidor local.",
    'route.selection.item6.title': "Viabilidad económica",
    'route.selection.item6.text': "Rentabilidad y competitividad comercial.",
    'route.selection.item7.title': "Alianza con fabricantes",
    'route.selection.item7.text': "Capacidad y condiciones de colaboración.",
    'route.selection.item8.title': "Evaluación integral",
    'route.selection.item8.text': "Análisis comparativo de oportunidades.",
    'route.selection.item9.title': "Validación comercial",
    'route.selection.item9.text': "Pruebas de mercado y aceptación comercial.",
    'route.selection.item10.title': "Selección estratégica",
    'route.selection.item10.text': "Priorización y seguimiento de oportunidades.",

      'route.lbl.proceso': 'Proceso Integrado',
      'route.lbl.soporte': 'Soporte Continuo',
      'route.map.badge': 'Chile, con proyección a Perú y Argentina',
      'cookies.reject': 'Rechazar',
      'cta.brand': 'Potencia tu marca',
      'cta.buy': 'Quiero comprar',
      'cta.meeting': 'Agenda una reunión',
      'stats.n1': '+30',
      'stats.n1.lbl': 'años de experiencia en consumo masivo',
      'stats.n2': '6',
      'stats.n2.lbl': 'canales de venta',
      'stats.n3': '2',
      'stats.n3.lbl': 'marcas internacionales confirmadas',
      'stats.n5': '+2',
      'stats.n5.lbl': 'marcas en proceso de incorporación',
      'stats.n4': 'Chile',
      'stats.n4.lbl': 'con proyección a Perú y Argentina',
      'how.label': 'Cómo potenciamos tu marca',
      'manifesto.title': 'Tu marca, nuestro mercado, resultados sustentables',
      'manifesto.text': 'Somos una empresa especializada en potenciar marcas. Combinamos más de 30 años de experiencia comercial con la agilidad de una operación moderna para posicionar tus productos en el mercado, ampliar su distribución y generar crecimiento sostenible.',
      'close.title': '¿Tienes una marca con potencial? Hagámosla crecer juntos.',
      'close.text': 'Cuéntanos de tu producto y te mostramos cómo llevarlo a la góndola en Chile.',
      'route.map.title': 'Chile · proyección Perú y Argentina',
      'route.map.sub': 'Centro Operativo Principal: Colina, Región Metropolitana',
      'about.mission.short': "Conectamos productos de calidad con las personas, con servicio excepcional y ventas eficientes.",
      'about.vision.short': "Ser referentes en excelencia comercial, dentro y fuera de Chile.",
      'about.values.title': 'Nuestros valores',
      'about.v1.title': 'Excelencia',
      'about.v1.text': 'Hacemos las cosas bien, con método, medición y estándares altos.',
      'about.v2.title': 'Cercanía',
      'about.v2.text': 'Conocemos a las personas detrás de cada marca y la tratamos como propia.',
      'about.v3.title': 'Agilidad',
      'about.v3.text': 'Decidimos rápido y ejecutamos sin burocracia.',
      'about.v4.title': 'Transparencia',
      'about.v4.text': 'Acuerdos claros, información abierta y reportes que se entienden.',
      'about.v5.title': 'Resultados',
      'about.v5.text': 'Medimos nuestro éxito por el crecimiento real de las marcas que potenciamos.',
      // ---------- Galería de marcas por países ----------
      'gb.country.select': 'Seleccionar país',
      'gb.country.br': 'Brasil',
      'gb.country.pt': 'Portugal',
      'gb.country.pe': 'Perú',
      'gb.country.ar': 'Argentina',

      'gb.manufacturer': 'FABRICANTE',
      'gb.manufacturer.partner': 'FABRICANTE / ALIADO',
      'gb.manufacturer.link': 'Conocer fabricante →',

      'gb.comary.desc': 'Fabricante brasileño con trayectoria en el desarrollo de bebidas. Desde Brasil impulsamos marcas con potencial para el mercado chileno.',

      'gb.vieira.desc': 'Fabricante portugués con trayectoria desde 1943, parte de nuestra red de aliados internacionales.',

      'gb.brands.title': 'Marcas que estamos potenciando',

      'gb.drinkball.desc': 'Cócteles listos para beber · Comary, Brasil',
      'gb.pinkmoon.desc': 'Frisante · Comary, Brasil',

      'gb.details': 'Ver detalles →',

      'gb.coming.label': 'PRÓXIMAMENTE',
      'gb.coming.desc': 'Estamos explorando nuevas oportunidades y marcas para seguir conectando mercados.',
      // ---------- Advertencia sanitaria Ley 21.363 ----------
      'legal.warning.aria': 'Advertencia sanitaria',
      'legal.importer': "Importa y distribuye: Comercial Amerika SpA · RUT 78.474.378-0 · Colina, Región Metropolitana, Chile.",
      'legal.minor': "Venta prohibida a menores de 18 años.",
      'legal.warning.title': 'ADVERTENCIA',
      'legal.warning.text': 'EL CONSUMO NOCIVO DE ALCOHOL DAÑA TU SALUD.',
    },

    en: {
      // ---------- Navigation / common ----------
      'nav.home': 'Home',
      'nav.brands': 'Our brands',
      'nav.about': 'About us',
      'nav.route': 'Route to market',
      'nav.contact': 'Contact us',
      'nav.distribute': 'Distribute with us',
      'nav.menu': 'Menu',
      'nav.menu.close': 'Close menu',
      'aria.lang': 'Select language',
      'aria.nav.left': 'Main navigation left',
      'aria.nav.right': 'Main navigation right',
      'aria.stats': 'Comercial Amerika figures',
      'common.close': 'Close',
      'footer.legal': 'Comercial Amerika SpA · Tax ID 78.474.378-0',
      'footer.contactline': 'contacto@comercialamerika.cl · Phone/WhatsApp +56 9 5610 0329',
      'footer.location': 'Colina, Metropolitan Region · Chile',
      'footer.rights': '© 2026 Comercial Amerika SpA. All rights reserved.',
      'footer.age': 'Sale of alcohol prohibited to under 18s.',
      'footer.privacy': 'Privacy policy',
      'footer.nav.title': 'Navigation',
      'footer.team': 'Our team',
      'footer.brands.title': 'Our brands',
      'footer.allbrands': 'All our brands',
      'footer.info.title': 'Information',
      'footer.contactinfo': 'Contact information',
      'footer.description': 'We empower brands and connect products with new markets. We develop commercial opportunities to drive their growth.',
      'wa.aria': 'Message us on WhatsApp',

      // ---------- Page titles / SEO ----------

      'page.index.title': 'Brand Import and Distribution in Chile | Comercial Amerika',
      'page.index.desc': 'We develop, import and distribute food and beverage brands in Chile through commercial strategy, brand positioning and point-of-sale execution.',

      'page.brands.title': 'Brand Portfolio | Comercial Amerika',
      'page.brands.desc': 'Discover our food and beverage brand portfolio: DrinkBall, Pink Moon, Comary and Vieira. Brand development and distribution in Chile.',

      'page.about.title': 'About Us | Comercial Amerika',
      'page.about.desc': 'Meet Comercial Amerika, a company specializing in consumer brand development and positioning in Chile. Discover our history, mission and values.',

      'page.route.title': 'Brand Development and Distribution | Comercial Amerika',
      'page.route.desc': 'Solutions for brands in Chile: importing, regulatory management, channel strategy, distribution and point-of-sale execution.',

      'page.contact.title': 'Commercial and Distribution Inquiries | Comercial Amerika',
      'page.contact.desc': 'Looking for a distributor in Chile or new brands for your business? Get in touch with the Comercial Amerika sales team.',

      'page.team.title': 'Management Team | Comercial Amerika',
      'page.team.desc': 'Meet the Comercial Amerika management team and the people leading the development and distribution of our brands.',

      'page.drinkball.title': 'DrinkBall Chile – RTD Cocktails | Comercial Amerika',
      'page.drinkball.desc': 'Discover DrinkBall, a Brazilian ready-to-drink cocktail brand from Comary. Product portfolio and commercial information for businesses in Chile.',

      'page.pinkmoon.title': 'Pink Moon Chile – Sparkling Beverages | Comercial Amerika',
      'page.pinkmoon.desc': 'Discover Pink Moon, a Brazilian lightly sparkling beverage brand from Comary. Product portfolio and commercial information for businesses in Chile.',

      // ---------- Home ----------
      'hero.label': 'Chile · Peru · Argentina',
      'hero.title': 'We bring great brands to the tables of Chile and the Andean Region',
      'hero.subtitle': 'Comercial Amerika develops and positions high-potential brands for the Chilean market and the region',
      'hero.cta1': 'See our brands',
      'hero.cta2': 'Distribute with us',
      'hero.image': '[SHORT VIDEO OR CAROUSEL: shelf with products · Colina warehouse · DrinkBall toast]',
      'hero.rot1': 'Real coverage: supermarkets, convenience, traditional trade and HORECA',
      'hero.kicker': 'Mass-market brand developer',
      'hero.headline': 'We empower and develop brands to conquer markets',
      'impact.title': 'Brands that sell themselves',
      'impact.cta': 'See the portfolio',
      'paths.brand.title': 'I am a brand or manufacturer',
      'paths.brand.text': 'I am looking for a business partner to position my food or beverage brand in Chile.',
      'paths.brand.cta': 'See how we work',
      'paths.client.title': 'I am a customer',
      'paths.client.text': 'I want to buy for my supermarket, grocery store, convenience store or HORECA business.',
      'paths.client.cta': 'I want to buy',
      'stats.years.lbl': 'years in mass consumption',
      'stats.countries.lbl': 'countries',
      'stats.brands.lbl': 'brands in portfolio',
      'stats.sku.lbl': 'SKUs in major chains',
      'stats.pv.lbl': 'points of sale',
      'allies.title': 'We work with',
      'brands.title': 'Our brands',
      'brands.note': 'White logos on a uniform background (request material from Comary and other manufacturers).',
      'brands.drinkball.name': 'DrinkBall',
      'brands.drinkball.desc': 'Ready-to-drink cocktails · RTD',
      'brands.pinkmoon.name': 'Pink Moon',
      'brands.pinkmoon.desc': 'Sparkling drink · Experience and style', 'featured.label': 'Launch',
      'featured.title': 'DrinkBall and Pink Moon arrive in Chile',
      'featured.text': 'At Comercial Amerika, we are proud to announce our strategic partnership with Comary—a Brazilian company specializing in the export of tropical beverages—as they look to expand their presence and bring their products to the Chilean market. This collaboration represents a new opportunity to connect markets, introduce new flavors to Chile, and strengthen commercial ties between the two countries. Comercial Amerika and Comary: growing together and creating new opportunities!',
      'featured.cta': 'Discover DrinkBall',
      'featured.pinkmoon': 'Discover Pink Moon',
      'featured.image': '[LIFESTYLE PHOTO: seaside terrace, people over 25]',
      'how.title': 'We drive brands. We create opportunities. We generate growth.',
      'how.item1.title': 'Development and positioning',
      'how.item1.text': "We strengthen each brand's proposition, identifying its potential and building a strategy to stand out and connect with new consumers.",
      'how.item2.title': 'Expansion and commercial opportunities',
      'how.item2.text': 'We connect brands with new markets, channels and customers, developing opportunities that drive their growth and commercial presence.',
      'how.item3.title': 'Visibility and connection with the consumer',
      'how.item3.text': "We boost each brand's presence through display strategies, activations and actions that generate recognition and preference.",
      'how.item4.title': 'Strategic growth partners',
      'how.item4.text': 'We work alongside each brand with commitment, closeness and management focused on building solid relationships and sustainable results.',
      'cta.title': 'Have a brand with potential? Let\'s talk.',
      'cta.button': 'Book a meeting',

      // ---------- Our brands (index page) ----------
      'bp.h1': 'Brands we grow',
      'bp.intro': 'Every brand in our portfolio has its own plan: positioning, channels, pricing and point-of-sale execution. Meet the brands we represent in Chile.',
      'bp.filter.all': 'All',
      'bp.filter.alcohol': 'Alcoholic beverages',
      'bp.filter.noalcohol': 'Non-alcoholic beverages',
      'bp.filter.alimentos': 'Food and pets',
      'bp.card.drinkball': 'Ready-to-drink cocktails · Comary, Brazil · "Innovation and attitude"',
      'bp.card.pinkmoon': 'Sparkling drink · Comary, Brazil · "Experience and style"', 'representa.title': 'Want your brand to be next?',
      'representa.text': 'We look for food and beverage brands with proven quality and growth potential. We bring market knowledge, the commercial network and execution.',

      // ---------- About us ----------
      'about.label': 'About us',
      'about.h1': 'We are the brand accelerator that turns potential into growth',
      'about.image': '[CORPORATE PHOTO / VIDEO]',
      'about.history.title': 'Our history',
      'about.history.p1': '<strong>Comercial Amerika SpA</strong> is a Chilean company that develops, positions and distributes food and beverage brands, taking them from origin to the consumer in Chile and the Andean Region.',
      'about.history.p2': 'We were born from more than 30 years leading commercial teams at multinational consumer goods companies, in Chile and abroad. Today we put that experience at the service of manufacturers who are not just looking for a distributor, but for a partner to develop, position and grow their brand.',
      'about.dedicated.title': 'How we accelerate your brand',
      'about.dedicated.sub': 'Every stage adds up. We manage the entire journey, from origin to shelf, so your brand goes further.',
      'about.mission.eyebrow': 'Purpose',
      'about.vision.eyebrow': 'Aspiration',
      'about.ded1.title': 'Import',
      'about.ded1.text': 'We work directly with established manufacturers —such as Comary (Brazil, 1952) and Vieira (Portugal, 1943)— and manage every detail of foreign trade and customs.',
      'about.ded2.title': 'Registration and compliance',
      'about.ded2.text': 'We clear the regulatory path: registrations with SAG, the Health Authority (SEREMI), Customs and the municipality, with labeling and seals adapted at origin.',
      'about.ded3.title': 'Positioning and commercial strategy',
      'about.ded3.text': 'We build your brand\'s positioning and a tailored commercial strategy: per-channel pricing, assortment and promotional plans that sell.',
      'about.ded4.title': 'Distribution',
      'about.ded4.text': 'We place your product in supermarkets, convenience stores, traditional trade, wholesalers, HORECA and specialty stores, with our own logistics from Colina.',
      'about.ded5.title': 'Point-of-sale execution',
      'about.ded5.text': 'We activate the brand where the purchase decision happens: launches, tastings, displays and trade marketing to drive rotation and repeat purchase.',
      'about.mission': 'Mission',
      'about.mission.text': "Provide high-value commercial solutions through exceptional service and efficient sales management, connecting quality products with the needs of our customers and consumers to ensure their satisfaction.",
      'about.vision': 'Vision',
      'about.vision.text': "Be a benchmark for commercial excellence in domestic and international markets, recognized for our ability to develop and position brands, innovate in sales and build customer and consumer loyalty.",
      'about.why.title': 'Why Amerika',
      'about.why.text': 'Our difference is not in <em>what</em> we sell, but in <em>how</em> we grow a brand. We combine market intelligence, speed to spot trends and an advisory relationship —not just a sales one— with the brands and clients we work with.',
      'about.why1': 'Market intelligence',
      'about.why2': 'Speed (time to market)',
      'about.why3': 'Advisory, not just sales',
      'about.why4': 'Long-term relationships',
      'about.r1.lbl': 'growth in core lines vs. previous year',
      'about.r2.lbl': 'SKUs incorporated in major chains',
      'about.r3.lbl': 'new SKUs developed',
      'about.ally.title': 'Partners',
      'about.ally.intro': 'Established manufacturers that trust us to develop and grow their brands in Chile.',
      'about.ally.comary': 'Brazil · Since 1952',
      'about.ally.comary.name': 'Comary',
      'about.ally.vieira': 'Portugal · Since 1943',
      'about.ally.vieira.name': 'Vieira',




      'about.team.title': 'Management team',
      'about.team.text': 'A team that has managed brands and channels at multinational consumer goods companies, now at the service of your brand\'s growth.',
      'about.team.cta': 'Meet the team',
      'about.team.modal.title': 'Management team',
      "about.ally.eyebrow": "Our network of partners",
      "about.ally.comary.description": "A Brazilian beverage company with more than seven decades of experience. Its multi-category portfolio includes recognized brands, combining industrial expertise, innovation and market knowledge to reach different consumers and consumption occasions.",
      "about.ally.vieira.description": "A Portuguese company with a long-standing tradition in the food industry. Specializing in biscuits, almonds and confectionery, it combines tradition, quality and innovation to develop products for international markets.",
      "about.ally.visit": "Discover the company",
      "about.ally.closing": "We believe in relationships that create long-term value: connecting international experience with real growth opportunities in the Chilean market.",
      'role.commercial': 'Commercial Manager',
      'role.ceo': 'General Manager',
      'role.community': 'Community Manager',
      'role.supply': 'Supply Manager',
      'eq.eyebrow': 'COMERCIAL AMERIKA',
      'eq.h1': 'The people who power your brands',
      'eq.intro': 'A team committed to developing, positioning and growing brands in the Chilean market.',
      'eq.team.label': 'OUR TEAM',
      'eq.team.title': 'Management team',
      'eq.team.text': 'Experience, commercial judgement and commitment at the service of every brand.',
      'eq.back': 'Back to About us',
      // ---------- Team biographies ----------
      'eq.ignacio.experience': 'Over 30 years of experience',
      'eq.ignacio.bio': 'Commercial experience at Nestlé and Arcor.',
      'eq.linkedin': 'View LinkedIn profile',

      // ---------- Route to market ----------
      'route.h1': 'Your brand, from origin to shelf',
      'route.intro': 'We boost your brand at every stage of the journey to market: importation, regulatory compliance, channel-specific strategy, distribution, and point-of-sale activation. A single partner, focused on growing your brand.',
      'route.channels.title': 'Channels we serve',
      'route.ch1.title': 'Supermarkets',
      'route.ch1.text': 'We work with the country\'s leading chains and regional supermarkets, ensuring display, availability and flawless execution in every store.',
      'route.ch2.title': 'Convenience stores',
      'route.ch2.text': 'Quick-purchase outlets with high daily turnover. The ideal channel for RTD beverages, snacks and impulse products.',
      'route.ch3.title': 'Traditional trade and wholesalers',
      'route.ch3.text': 'Neighborhood stores, liquor stores and wholesalers. Capillary coverage so your brand is present in every district.',
      'route.ch4.title': 'HORECA',
      'route.ch4.text': 'Hotels, restaurants, bars and cafés. Consumption occasions that build brand value and loyalty.',
      'route.ch5.title': 'Specialized stores',
      'route.ch5.text': 'Gourmet, niche and health stores. A direct space to connect with premium and demanding consumers.',
      'route.ch6.title': 'E-commerce',
      'route.ch6.text': 'Digital platforms, marketplaces and quick-delivery apps to reach the end customer directly.',
      'route.coverage.title': 'Regional coverage and logistics',
      'route.coverage.p1': 'We operate from our storage and distribution center in <strong>Colina, Metropolitan Region</strong>. From there we coordinate importing and distribution in <strong>Chile, with expansion planned for Peru and Argentina</strong>.',
      'route.coverage.p2': '[To complete: chains and channels currently covered per country, and what is coming.]',
      'route.coverage.image': '[MAP OF CHILE, PERU AND ARGENTINA: current and projected coverage]',
      'route.services.title': 'Services that add value',
      'route.srv1.title': 'Marketing and trade marketing',
      'route.srv1.text': 'Launches, tastings, activations and trade fair presence to make your brand known.',
      'route.srv2.title': 'Regulatory advisory',
      'route.srv2.text': 'We sort out Chilean labeling and registrations from the country of origin, without slowing your market entry.',
      'route.srv3.title': 'Sales and rotation reports',
      'route.srv3.text': 'Regular sales and rotation reports so you decide with data, not intuition.',

      'route.steps.title': 'How we work with your brand',
      'route.step1.title': 'Brand and market assessment',
      'route.step1.text': "We analyze your product's potential, local competition and real opportunities in every channel before taking a single step.",
      'route.step2.title': 'Registrations and regulatory compliance',
      'route.step2.text': 'We manage registrations, authorizations and regulatory requirements to market your product in Chile, including local labeling and seals adapted at origin.',
      'route.step3.title': 'Commercial strategy and channel pricing',
      'route.step3.text': 'We define the price architecture, the right assortment and a promotional plan tailored to each customer.',
      'route.step4.title': 'Entry into retail chains and efficient distribution',
      'route.step4.text': 'We negotiate retail entry and ensure continuous distribution from our logistics center in Colina.',
      'route.step5.title': 'Point-of-sale execution and marketing',
      'route.step5.text': 'Activations, launches, tastings and trade marketing to drive rotation and repeat purchase.',
      'route.model.title': 'Transparent agreement model:',
      'route.model.text': ' Commercial terms (margins, deadlines and service commitments) are discussed in a meeting with each brand.',
      'route.trends.title': 'What we see in the market',
      'route.trends.subtitle': 'We read the market and adapt your brand\'s strategy to what consumers are really asking for.',
      'route.trend1.title': 'Convenience',
      'route.trend1.text': 'More prepared foods, online shopping and home delivery: convenience leads.',
      'route.trend2.title': 'Health and wellness',
      'route.trend2.text': 'Consumers look for healthy products, with clear labels and informed decisions.',
      'route.trend3.title': 'Value for money',
      'route.trend3.text': 'The price-quality relationship remains decisive, in both modern and traditional channels.',
      'route.cta.title': 'Is your brand ready to grow in Chile?',

      // ---------- Contact ----------
      'contact.h1': 'Let\'s talk',
      'contact.subtitle': 'Choose the option that best describes you in the form and we will contact you within 24 business hours.',
      'contact.email.lbl': 'Commercial email',
      'contact.email.val': 'contacto@comercialamerika.cl',
      'contact.phone.lbl': 'Phone / WhatsApp',
      'contact.phone.val': '+56 9 5610 0329',
      'contact.hours': 'Opening hours: Monday to Friday, 9:00 am - 6:00 pm',
      'contact.office.lbl': 'Warehouse and office',
      'contact.office.val': 'Colina, Metropolitan Region · Chile',
      'contact.office.note': 'Distribution and shipping only (not open to the public)',
      'contact.map': '[MAP: warehouse in Colina, Metropolitan Region]',
      'contact.form.perfil': 'I am…',
      'contact.perfil1': 'Brand or manufacturer',
      'contact.perfil2': 'Customer: supermarket, grocery store, HORECA',
      'contact.perfil3': 'Service provider',
      'contact.perfil4': 'Job applicant (work with us)',
      'contact.pais1': 'Chile',
      'contact.pais2': 'Peru',
      'contact.pais3': 'Argentina',
      'contact.pais4': 'Other',
      'contact.form.name': 'Name',
      'contact.ph.name': 'Your name',
      'contact.form.company': 'Company',
      'contact.ph.company': 'Your company\'s name',
      'contact.form.cargo': 'Position',
      'contact.ph.cargo': 'E.g.: Purchasing manager',
      'contact.form.country': 'Country',
      'contact.form.email': 'Email',
      'contact.ph.email': 'email@company.com',
      'contact.form.phone': 'Phone',
      'contact.ph.phone': '+56 9 ...',
      'contact.form.message': 'Message',
      'contact.ph.message': 'Tell us what you need: distribute a brand (manufacturers) or buy our products (customers)',
      'contact.form.privacy': "I authorize processing of my data to respond to my inquiry under the <a href=\"privacidad.html\" data-consent-open>privacy policy</a> (currently applicable Law 19,628).",
      'contact.form.submit': 'Send message',
      'contact.alert.success': 'Message sent! We will contact you within 24 business hours.',
      'contact.alert.error': 'There was a problem sending your message. Check your details and try again.',

      // ---------- Age gate (alcohol pages) ----------
      'age.title': 'Content for people over 18',
      'age.text': 'This page shows alcoholic beverages. Their sale is prohibited to people under 18 (Chilean Law 21.363).',
      'age.yes': 'Yes, I am over 18',
      'age.no': 'No, leave',
      'age.badge': '⚠ Alcoholic beverage · For people over 18 only',
      'age.restricted.title': 'Sorry, access restricted',
      'age.restricted.badge': '⛔ Restricted Access',
      'age.restricted.text': 'In accordance with Law 21.363, you must be 18 or older to view content related to alcoholic beverages.',
      'age.retry': 'Verify age again',

      // ---------- DrinkBall ----------
      'db.tagline': 'Ready-to-drink cocktails · "Chill it, open it, enjoy it"',
      'db.cta': 'I want to sell it in my business',
      'db.hero.photo': '[HERO "GELOU, ABRIU, CURTIU": can coming out of an ice bucket, blurred beach background]',
      'db.history': "DrinkBall is the ready-to-drink cocktail (RTD) line of <strong>Comary</strong>, a Brazilian beverage manufacturer. Comercial Amerika imports and distributes the brand in Chile.",
      'db.portfolio.title': '10 flavors ready to enjoy',
      'db.portfolio.note': 'Known flavors of the DrinkBall line (formats to be confirmed with Comary).',
      'db.f1.name': 'Piña Bolada',
      'db.f1.desc': 'Pineapple and coconut · Tropical',
      'db.f2.name': 'Mate Limao Spritz',
      'db.f2.desc': 'Mate leaves and lime · Classics',
      'db.f3.name': 'Torta de Limao',
      'db.f3.desc': "Chantilly cream and lemon · Creamy",
      'db.f4.name': 'Caipiríssima',
      'db.f4.desc': 'Lime and mint · The Brazilian classic, ready to serve',
      'db.f5.name': 'Summer Blue',
      'db.f5.desc': 'Passion fruit and mint · Herbal beach freshness.',
      'db.f.ph1': '[PACKSHOT: Caipiríssima can]',
      'db.f.ph2': '[PACKSHOT: Mate Limao Spritz can]',
      'db.f.ph3': '[PACKSHOT: Piña Bolada can]',
      'db.f.ph4': '[PACKSHOT: Banana Split can]',
      'db.f.ph5': '[PACKSHOT: Doce de Leite can]',
      'db.occasion.title': 'Consumption occasion',
      'db.occasion.note': 'Parties, the beach, festivals, and get-togethers. Wherever and whenever you like—just take off the lid and relax.',
      'db.occ1.title': 'Terrace & Chilean Summer',
      'db.occ1.text': 'Sunset, an ice-filled cooler and 300 ml bottles ready to open and share, no preparation needed.',
      'db.occ1.ph': '[PHOTO: consumption on a seaside terrace]',
      'db.occ2.title': 'Served in a Glass / Real Cocktail',
      'db.occ2.text': 'Balanced recipes with real alcohol content (10% - 14%), ideal served with ice and garnish.',
      'db.occ2.ph': '[PHOTO: served in a glass with ice and garnish]',
      'db.occ3.title': 'HORECA & Retail Channel',
      'db.occ3.text': 'High visual impact on supermarket shelves, convenience stores, liquor stores and the traditional channel.',
      'db.occ3.ph': '[PHOTO: can on the shelf or in a convenience cooler]',
      'db.cta2.title': 'Want to sell DrinkBall in your business?',
      'db.label': 'Ready-to-Drink Cocktails (RTD) · Comary',
      'db.signature': 'Imported and distributed by: Comercial Amerika SpA · Tax ID 78.474.378-0 · Colina, Metropolitan Region, Chile.',
      'db.caption': 'DRINKBALL · READY TO DRINK',
      'db.toast': 'Redirecting to the Comercial Amerika contact form...',
      'db.ed.flavors': '10 Flavors',
      'db.abv': "Alcohol content: 10%–14% vol.",
      'db.format': 'Official format: 300 ml · Exclusive in Chile: Comercial Amerika',
      'db.explore': 'Explore all 10 flavors',
      'db.port.label': 'Official Comary Portfolio',
      'db.filter.all': 'All (10)',
      'db.filter.tropical': 'Classics & Tropical (6)',
      'db.filter.creamy': 'Creamy & Milkshakes (4)',
      'db.cat.classic': 'Classic',
      'db.cat.tropical': 'Tropical',
      'db.cat.creamy': 'Creamy',
      'db.occ.label': 'Experience & Point of Sale',
      'db.ed.badge': 'R&D · Innovation & Experience',
      'db.ed.title': 'Chilled, opened, enjoyed: a new consumption category',
      'db.ed.text': 'With a patented round format and high visual impact, DrinkBall stands out for its practicality, convenience and variety of flavors. Its catalog includes classic, tropical and creamy options, with refreshing drinks, sweeter flavors and combinations designed for different palates. A simple, no-fuss proposition for those looking for tasty, affordable ready-to-drink beverages.',
      'db.ed.s1': 'Single-serve format',
      'db.ed.s2': 'ABV Strength',
      'db.ed.s3': 'Tropical & Creamy',
      'db.f6.name': 'Tropical Sunset',
      'db.f6.desc': 'Ginger and lemon · Inspired by the iconic Moscow Mule.',
      'db.f7.name': 'Banana Split',
      'db.f7.desc': 'Banana & cream · Velvety and indulgent texture.',
      'db.f8.name': 'Chocolate Milkshake',
      'db.f8.desc': 'Creamy chocolate · Rich cocoa with smooth dairy notes.',
      'db.f9.name': 'Strawberry Milkshake',
      'db.f9.desc': 'Creamy strawberry · Balanced sweetness and smooth body.',
      'db.f10.name': 'Doce de Leite',
      'db.f10.desc': "Doce de Leite · Creamy milk caramel",

      // ---------- Pink Moon ----------
      'pm.label': "Sparkling beverages · Comary",
      'pm.tagline': '"Light, refreshing and made to celebrate." An offering designed to turn everyday gatherings into special moments, with a fresh personality full of style.',
      'pm.abv': "Alcohol content: 6% vol.",
      'pm.exclusive': "Importer in Chile: Comercial Amerika",
      'pm.signature': 'Imported and distributed by: Comercial Amerika SpA · Tax ID 78.474.378-0 · Colina, Metropolitan Region, Chile.',
      'pm.caption': 'PINK MOON · MOMENTS TO CELEBRATE',
      'pm.promo.badge': 'Comary Brazil • Since 1952',
      'pm.promo.title': 'More color, sparkle and attitude in every toast',
      'pm.promo.text': 'With a versatile and appealing profile, Pink Moon combines lightness, freshness, and personality in an offering designed for sharing good times. It is a brand that captures the youthful, social, and spontaneous lifestyle of those who celebrate life with extra color, sparkle, and attitude. Featuring a mild alcohol content, a balanced flavor, and an accessible profile, Pink Moon delivers a pleasant, versatile, and refreshing experience. Its flavors blend lightness with character, making it the ideal choice for those seeking a convenient, tasty drink—perfect for sharing good moments.',
      'pm.history': 'With a versatile and pleasant profile, <strong>Pink Moon</strong> combines lightness, freshness and personality in a proposal designed for sharing good times. A brand that reflects the young, social and spontaneous lifestyle of those who celebrate life with more color, sparkle and attitude. Produced by <strong>Comary</strong> (Brazil, since 1952) and distributed exclusively in Chile by <strong>Comercial Amerika</strong>.',
      'pm.portfolio.title': 'Official Pink Moon Portfolio',
      'pm.portfolio.note': 'A variety of refreshing profiles tailored for every occasion and distribution channel.',
      'pm.p1.formats': '750ml • Can 310ml • 275ml',
      'pm.p1.name': 'Rosé (Rosado)',
      'pm.p1.desc': 'The brand classic. Delicate pink hue, soft bubbles and notes of red berries and flowers. Available in 750ml Bottle, 310ml Can and 275ml.',
      'pm.p2.formats': '750ml • Can 310ml',
      'pm.p2.name': 'Peach (Pêssego)',
      'pm.p2.desc': 'Fresh peach touch paired with the liveliness of a soft sparkling drink. Ideal ice-cold for terrace afternoons. 750ml and 310ml Can formats.',
      'pm.p3.formats': '750ml • 275ml',
      'pm.p3.name': 'White (Blanc)',
      'pm.p3.desc': 'Clean, balanced and deeply refreshing profile with subtle citrus and tropical notes. Available in 750ml and 275ml.',
      'pm.p4.formats': '0.0% Alcohol • Red Draft',
      'pm.p4.name': 'Zero Alcohol & Red Draft',
      'pm.p4.desc': 'Alcohol-free and light cocktail options to include every guest in the celebration without losing the Pink Moon style.',
      'pm.occasion.title': 'From everyday moments to big celebrations',
      'pm.occasion.note': 'Full coverage of categories and consumption occasions with a hassle-free experience.',
      'pm.occ1.title': 'Parties & Gatherings',
      'pm.occ1.text': 'The ideal can or bottle format to share with friends, featuring a balanced flavor that pleases every palate.',
      'pm.occ2.title': 'Terrace / After Office',
      'pm.occ2.text': 'Warm sunset light, great music and the freshness of a sparkling drink always served ice-cold.',
      'pm.occ3.title': 'HORECA & Retail Channel',
      'pm.occ3.text': "A commercial offering aimed at supermarkets, convenience stores, liquor stores and Chile's traditional retail channel.",
      'pm.cta2.title': 'Want to sell Pink Moon in your business?',

      // ---------- Commercial sheet (common to both brands) ----------

      // ---------- Privacy policy (EN) ----------
      'page.privacy.title': 'Privacy Policy | Comercial Amerika SpA',
      'page.privacy.desc': "How Comercial Amerika processes and retains personal data and handles rights under Chile's currently applicable Law 19,628.",
      'privacy.label': 'Legal',
      'privacy.h1': 'Privacy policy',
      'privacy.s1.title': '1. Data controller',
      'privacy.s1.text': '<strong>Comercial Amerika SpA</strong>, with offices and distribution center in Colina, Metropolitan Region, Chile, is the controller of the user\'s personal data. Contact email: contacto@comercialamerika.cl.',
      'privacy.s2.title': '2. Data we process',
      'privacy.s2.text': 'The data you provide voluntarily in the contact form: name, company, position, email, phone, country, profile type and your message contents. We do not request sensitive data (health, ethnic origin, beliefs, etc.). We do not knowingly collect data from people under 18.',
      'privacy.s3.title': '3. Purpose and legal basis',
      'privacy.s3.text': "We process data to respond to inquiries, handle commercial requests, and arrange meetings or quotes, based on the authorization provided when submitting the form under currently applicable Chilean Law 19,628. Marketing communications are optional and require a separate checkbox.",
      'privacy.s4.title': '4. Retention period',
      'privacy.s4.text': "Messages arrive in the company email inbox and the server attempts to store a consent record. The current record system has no scheduled automatic deletion; removal requires administrative action. Comercial Amerika must define and apply appropriate retention periods based on each purpose and legal requirements. You may request deletion where legally applicable.",
      'privacy.s5.title': '5. Third parties and international transfer',
      'privacy.s5.text': "Comercial Amerika SpA receives the data, which may also be processed by the technology providers needed for website hosting and company email. If an inquiry requires sharing data with manufacturers or third parties, we will explain the purpose and seek authorization where applicable. We do not sell personal data.",
      'privacy.s6.title': "Rights under currently applicable Law 19,628",
      'privacy.s6.text': "You may request <strong>information and access</strong> about your data, its origin, recipients and purpose; <strong>correction</strong> of inaccurate information; <strong>deletion</strong> where appropriate; and <strong>blocking</strong> in cases provided by law. You may <strong>object to the use of your data for advertising</strong> and unsubscribe from marketing. Contact <strong>contacto@comercialamerika.cl</strong> with the subject 'Personal data protection'. Requests are handled under Articles 12–16 of Law 19,628. Data portability introduced by Law 21,719 is not yet in force.",
      'privacy.s7.title': '7. Security and consent record',
      'privacy.s7.text': "The form emails messages to the company and attempts to store a record outside the public website folder, containing date, time, consent version, name, email and marketing preference. If storing the consent record fails, the form stops submission and displays an error. Access, backup and deletion processes must be verified with the hosting provider.",
      'privacy.s8.title': '8. Measurement and cookies',
      'privacy.s8.text': "We use Google Analytics 4 through Google Tag Manager for statistical purposes, subject to user consent. You can withdraw your consent at any time through our <a href=\"cookies.html\">cookie policy</a>.",
      'privacy.s9.title': '9. Changes to this policy',
      'privacy.s9.text': "This policy describes processing under <strong>Law 19,628, currently in force</strong>. Law 21,719, amended by Law 21,855, is scheduled to take effect on <strong>October 15, 2027</strong>. We will revise the policy if our operations or applicable legislation change.",
      'privacy.version': "Version 1.1 · December 3, 2026 · Comercial Amerika SpA",
      'page.cookies.title': 'Cookie Policy | Comercial Amerika SpA',
      'page.cookies.desc': 'How Comercial Amerika SpA uses cookies on its site: technical and measurement cookies, management from your browser and from the cookie notice.',
      'cookiep.label': 'Legal',
      'cookiep.h1': 'Cookie policy',
      'cookiep.s1.title': '1. What cookies are',
      'cookiep.s1.text': 'Cookies are small text files that websites store on the user\'s device when they visit them. They are used to remember preferences, improve the browsing experience and obtain statistical information about site usage.',
      'cookiep.s2.title': '2. Types of cookies we use',
      'cookiep.s2.text': "<strong>Technical storage:</strong> remembers language, age confirmation and cookie preferences. <strong>Analytics cookies:</strong> Google Analytics 4, managed through Google Tag Manager, enables statistical analysis of website usage. Analytics requires prior consent. We do not use these tools for advertising personalization.<br><br><strong>Temporary conversion cookie:</strong> the amerika_lead_confirmed cookie allows a business inquiry to be counted when the mail system accepts it for sending and you have authorized analytics. It has a maximum lifetime of 120 seconds and is deleted when the confirmation is processed. It does not contain personal data entered in the form.",
      'cookiep.s3.title': '3. Cookie management',
      'cookiep.s3.text': "You can accept or reject analytics cookies before they are activated. To change your decision or withdraw your consent, use the button below. Rejecting analytics does not prevent you from browsing the website. See our <a href=\"privacidad.html\">privacy policy</a>.",
      'cookiep.s4.title': '4. Updates to this policy',
      'cookiep.s4.text': 'Comercial Amerika SpA reserves the right to modify this cookie policy to adapt it to legislative developments or changes in our practices. We recommend reviewing this policy periodically.',
      'footer.cookies': 'Cookie policy',
      'consent.link': 'Basic personal data protection information',
      'consent.title': 'Basic personal data protection information',
      'consent.intro': 'Learn how we handle and protect your personal information.',
      'consent.footer': 'Your personal information deserves responsible handling.',
      'consent.r1.lbl': 'Data controller:',
      'consent.r1.val': 'Comercial Amerika SpA, Tax ID 78.474.378-0, with registered office in Colina, Metropolitan Region, Chile.',
      'consent.r2.lbl': 'Main purpose:',
      'consent.r2.val': 'Handling your contact request, processing your purchase or distribution request and/or answering the queries sent through this form.',
      'consent.r3.lbl': 'Legitimate bases:',
      'consent.r3.val': "Authorization to process this inquiry under Law 19,628. Marketing communications require separate optional consent.",
      'consent.r4.lbl': 'Retention period:',
      'consent.r4.val': "Messages arrive in the company email inbox and consent records are stored on the server. No automatic deletion is currently scheduled; retention and deletion procedures must be defined and implemented.",
      'consent.r5.lbl': 'Recipients:',
      'consent.r5.val': "Authorized Comercial Amerika personnel and necessary web hosting and email providers; any additional disclosures will be explained where applicable.",
      'consent.r6.lbl': "Rights under Law 19,628:",
      'consent.r6.val': "You may request information or access, correction, deletion and blocking, and object to advertising use. Email contacto@comercialamerika.cl with the subject 'Personal data protection'. See our <a href=\"privacidad.html\">privacy policy</a>.",
      'consent.accept': 'Accept and continue',
      'contact.form.comms': 'I authorize the sending of commercial communications, offers and news from Comercial Amerika SpA via electronic means (Email/WhatsApp). Optional.',
      'cookies.text': "We use Google Analytics through Google Tag Manager to measure website usage, only with your consent. You can accept or reject analytics. See our <a href=\"cookies.html\">cookie policy</a>.",
      'cookies.manage': "Manage cookie preferences",
      'cookies.accept': 'Accept',
      'bg.badge': 'Exclusive portfolio for Chile',
      'bg.view.label': 'Switch gallery view',
      'bg.view.accordion': 'Accordion',
      'bg.view.grid': 'Grid',
      'bg.filters.label': 'Filter by category',
      'bg.open': 'View full profile',
      'bg.open.sr': 'View profile of',
      'bg.details': 'View details',
      'bg.close': 'Close',
      'bg.modal.about': 'About the brand',
      'bg.modal.origin': 'Origin',
      'bg.modal.maker': 'Manufacturer',
      'bg.modal.dist': 'Distribution',
      'bg.modal.dist.val': 'Exclusive for Chile',
      'bg.modal.flavors': 'Flavors',
      'bg.modal.page': 'View brand page',
      'bg.modal.cta': 'Interested in carrying this brand?',
      'bg.modal.btn': 'Ask about this brand',
      'bg.about.drinkball': 'Ready-to-drink cocktails, straight from Brazil. By Comary, a manufacturer with more than 70 years of history (since 1952).',
      'bg.about.pinkmoon': 'Soft sparkling drink by Comary, Brazil. Brand tagline: “Experience and style”.', 'bg.country.br': 'Brazil',
      'bg.country.es': 'Spain',
      'route.lbl.multicanal': 'Multichannel strategy',
      'route.lbl.infra': 'Infrastructure',
    "home.selection.title": "We identify brands with potential",
    'how.selection.text': "We select brands using a ten-criteria methodology to identify, analyze and assess their growth potential in Chile and the region.",
    'how.selection.link': "Discover our methodology",
    'route.selection.label': "Strategic selection",
    'route.selection.title': "Our brand selection methodology",
    'route.selection.intro': "We assess growth opportunities through a methodology that considers ten stages of analysis and selection.",
    'route.selection.item1.title': "Strategic definition",
    'route.selection.item1.text': "Target categories, markets and channels.",
    'route.selection.item2.title': "Opportunity discovery",
    'route.selection.item2.text': "Identification of international brands.",
    'route.selection.item3.title': "Initial feasibility",
    'route.selection.item3.text': "Commercial, regulatory and operational requirements.",
    'route.selection.item4.title': "Success in the home market",
    'route.selection.item4.text': "Track record and performance in the home market.",
    'route.selection.item5.title': "Market potential",
    'route.selection.item5.text': "Demand, competition and local consumers.",
    'route.selection.item6.title': "Economic feasibility",
    'route.selection.item6.text': "Profitability and commercial competitiveness.",
    'route.selection.item7.title': "Manufacturer partnerships",
    'route.selection.item7.text': "Capacity and conditions for collaboration.",
    'route.selection.item8.title': "Comprehensive assessment",
    'route.selection.item8.text': "Comparative analysis of opportunities.",
    'route.selection.item9.title': "Commercial validation",
    'route.selection.item9.text': "Market testing and commercial acceptance.",
    'route.selection.item10.title': "Strategic selection",
    'route.selection.item10.text': "Prioritization and monitoring of opportunities.",

      'route.lbl.proceso': 'Integrated process',
      'route.lbl.soporte': 'Ongoing support',
      'route.map.badge': 'Chile, with expansion plans for Peru and Argentina',
      'cookies.reject': 'Reject',
      'about.mission.short': "We connect quality products with people through exceptional service and efficient sales.",
      'about.vision.short': "To be a benchmark for commercial excellence in Chile and beyond.",
      'about.values.title': 'Our values',
      'about.v1.title': 'Excellence',
      'about.v1.text': 'We do things right, with method, measurement and high standards.',
      'about.v2.title': 'Closeness',
      'about.v2.text': 'We know the people behind every brand and treat it as our own.',
      'about.v3.title': 'Agility',
      'about.v3.text': 'We decide fast and execute without bureaucracy.',
      'about.v4.title': 'Transparency',
      'about.v4.text': 'Clear agreements, open information and reports that make sense.',
      'about.v5.title': 'Results',
      'about.v5.text': 'We measure our success by the real growth of the brands we empower.',
      'cta.brand': 'Boost your brand',
      'cta.buy': 'I want to buy',
      'cta.meeting': 'Book a meeting',
      'stats.n1': '+30',
      'stats.n1.lbl': 'years of experience in mass consumption',
      'stats.n2': '6',
      'stats.n2.lbl': 'sales channels',
      'stats.n3': '2',
      'stats.n3.lbl': 'confirmed international brands',
      'stats.n5': '+2',
      'stats.n5.lbl': 'brands in the process of being added',
      'stats.n4': 'Chile',
      'stats.n4.lbl': 'with expansion planned for Peru and Argentina',
      'how.label': 'How we empower your brand',
      'manifesto.title': 'Your brand, our market, sustainable results',
      'manifesto.text': 'We are a company specialized in empowering brands. We combine over 30 years of commercial experience with the agility of a modern operation to position your products in the market, expand their distribution, and drive sustainable growth.',
      'close.title': 'Have a brand with potential? Let\'s make it grow together.',
      'close.text': 'Tell us about your product and we will show you how to take it to the Chilean shelf.',
      'route.map.title': 'Chile · expansion to Peru and Argentina',
      'route.map.sub': 'Main Operations Center: Colina, Metropolitan Region',

      // ---------- Nosotros: stepper ----------
      'ns.l1': '1. Import',
      'ns.l2': '2. Compliance',
      'ns.l3': '3. Strategy',
      'ns.l4': '4. Distribution',
      'ns.l5': '5. Point of Sale',
      'ns.b1': 'STAGE 01 OF 05',
      'ns.b2': 'STAGE 02 OF 05',
      'ns.b3': 'STAGE 03 OF 05',
      'ns.b4': 'STAGE 04 OF 05',
      'ns.b5': 'STAGE 05 OF 05',
      'ns.t1': 'Import',
      'ns.t2': 'Registrations and compliance',
      'ns.t3': 'Commercial strategy',
      'ns.t4': 'Distribution',
      'ns.t5': 'Point-of-sale execution',
      'ns.d1': 'We work directly with established manufacturers —such as Comary (Brazil, 1952) and Vieira (Portugal, 1943)— and manage every detail of foreign trade and customs.',
      'ns.d2': 'We clear the regulatory path: registrations with SAG, the Health Authority (SEREMI), Customs and the municipality, with labeling and seals adapted at origin.',
      'ns.d3': 'We build your brand\'s positioning and a tailored commercial strategy: per-channel pricing, assortment and promotional plans that sell.',
      'ns.d4': 'We place your product in supermarkets, convenience stores, traditional trade, wholesalers, HORECA and specialty stores, with our own logistics from Colina.',
      'ns.d5': 'We activate the brand where the purchase decision happens: launches, tastings, displays and trade marketing to drive rotation and repeat purchase.',
      'ns.tt1': 'Foreign Trade',
      'ns.tt2': 'Local Regulation',
      'ns.tt3': 'Positioning',
      'ns.tt4': 'Central Logistics',
      'ns.tt5': 'Trade Marketing',
      'ns.td1': 'Direct contact with origins in Brazil and Portugal.',
      'ns.td2': 'Regulatory compliance and labeling from the origin.',
      'ns.td3': 'Brand, price and channel strategy.',
      'ns.td4': 'Direct dispatch from our Colina warehouse.',
      'ns.td5': 'Active rotation and repeat purchase on the shelf.',
      'ns.prev': 'Previous',
      'ns.next': 'Next stage →',
      'ns.first': 'Back to start',
      // ---------- Brand gallery by country ----------
      'gb.country.select': 'Select country',
      'gb.country.br': 'Brazil',
      'gb.country.pt': 'Portugal',
      'gb.country.pe': 'Peru',
      'gb.country.ar': 'Argentina',

      'gb.manufacturer': 'MANUFACTURER',
      'gb.manufacturer.partner': 'MANUFACTURER / PARTNER',
      'gb.manufacturer.link': 'Meet the manufacturer →',

      'gb.comary.desc': 'Brazilian manufacturer with extensive experience in beverage development. From Brazil, we grow brands with potential in the Chilean market.',

      'gb.vieira.desc': 'Portuguese manufacturer with a history dating back to 1943, part of our international partner network.',

      'gb.brands.title': 'Brands we are growing',

      'gb.drinkball.desc': 'Ready-to-drink cocktails · Comary, Brazil',
      'gb.pinkmoon.desc': 'Semi-sparkling wine · Comary, Brazil',

      'gb.details': 'View details →',

      'gb.coming.label': 'COMING SOON',
      'gb.coming.desc': 'We are exploring new opportunities and brands to continue connecting markets.',
      // ---------- Health warning ----------
      'legal.warning.aria': 'Health warning',
      'legal.importer': "Imported and distributed by: Comercial Amerika SpA · Tax ID 78.474.378-0 · Colina, Metropolitan Region, Chile.",
      'legal.minor': "Sale prohibited to persons under 18 years of age.",
      'legal.warning.title': 'WARNING',
      'legal.warning.text': 'HARMFUL ALCOHOL CONSUMPTION DAMAGES YOUR HEALTH.',
    },

    pt: {
      // ---------- Navegação / comuns ----------
      'nav.home': 'Início',
      'nav.brands': 'Nossas marcas',
      'nav.about': 'Quem somos',
      'nav.route': 'Como trabalhamos',
      'nav.contact': 'Fale conosco',
      'nav.distribute': 'Distribua conosco',
      'nav.menu': 'Menu',
      'nav.menu.close': 'Fechar menu',
      'aria.lang': 'Selecionar idioma',
      'aria.nav.left': 'Menu principal esquerdo',
      'aria.nav.right': 'Menu principal direito',
      'aria.stats': 'Comercial Amerika em números',
      'common.close': 'Fechar',

      // ---------- Rodapé ----------
      'footer.legal': 'Comercial Amerika SpA · RUT 78.474.378-0',
      'footer.contactline': 'contacto@comercialamerika.cl · Tel./WhatsApp +56 9 5610 0329',
      'footer.location': 'Colina, Região Metropolitana · Chile',
      'footer.rights': '© 2026 Comercial Amerika SpA. Todos os direitos reservados.',
      'footer.age': 'Venda de bebidas alcoólicas proibida para menores de 18 anos.',
      'footer.privacy': 'Política de privacidade',
      'footer.nav.title': 'Navegação',
      'footer.team': 'Nossa equipe',
      'footer.brands.title': 'Nossas marcas',
      'footer.allbrands': 'Todas as nossas marcas',
      'footer.info.title': 'Informações',
      'footer.contactinfo': 'Informações de contato',
      'footer.description': 'Impulsionamos marcas e conectamos produtos a novos mercados. Desenvolvemos oportunidades comerciais para promover seu crescimento.',
      'wa.aria': 'Fale conosco pelo WhatsApp',

      // ---------- Títulos de página / SEO ----------

      'page.index.title': 'Importação e distribuição de marcas no Chile | Comercial Amerika',
      'page.index.desc': 'Desenvolvemos, importamos e distribuímos marcas de alimentos e bebidas no Chile, com estratégia comercial, posicionamento e execução no ponto de venda.',

      'page.brands.title': 'Portfólio de marcas | Comercial Amerika',
      'page.brands.desc': 'Conheça nosso portfólio de marcas de alimentos e bebidas: DrinkBall, Pink Moon, Comary e Vieira. Desenvolvimento e distribuição de marcas no Chile.',

      'page.about.title': 'Quem somos | Comercial Amerika',
      'page.about.desc': 'Conheça a Comercial Amerika, empresa especializada no desenvolvimento e posicionamento de marcas de bens de consumo no Chile. Nossa história, missão e valores.',

      'page.route.title': 'Desenvolvimento e distribuição de marcas | Comercial Amerika',
      'page.route.desc': 'Soluções para marcas no Chile: importação, gestão regulatória, estratégia comercial por canal, distribuição e execução no ponto de venda.',

      'page.contact.title': 'Contato comercial e distribuição | Comercial Amerika',
      'page.contact.desc': 'Procura um distribuidor no Chile ou novas marcas para seu negócio? Entre em contato com a equipe comercial da Comercial Amerika.',

      'page.team.title': 'Equipe executiva | Comercial Amerika',
      'page.team.desc': 'Conheça a equipe executiva da Comercial Amerika e as pessoas que lideram o desenvolvimento e a distribuição de nossas marcas.',

      'page.drinkball.title': 'DrinkBall Chile – Coquetéis RTD | Comercial Amerika',
      'page.drinkball.desc': 'Conheça DrinkBall, marca brasileira de coquetéis prontos para beber da Comary. Portfólio e informações comerciais para empresas no Chile.',

      'page.pinkmoon.title': 'Pink Moon Chile – Bebidas frisantes | Comercial Amerika',
      'page.pinkmoon.desc': 'Conheça Pink Moon, marca brasileira de bebidas frisantes da Comary. Portfólio e informações comerciais para empresas no Chile.',

      // ---------- Página inicial ----------
      'hero.label': 'Chile · Peru · Argentina',
      'hero.title': 'Levamos grandes marcas à mesa do Chile e da Região Andina',
      'hero.subtitle': 'A Comercial Amerika desenvolve e posiciona marcas de alto potencial para o mercado chileno e a região',
      'hero.cta1': 'Conheça nossas marcas',
      'hero.cta2': 'Distribua conosco',
      'hero.rot1': 'Cobertura real: supermercados, conveniência, canal tradicional e HORECA',
      'hero.kicker': 'Especialistas no desenvolvimento de marcas de bens de consumo',
      'hero.headline': 'Impulsionamos e desenvolvemos marcas para conquistar mercados',
      'impact.title': 'Marcas que se vendem sozinhas',
      'impact.cta': 'Conheça nosso portfólio',
      'hero.image': '[VÍDEO CURTO OU CARROSSEL: gôndola com produtos · centro de distribuição em Colina · brinde com DrinkBall]',

      // ---------- Caminhos comerciais ----------
      'paths.brand.title': 'Sou uma marca ou fabricante',
      'paths.brand.text': 'Busco um parceiro comercial para posicionar minha marca de alimentos ou bebidas no Chile.',
      'paths.brand.cta': 'Veja como trabalhamos',
      'paths.client.title': 'Sou cliente',
      'paths.client.text': 'Quero comprar para meu supermercado, mercearia, loja de conveniência ou negócio HORECA.',
      'paths.client.cta': 'Quero comprar',

      // ---------- Indicadores ----------
      'stats.years.lbl': 'anos no setor de bens de consumo',
      'stats.countries.lbl': 'países',
      'stats.brands.lbl': 'marcas no portfólio',
      'stats.sku.lbl': 'SKUs em grandes redes',
      'stats.pv.lbl': 'pontos de venda',

      // ---------- Marcas e parceiros ----------
      'allies.title': 'Trabalhamos com',
      'brands.title': 'Nossas marcas',
      'brands.note': 'Logotipos em branco sobre fundo uniforme (solicitar material à Comary e aos demais fabricantes).',
      'brands.drinkball.name': 'DrinkBall',
      'brands.drinkball.desc': 'Coquetéis prontos para beber · RTD',
      'brands.pinkmoon.name': 'Pink Moon',
      'brands.pinkmoon.desc': 'Frisante · Experiência e estilo',

      // ---------- Destaque ----------
      'featured.label': 'Lançamento',
      'featured.title': 'DrinkBall e Pink Moon chegam ao Chile',
      'featured.text': 'Na Comercial Amerika, temos orgulho de anunciar nossa parceria estratégica com a Comary, empresa brasileira especializada na exportação de bebidas tropicais, que busca expandir sua presença e levar seus produtos ao mercado chileno. Essa colaboração representa uma nova oportunidade de conectar mercados, apresentar novos sabores ao Chile e fortalecer os laços comerciais entre os dois países. Comercial Amerika e Comary, crescendo juntas e criando novas oportunidades!',
      'featured.cta': 'Conheça DrinkBall',
      'featured.pinkmoon': 'Conheça Pink Moon',
      'featured.image': '[FOTO DE OCASIÃO DE CONSUMO: terraço à beira-mar, pessoas adultas (campanhas: apenas maiores de 25 anos)]',

      // ---------- Como impulsionamos sua marca ----------
      'how.title': 'Impulsionamos marcas. Criamos oportunidades. Geramos crescimento.',
      'how.item1.title': 'Desenvolvimento e posicionamento',
      'how.item1.text': 'Fortalecemos a proposta de cada marca, identificando seu potencial e construindo uma estratégia para se destacar e conectar-se com novos consumidores.',
      'how.item2.title': 'Expansão e oportunidades comerciais',
      'how.item2.text': 'Conectamos marcas a novos mercados, canais e clientes, desenvolvendo oportunidades que impulsionam seu crescimento e sua presença comercial.',
      'how.item3.title': 'Visibilidade e conexão com o consumidor',
      'how.item3.text': 'Fortalecemos a presença de cada marca por meio de estratégias de exposição, ativações e ações que geram reconhecimento e preferência.',
      'how.item4.title': 'Parceiros estratégicos de crescimento',
      'how.item4.text': 'Trabalhamos junto a cada marca com compromisso, proximidade e uma gestão orientada à construção de relações sólidas e resultados sustentáveis.',

      // ---------- Chamadas para ação ----------
      'cta.title': 'Tem uma marca com potencial? Vamos conversar.',
      'cta.button': 'Agende uma reunião',

      // ---------- Nossas marcas ----------
      'bp.h1': 'Marcas que fazemos crescer',
      'bp.intro': 'Cada marca de nosso portfólio conta com um plano próprio: posicionamento, canais, preços e execução no ponto de venda. Conheça as marcas que representamos no Chile.',
      'bp.filter.all': 'Todas',
      'bp.filter.alcohol': 'Bebidas alcoólicas',
      'bp.filter.noalcohol': 'Bebidas não alcoólicas',
      'bp.filter.alimentos': 'Alimentos e produtos para pets',
      'bp.card.drinkball': 'Coquetéis prontos para beber · Comary, Brasil · "Inovação e atitude"',
      'bp.card.pinkmoon': 'Frisante · Comary, Brasil · "Experiência e estilo"',
      'representa.title': 'Quer que sua marca seja a próxima?',
      'representa.text': 'Buscamos marcas de alimentos e bebidas com qualidade comprovada e potencial de crescimento. Oferecemos conhecimento de mercado, rede comercial e capacidade de execução.',

      // ---------- Quem somos ----------
      'about.label': 'Quem somos',
      'about.h1': 'Somos a empresa que transforma marcas com potencial em marcas que crescem',
      'about.image': '[FOTO / VÍDEO INSTITUCIONAL]',
      'about.history.title': 'Nossa história',
      'about.history.p1': '<strong>Comercial Amerika SpA</strong> é uma empresa chilena que desenvolve, posiciona e distribui marcas de alimentos e bebidas, levando-as da origem até os consumidores do Chile e da Região Andina.',
      'about.history.p2': 'Há mais de 30 anos lideramos equipes comerciais em multinacionais de bens de consumo, no Chile e no exterior. Hoje colocamos essa experiência a serviço de fabricantes que não buscam apenas um distribuidor: buscam um parceiro que desenvolva, posicione e faça sua marca crescer.',
      'about.dedicated.title': 'Como impulsionamos sua marca',
      'about.dedicated.sub': 'Cada etapa faz a diferença. Gerenciamos todo o percurso, da origem à gôndola, para que sua marca vá mais longe.',
      'about.mission.eyebrow': 'Propósito',
      'about.vision.eyebrow': 'Aspiração',

      'about.ded1.title': 'Importação',
      'about.ded1.text': 'Trabalhamos diretamente com fabricantes de tradição — como Comary (Brasil, 1952) e Vieira (Portugal, 1943) — e gerenciamos cada detalhe do comércio exterior e dos processos aduaneiros.',

      'about.ded2.title': 'Registros e conformidade',
      'about.ded2.text': 'Facilitamos o processo regulatório: registros junto ao SAG, à SEREMI de Saúde, à alfândega e às autoridades municipais, com rotulagem e selos adequados desde a origem.',

      'about.ded3.title': 'Posicionamento e estratégia comercial',
      'about.ded3.text': 'Construímos o posicionamento de sua marca e uma estratégia comercial personalizada: preços por canal, mix de produtos e planos promocionais que geram vendas.',

      'about.ded4.title': 'Distribuição',
      'about.ded4.text': 'Levamos seu produto a supermercados, lojas de conveniência, canal tradicional, atacadistas, HORECA e lojas especializadas, com logística própria a partir de Colina.',

      'about.ded5.title': 'Execução no ponto de venda',
      'about.ded5.text': 'Ativamos a marca onde a decisão de compra acontece: lançamentos, degustações, exposições e trade marketing para gerar giro e recompra.',

      'about.mission': 'Missão',
      'about.mission.text': "Oferecer soluções comerciais de alto valor, por meio de um serviço excepcional e uma gestão eficiente de vendas, conectando produtos de qualidade às necessidades de nossos clientes e consumidores, para garantir sua satisfação.",

      'about.vision': 'Visão',
      'about.vision.text': "Ser referência em excelência comercial nos mercados nacional e internacional, reconhecidos pela capacidade de desenvolver e posicionar marcas, pela inovação em vendas e pela fidelização de clientes e consumidores.",

      'about.why.title': 'Por que Amerika',
      'about.why.text': 'Nossa diferença não está no <em>que</em> vendemos, mas em <em>como</em> fazemos uma marca crescer. Combinamos inteligência de mercado, agilidade para identificar tendências e uma relação de consultoria — não apenas de vendas — com as marcas e os clientes com os quais trabalhamos.',
      'about.why1': 'Inteligência de mercado',
      'about.why2': 'Agilidade (time to market)',
      'about.why3': 'Consultoria, não apenas vendas',
      'about.why4': 'Relacionamentos de longo prazo',

      'about.r1.lbl': 'crescimento nas principais linhas em relação ao ano anterior',
      'about.r2.lbl': 'SKUs incorporados em grandes redes',
      'about.r3.lbl': 'novos SKUs desenvolvidos',

      // ---------- Parceiros ----------
      'about.ally.title': 'Parceiros',
      'about.ally.intro': 'Fabricantes de tradição que confiam em nós para desenvolver e fazer suas marcas crescerem no Chile.',
      'about.ally.comary': 'Brasil · Desde 1952',
      'about.ally.comary.name': 'Comary',
      'about.ally.vieira': 'Portugal · Desde 1943',
      'about.ally.vieira.name': 'Vieira',

      'about.ally.eyebrow': 'Nossa rede de colaboração',
      'about.ally.comary.description': 'Empresa brasileira de bebidas com mais de sete décadas de trajetória. Conta com um portfólio multicategoria e marcas reconhecidas, combinando experiência industrial, inovação e conhecimento de mercado para alcançar diferentes consumidores e ocasiões de consumo.',
      'about.ally.vieira.description': 'Empresa portuguesa com longa tradição na indústria alimentícia. Especializada na produção de biscoitos, amêndoas e caramelos, combina tradição, qualidade e inovação para desenvolver produtos que chegam a diferentes mercados internacionais.',
      'about.ally.visit': 'Conheça a empresa',
      'about.ally.closing': 'Acreditamos em relacionamentos que geram valor a longo prazo: conectamos experiência internacional a oportunidades reais de crescimento no mercado chileno.',

      // ---------- Nossa equipe ----------
      'about.team.title': 'Nossa equipe',
      'about.team.text': 'Uma equipe que já gerenciou marcas e canais em multinacionais de bens de consumo, agora a serviço do crescimento de sua marca.',
      'about.team.cta': 'Conheça a equipe',
      'about.team.modal.title': 'Equipe executiva',

      'role.commercial': 'Gerente Comercial',
      'role.ceo': 'Diretor-Geral',
      'role.community': 'Community Manager',
      'role.supply': 'Responsável pelo Abastecimento',

      'eq.eyebrow': 'COMERCIAL AMERIKA',
      'eq.h1': 'As pessoas que impulsionam suas marcas',
      'eq.intro': 'Uma equipe comprometida com o desenvolvimento, posicionamento e crescimento de marcas no mercado chileno.',
      'eq.team.label': 'NOSSA EQUIPE',
      'eq.team.title': 'Equipe executiva',
      'eq.team.text': 'Experiência, visão comercial e compromisso a serviço de cada marca.',
      'eq.back': 'Voltar para Quem somos',
      // ---------- Biografias da equipe ----------
      'eq.ignacio.experience': 'Mais de 30 anos de experiência',
      'eq.ignacio.bio': 'Trajetória comercial na Nestlé e na Arcor.',
      'eq.linkedin': 'Ver perfil no LinkedIn',
      // ---------- Route to market ----------
      'route.h1': 'Sua marca, da origem à gôndola',
      'route.intro': 'Impulsionamos sua marca em cada etapa do caminho até o mercado: importação, conformidade regulatória, estratégia por canal, distribuição e ativação no ponto de venda. Um único parceiro, focado no crescimento de sua marca.',

      'route.channels.title': 'Canais que atendemos',

      'route.ch1.title': 'Supermercados',
      'route.ch1.text': 'Atendemos supermercados nacionais e regionais do país, garantindo exposição, disponibilidade e uma execução impecável em cada loja.',

      'route.ch2.title': 'Lojas de conveniência',
      'route.ch2.text': 'Pontos de compra rápida com alto giro diário. O canal ideal para bebidas RTD, snacks e produtos de consumo imediato.',

      'route.ch3.title': 'Canal tradicional e atacadistas',
      'route.ch3.text': 'Mercearias de bairro, lojas de bebidas e atacadistas. Cobertura capilar para que sua marca esteja presente em cada município.',

      'route.ch4.title': 'HORECA',
      'route.ch4.text': 'Hotéis, restaurantes, bares e cafeterias. Ocasiões de consumo que constroem valor de marca e fidelidade.',

      'route.ch5.title': 'Lojas especializadas',
      'route.ch5.text': 'Estabelecimentos gourmet, lojas de nicho e de produtos saudáveis. Um espaço direto para conectar-se com consumidores premium e exigentes.',

      'route.ch6.title': 'E-commerce',
      'route.ch6.text': 'Plataformas digitais, marketplaces e aplicativos de entrega rápida para chegar diretamente ao consumidor final.',

      // ---------- Cobertura e logística ----------
      'route.coverage.title': 'Cobertura regional e logística',
      'route.coverage.p1': 'Operamos a partir de nosso centro de armazenamento e distribuição em <strong>Colina, Região Metropolitana</strong>. De lá, coordenamos a importação e a distribuição no <strong>Chile, com expansão planejada para o Peru e a Argentina</strong>.',
      'route.coverage.p2': '[A completar: redes e canais atualmente atendidos por país e próximas etapas.]',
      'route.coverage.image': '[MAPA DO CHILE, PERU E ARGENTINA: cobertura atual e projetada]',

      'route.map.title': 'Chile · expansão planejada para Peru e Argentina',
      'route.map.sub': 'Centro Operacional Principal: Colina, Região Metropolitana',

      // ---------- Serviços ----------
      'route.services.title': 'Serviços que agregam valor',
      'route.srv1.title': 'Marketing e trade marketing',
      'route.srv1.text': 'Lançamentos, degustações, ativações e presença em feiras para tornar sua marca conhecida.',

      // ---------- Tendências ----------
      'route.trend2.title': 'Saúde e bem-estar',
      'route.trend2.text': 'Os consumidores buscam produtos saudáveis, com rótulos claros e decisões de compra informadas.',

      'route.trend3.title': 'Custo-benefício',
      'route.trend3.text': 'A relação entre preço e qualidade continua sendo decisiva, tanto no canal moderno quanto no tradicional.',

      'route.cta.title': 'Sua marca está pronta para crescer no Chile?',
      'route.srv2.title': 'Consultoria regulatória',
      'route.srv2.text': 'Resolvemos a rotulagem e os registros exigidos no Chile desde o país de origem, sem atrasar sua entrada no mercado.',

      'route.srv3.title': 'Relatórios de vendas e giro',
      'route.srv3.text': 'Relatórios periódicos de vendas e giro para tomar decisões com base em dados, não em intuição.',

      // ---------- Etapas comerciais ----------
      'route.steps.title': 'Como trabalhamos com sua marca',

      'route.step1.title': 'Avaliação da marca e do mercado',
      'route.step1.text': 'Analisamos o potencial de seu produto, a concorrência local e as oportunidades reais em cada canal antes de dar o primeiro passo.',

      'route.step2.title': 'Registros e conformidade regulatória',
      'route.step2.text': 'Gerenciamos registros, autorizações e requisitos regulatórios para comercializar seu produto no Chile, incluindo rotulagem e selos locais adaptados desde a origem.',

      'route.step3.title': 'Estratégia comercial e preços por canal',
      'route.step3.text': 'Definimos a estrutura de preços, o mix ideal de produtos e um plano promocional personalizado para cada cliente.',

      'route.step4.title': 'Entrada nas redes varejistas e distribuição eficiente',
      'route.step4.text': 'Negociamos a entrada no varejo e garantimos a distribuição contínua a partir de nosso centro logístico em Colina.',

      'route.step5.title': 'Execução no ponto de venda e marketing',
      'route.step5.text': 'Ativações, lançamentos, degustações e trade marketing para impulsionar o giro e a recompra.',

      'route.model.title': 'Modelo de acordo transparente:',
      'route.model.text': ' As condições comerciais (margens, prazos e compromissos de serviço) são discutidas em reunião com cada marca.',

      'route.trends.title': 'O que observamos no mercado',
      'route.trends.subtitle': 'Analisamos o mercado e adaptamos a estratégia de sua marca ao que o consumidor realmente procura.',

      'route.trend1.title': 'Conveniência',
      'route.trend1.text': 'Mais alimentos preparados, compras online e entregas em domicílio: a conveniência é a prioridade.',

      // ---------- Fale conosco ----------
      'contact.h1': 'Vamos conversar',
      'contact.subtitle': 'Escolha a opção que melhor descreve seu perfil no formulário e entraremos em contato em menos de 24 horas úteis.',

      'contact.email.lbl': 'E-mail comercial',
      'contact.email.val': 'contacto@comercialamerika.cl',

      'contact.phone.lbl': 'Telefone / WhatsApp',
      'contact.phone.val': '+56 9 5610 0329',

      'contact.hours': 'Horário de atendimento: segunda a sexta-feira, das 09h às 18h',

      'contact.office.lbl': 'Centro de distribuição e escritório',
      'contact.office.val': 'Colina, Região Metropolitana · Chile',
      'contact.office.note': 'Somente distribuição e expedição (sem atendimento ao público)',
      'contact.map': '[MAPA: centro de distribuição em Colina, Região Metropolitana]',

      // ---------- Perfil do cliente ----------
      'contact.form.perfil': 'Sou…',
      'contact.perfil1': 'Marca ou fabricante',
      'contact.perfil2': 'Cliente: supermercado, mercearia, HORECA',
      'contact.perfil3': 'Prestador de serviços',
      'contact.perfil4': 'Candidato (trabalhe conosco)',

      // ---------- Países ----------
      'contact.pais1': 'Chile',
      'contact.pais2': 'Peru',
      'contact.pais3': 'Argentina',
      'contact.pais4': 'Outro',

      // ---------- Campos do formulário ----------
      'contact.form.name': 'Nome',
      'contact.ph.name': 'Seu nome',

      'contact.form.company': 'Empresa',
      'contact.ph.company': 'Nome de sua empresa',

      'contact.form.cargo': 'Cargo',
      'contact.ph.cargo': 'Ex.: Gerente de compras',

      'contact.form.country': 'País',

      'contact.form.email': 'E-mail',
      'contact.ph.email': 'email@empresa.com',

      'contact.form.phone': 'Telefone',
      'contact.ph.phone': '+56 9 ...',

      'contact.form.message': 'Mensagem',
      'contact.ph.message': 'Conte-nos o que você procura: distribuir uma marca (fabricantes) ou comprar nossos produtos (clientes)',

      // ---------- Privacidade e envio ----------
      'contact.form.privacy': "Autorizo o tratamento dos meus dados para responder à minha consulta, conforme a <a href=\"privacidad.html\" data-consent-open>política de privacidade</a> (Lei chilena 19.628 vigente).",

      'contact.form.submit': 'Enviar mensagem',

      'contact.alert.success': 'Mensagem enviada! Entraremos em contato em menos de 24 horas úteis.',
      'contact.alert.error': 'Ocorreu um problema ao enviar a mensagem. Verifique seus dados e tente novamente.',

      // ---------- Verificação de idade ----------
      'age.title': 'Conteúdo destinado a maiores de 18 anos',

      'age.text': 'Esta página apresenta bebidas alcoólicas. Sua venda é proibida para menores de 18 anos (Lei chilena 21.363).',

      'age.yes': 'Sim, tenho 18 anos ou mais',
      'age.no': 'Não, sair',

      'age.badge': '⚠ Bebida alcoólica · Exclusivo para maiores de 18 anos',

      'age.restricted.title': 'Desculpe, você não pode acessar',
      'age.restricted.badge': '⛔ Acesso restrito',

      'age.restricted.text': 'De acordo com a Lei chilena 21.363, você deve ter 18 anos ou mais para visualizar conteúdos relacionados a bebidas alcoólicas.',

      'age.retry': 'Verificar idade novamente',
      // ---------- Cookies ----------
      'footer.cookies': 'Política de cookies',

      'cookies.text': "Utilizamos o Google Analytics por meio do Google Tag Manager para medir o uso do site, somente com seu consentimento. Você pode aceitar ou recusar a medição. Consulte nossa <a href=\"cookies.html\">política de cookies</a>.",
      'cookies.manage': "Gerenciar preferências de cookies",

      'cookies.accept': 'Aceitar',
      'cookies.reject': 'Recusar',

      // ---------- DrinkBall ----------
      'db.tagline': 'Gelou, abriu, curtiu: uma nova categoria de consumo',
      'db.cta': 'Quero vender no meu negócio',
      'db.hero.photo': '[HERO "GELOU, ABRIU, CURTIU": lata saindo de um balde com gelo, fundo de praia desfocado]',
      'db.history': "DrinkBall é a linha de coquetéis prontos para beber (RTD) da <strong>Comary</strong>, fabricante brasileira de bebidas. A Comercial Amerika importa e distribui a marca no Chile.",

      'db.portfolio.title': '10 sabores prontos para curtir',
      'db.portfolio.note': 'Sabores conhecidos da linha DrinkBall (formatos a confirmar com a Comary).',

      // ---------- Sabores ----------
      'db.f1.name': 'Piña Bolada',
      'db.f1.desc': 'Abacaxi e coco · Tropical',

      'db.f2.name': 'Mate Limao Spritz',
      'db.f2.desc': 'Folhas de mate e limão · Clássicos',

      'db.f3.name': 'Torta de Limao',
      'db.f3.desc': "Creme chantilly e limão · Cremosos",

      'db.f4.name': 'Caipiríssima',
      'db.f4.desc': 'Limão e hortelã · O clássico brasileiro pronto para servir.',

      'db.f5.name': 'Summer Blue',
      'db.f5.desc': 'Maracujá e hortelã · Frescor herbal com clima de praia.',

      'db.f6.name': 'Tropical Sunset',
      'db.f6.desc': 'Gengibre e limão · Inspirado no icônico Moscow Mule.',

      'db.f7.name': 'Banana Split',
      'db.f7.desc': 'Banana e creme · Textura aveludada e indulgente.',

      'db.f8.name': 'Milkshake Chocolate',
      'db.f8.desc': 'Chocolate cremoso · Cacau intenso com notas lácteas.',

      'db.f9.name': 'Milkshake Morango',
      'db.f9.desc': 'Morango cremoso · Doçura equilibrada e corpo suave.',

      'db.f10.name': 'Doce de Leite',
      'db.f10.desc': "Doce de Leite · Doce de leite cremoso",

      // ---------- Imagens ----------
      'db.f.ph1': '[PACKSHOT: lata Caipiríssima]',
      'db.f.ph2': '[PACKSHOT: lata Mate Limao Spritz]',
      'db.f.ph3': '[PACKSHOT: lata Piña Bolada]',
      'db.f.ph4': '[PACKSHOT: lata Banana Split]',
      'db.f.ph5': '[PACKSHOT: lata Doce de Leite]',

      // ---------- Categorias e filtros ----------
      'db.port.label': 'Portfólio Oficial Comary',

      'db.cat.classic': 'Clássico',
      'db.cat.tropical': 'Tropical',
      'db.cat.creamy': 'Cremoso',

      'db.filter.all': 'Todos (10)',
      'db.filter.tropical': 'Clássicos e Tropicais (6)',
      'db.filter.creamy': 'Cremosos e Milkshakes (4)',

      // ---------- Ocasiões de consumo ----------
      'db.occasion.title': 'Ocasiões de consumo',
      'db.occasion.note': 'Festas, praia, festivais e encontros. Onde e quando quiser, basta abrir e relaxar.',

      'db.occ.label': 'Experiência e Ponto de Venda',

      'db.occ1.title': 'Terraço e Verão Chileno',
      'db.occ1.text': 'Pôr do sol, cooler com gelo e garrafas de 300 ml prontas para abrir e compartilhar, sem necessidade de preparo.',
      'db.occ1.ph': '[FOTO: consumo em terraço à beira-mar]',

      'db.occ2.title': 'Servido no Copo / Coquetelaria Autêntica',
      'db.occ2.text': 'Receitas equilibradas com teor alcoólico de 10% a 14%, ideais para servir com gelo e decoração.',
      'db.occ2.ph': '[FOTO: servido em copo com gelo e decoração]',

      'db.occ3.title': 'Canal HORECA e Varejo',
      'db.occ3.text': 'Alto impacto visual nas gôndolas de supermercados, lojas de conveniência, lojas de bebidas e no canal tradicional.',
      'db.occ3.ph': '[FOTO: lata na gôndola ou cooler de conveniência]',

      // ---------- Inovação e experiência ----------
      'db.ed.badge': 'P&D · Inovação e Experiência',
      'db.ed.title': 'Gelou, abriu, curtiu: uma nova categoria de consumo',

      'db.ed.text': 'Com um formato redondo patenteado e alto impacto visual, DrinkBall destaca-se pela praticidade, conveniência e variedade de sabores. Seu catálogo inclui opções clássicas, tropicais e cremosas, com bebidas mais refrescantes, sabores mais doces e combinações pensadas para diferentes paladares. Uma proposta simples e descomplicada para quem busca bebidas prontas para beber, saborosas e acessíveis.',

      'db.ed.s1': 'Formato individual',
      'db.ed.s2': 'Teor alcoólico (ABV)',
      'db.ed.s3': 'Tropicais e Cremosos',
      'db.ed.flavors': '10 Sabores',

      // ---------- Informações comerciais ----------
      'db.label': 'Coquetéis Prontos para Beber (RTD) · Comary',
      'db.signature': 'Importa e distribui: Comercial Amerika SpA · RUT 78.474.378-0 · Colina, Região Metropolitana, Chile.',
      'db.caption': 'DRINKBALL · READY TO DRINK',

      'db.abv': "Teor alcoólico: 10%–14% vol.",
      'db.format': 'Formato oficial: 300 ml · Exclusividade no Chile: Comercial Amerika',

      'db.explore': 'Conheça os 10 sabores',
      'db.cta2.title': 'Quer vender DrinkBall em seu negócio?',
      'db.toast': 'Redirecionando para o formulário de contato da Comercial Amerika...',

      // ---------- Pink Moon ----------
      'pm.label': "Bebidas frisantes · Comary",

      'pm.tagline': '"Leve, refrescante e feito para celebrar." Uma proposta pensada para transformar encontros cotidianos em momentos especiais, com uma personalidade fresca e cheia de estilo.',

      'pm.abv': "Teor alcoólico: 6% vol.",
      'pm.exclusive': "Importador no Chile: Comercial Amerika",

      'pm.signature': 'Importa e distribui: Comercial Amerika SpA · RUT 78.474.378-0 · Colina, Região Metropolitana, Chile.',
      'pm.caption': 'PINK MOON · MOMENTOS PARA CELEBRAR',

      // ---------- Apresentação ----------
      'pm.promo.badge': 'Comary Brasil • Desde 1952',
      'pm.promo.title': 'Mais cor, brilho e atitude em cada brinde',

      'pm.promo.text': 'Com um perfil versátil e agradável, Pink Moon combina leveza, frescor e personalidade em uma proposta criada para compartilhar bons momentos. Uma marca que traduz o estilo de vida jovem, social e espontâneo de quem celebra a vida com mais cor, brilho e atitude. Com teor alcoólico suave, sabor equilibrado e um perfil descomplicado, Pink Moon oferece uma experiência agradável, versátil e refrescante. Seus sabores combinam leveza e personalidade, tornando o produto ideal para quem busca uma bebida prática, saborosa e perfeita para compartilhar bons momentos.',

      'pm.history': 'Com um perfil versátil e agradável, <strong>Pink Moon</strong> combina leveza, frescor e personalidade em uma proposta criada para compartilhar bons momentos. Uma marca que traduz o estilo de vida jovem, social e espontâneo de quem celebra a vida com mais cor, brilho e atitude. Produzida pela <strong>Comary</strong> (Brasil, desde 1952) e desenvolvida com exclusividade no Chile pela <strong>Comercial Amerika</strong>.',

      // ---------- Portfólio ----------
      'pm.portfolio.title': 'Portfólio Oficial Pink Moon',
      'pm.portfolio.note': 'Variedade de perfis refrescantes adaptados a cada ocasião e canal de distribuição.',

      // ---------- Rosé ----------
      'pm.p1.formats': '750ml • Lata 310ml • 275ml',
      'pm.p1.name': 'Rosé',
      'pm.p1.desc': 'O clássico da marca. Coloração rosada delicada, borbulhas suaves e notas de frutas vermelhas e flores. Disponível em garrafa de 750ml, lata de 310ml e 275ml.',

      // ---------- Pêssego ----------
      'pm.p2.formats': '750ml • Lata 310ml',
      'pm.p2.name': 'Pêssego',
      'pm.p2.desc': 'Toque fresco de pêssego com a vivacidade de um frisante suave. Ideal para servir bem gelado em tardes no terraço. Disponível em 750ml e lata de 310ml.',

      // ---------- Blanc ----------
      'pm.p3.formats': '750ml • 275ml',
      'pm.p3.name': 'Branco (Blanc)',
      'pm.p3.desc': 'Perfil limpo, equilibrado e muito refrescante. Notas cítricas e tropicais sutis. Disponível em 750ml e 275ml.',

      // ---------- Zero Álcool e Red Draft ----------
      'pm.p4.formats': '0,0% Álcool • Red Draft',
      'pm.p4.name': 'Zero Álcool & Red Draft',
      'pm.p4.desc': 'Opções sem álcool e coquetelaria leve para incluir todos os seus convidados na celebração, sem perder o estilo Pink Moon.',

      // ---------- Ocasiões de consumo ----------
      'pm.occasion.title': 'Do cotidiano às grandes celebrações',
      'pm.occasion.note': 'Cobertura completa de categorias e momentos de consumo com uma experiência descomplicada.',

      'pm.occ1.title': 'Festas e Encontros',
      'pm.occ1.text': 'O formato ideal em lata ou garrafa para compartilhar com amigos, com um sabor equilibrado que agrada a todos os paladares.',

      'pm.occ2.title': 'Terraço / After Office',
      'pm.occ2.text': 'A luz acolhedora do pôr do sol, boa música e o frescor de um frisante servido sempre bem gelado.',

      'pm.occ3.title': 'Canal HORECA e Varejo',
      'pm.occ3.text': "Proposta comercial voltada a supermercados, lojas de conveniência, lojas de bebidas e ao canal tradicional chileno.",

      'pm.cta2.title': 'Quer comercializar Pink Moon em seu negócio?',

      // ---------- Manifesto ----------
      'manifesto.text': 'Somos uma empresa especializada em impulsionar marcas. Combinamos mais de 30 anos de experiência comercial com a agilidade de uma operação moderna para posicionar seus produtos no mercado, ampliar sua distribuição e gerar crescimento sustentável.',

      'close.title': 'Tem uma marca com potencial? Vamos fazê-la crescer juntos.',
      'close.text': 'Conte-nos sobre seu produto e mostraremos como levá-lo às gôndolas do Chile.',

      // ---------- Missão e visão ----------
      'about.mission.short': "Conectamos produtos de qualidade às pessoas, com serviço excepcional e vendas eficientes.",

      'about.vision.short': "Ser referência em excelência comercial dentro e fora do Chile.",

      // ---------- Nossos valores ----------
      'about.values.title': 'Nossos valores',

      'about.v1.title': 'Excelência',
      'about.v1.text': 'Fazemos as coisas bem, com método, indicadores e altos padrões de qualidade.',

      'about.v2.title': 'Proximidade',
      'about.v2.text': 'Conhecemos as pessoas por trás de cada marca e cuidamos dela como se fosse nossa.',

      'about.v3.title': 'Agilidade',
      'about.v3.text': 'Tomamos decisões rapidamente e executamos sem burocracia.',

      'about.v4.title': 'Transparência',
      'about.v4.text': 'Acordos claros, informações abertas e relatórios de fácil compreensão.',

      'about.v5.title': 'Resultados',
      'about.v5.text': 'Medimos nosso sucesso pelo crescimento real das marcas que impulsionamos.',

      // ---------- Política de privacidade ----------
      'page.privacy.title': 'Política de Privacidade | Comercial Amerika SpA',

      'page.privacy.desc': "Como a Comercial Amerika trata e conserva dados pessoais e atende direitos previstos na Lei chilena 19.628 vigente.",

      'privacy.label': 'Legal',
      'privacy.h1': 'Política de privacidade',

      'privacy.s1.title': 'Responsável pelo tratamento',
      'privacy.s1.text': '<strong>Comercial Amerika SpA</strong>, com sede e centro de distribuição em Colina, Região Metropolitana, Chile, é responsável pelo tratamento dos dados pessoais do usuário. E-mail de contato: contacto@comercialamerika.cl.',

      'privacy.s2.title': 'Dados tratados',
      'privacy.s2.text': 'Os dados que você fornece voluntariamente no formulário de contato: nome, empresa, cargo, e-mail, telefone, país, tipo de perfil e conteúdo de sua mensagem. Não solicitamos dados sensíveis (saúde, origem étnica, crenças etc.). Não coletamos conscientemente dados de pessoas menores de 18 anos.',

      'privacy.s3.title': 'Finalidade e base legal',
      'privacy.s3.text': "Tratamos os dados para responder consultas, gerenciar solicitações comerciais e organizar reuniões ou propostas, com autorização dada no formulário conforme a Lei chilena 19.628 vigente. Comunicações comerciais são opcionais e exigem uma seleção independente.",

      'privacy.s4.title': 'Prazo de conservação',
      'privacy.s4.text': "As mensagens chegam ao e-mail corporativo e o servidor tenta registrar o consentimento. Atualmente não há exclusão automática programada dos registros; a remoção exige ação administrativa. A Comercial Amerika deve definir e aplicar prazos internos adequados a cada finalidade e às exigências legais. Você pode solicitar exclusão quando cabível.",

      'privacy.s5.title': 'Terceiros e transferência internacional',
      'privacy.s5.text': "Os dados são recebidos pela Comercial Amerika SpA e podem ser processados pelos fornecedores de hospedagem e correio eletrônico necessários. Se uma consulta exigir o compartilhamento com fabricantes ou terceiros, informaremos a finalidade e solicitaremos autorização quando aplicável. Não vendemos dados pessoais.",

      'privacy.s6.title': "Direitos conforme a Lei 19.628 vigente",
      'privacy.s6.text': "Você pode solicitar <strong>informações e acesso</strong> aos seus dados, sua origem, destinatários e finalidade; <strong>retificação</strong> de dados incorretos; <strong>exclusão</strong> quando cabível; e <strong>bloqueio</strong> nas hipóteses previstas em lei. Você pode <strong>se opor ao uso de seus dados para publicidade</strong> e interromper comunicações comerciais. Escreva para <strong>contacto@comercialamerika.cl</strong> com o assunto 'Proteção de dados pessoais'. Os pedidos seguem os artigos 12 a 16 da Lei 19.628. A portabilidade introduzida pela Lei 21.719 ainda não está vigente.",

      'privacy.s7.title': 'Segurança e registro de consentimento',
      'privacy.s7.text': "O formulário envia mensagens ao e-mail corporativo e tenta salvar fora da pasta pública um registro de data, hora, versão de consentimento, nome, e-mail e preferência comercial. Se o registro do consentimento falhar, o envio é interrompido e o formulário mostra um erro. Os processos de acesso, backup e exclusão devem ser verificados com o provedor de hospedagem.",

      'privacy.s8.title': 'Medição e cookies',
      'privacy.s8.text': "Utilizamos o Google Analytics 4 por meio do Google Tag Manager para fins estatísticos, mediante consentimento do usuário. Você pode retirar seu consentimento a qualquer momento em nossa <a href=\"cookies.html\">política de cookies</a>.",

      'privacy.s9.title': 'Alterações na política',
      'privacy.s9.text': "Esta política descreve o tratamento conforme a <strong>Lei 19.628 atualmente vigente</strong>. A Lei 21.719, modificada pela Lei 21.855, está prevista para entrar em vigor em <strong>15 de outubro de 2027</strong>. Revisaremos a política quando mudarem as operações ou a legislação aplicável.",

      'privacy.version': "Versão 1.1 · 3 de dezembro de 2026 · Comercial Amerika SpA",

      // ---------- Política de cookies ----------
      'page.cookies.title': 'Política de Cookies | Comercial Amerika SpA',

      'page.cookies.desc': 'Como a Comercial Amerika SpA utiliza cookies em seu site: cookies técnicos e de medição, gerenciamento pelo navegador e pelo aviso de cookies.',

      'cookiep.label': 'Legal',
      'cookiep.h1': 'Política de cookies',

      'cookiep.s1.title': '1. O que são cookies',
      'cookiep.s1.text': 'Cookies são pequenos arquivos de texto que os sites armazenam no dispositivo do usuário quando são visitados. São utilizados para lembrar preferências, melhorar a experiência de navegação e obter informações estatísticas sobre o uso do site.',

      'cookiep.s2.title': '2. Tipos de cookies que utilizamos',
      'cookiep.s2.text': "<strong>Armazenamento técnico:</strong> permite lembrar o idioma, a confirmação de maioridade e as preferências de cookies. <strong>Cookies de medição:</strong> o Google Analytics 4, gerenciado pelo Google Tag Manager, permite analisar estatisticamente o uso do site. A medição exige consentimento prévio. Não utilizamos essas ferramentas para personalização publicitária.<br><br><strong>Cookie temporário de conversão:</strong> o cookie amerika_lead_confirmed permite contabilizar uma consulta comercial quando o sistema de e-mail aceita seu envio e você autorizou a medição. Tem duração máxima de 120 segundos e é eliminado ao processar a confirmação. Não contém dados pessoais inseridos no formulário.",

      'cookiep.s3.title': '3. Gerenciamento de cookies',
      'cookiep.s3.text': "Você pode aceitar ou recusar os cookies de medição antes de sua ativação. Para alterar sua decisão ou retirar seu consentimento, utilize o botão abaixo. Recusar a medição não impede a navegação no site. Consulte nossa <a href=\"privacidad.html\">política de privacidade</a>.",

      'cookiep.s4.title': '4. Atualização da política',
      'cookiep.s4.text': 'A Comercial Amerika SpA reserva-se o direito de modificar esta política de cookies para adaptá-la a novidades legislativas ou alterações em nossas práticas. Recomendamos revisar esta política periodicamente.',
      // ---------- Consentimento e proteção de dados ----------
      'consent.link': 'Informações básicas sobre proteção de dados',
      'consent.title': 'Informações básicas sobre proteção de dados',

      'consent.intro': 'Saiba como tratamos e protegemos suas informações pessoais.',
      'consent.footer': 'Suas informações pessoais merecem um tratamento responsável.',

      'consent.r1.lbl': 'Responsável pelo Tratamento:',
      'consent.r1.val': 'Comercial Amerika SpA, RUT 78.474.378-0, com sede em Colina, Região Metropolitana, Chile.',

      'consent.r2.lbl': 'Finalidade Principal:',
      'consent.r2.val': 'Gerenciar sua solicitação de contato, processar sua solicitação de compra ou distribuição e/ou responder às consultas enviadas por meio deste formulário.',

      'consent.r3.lbl': 'Bases Legais:',
      'consent.r3.val': "Autorização para tratar esta consulta conforme a Lei 19.628. Comunicações comerciais requerem aceitação separada e opcional.",

      'consent.r4.lbl': 'Prazo de Conservação:',
      'consent.r4.val': "As mensagens chegam ao e-mail corporativo e os registros de consentimento são armazenados no servidor. Não há exclusão automática programada; prazos e rotinas de exclusão precisam ser definidos e aplicados.",

      'consent.r5.lbl': 'Destinatários:',
      'consent.r5.val': "Equipe autorizada da Comercial Amerika e fornecedores de hospedagem e e-mail; outras comunicações serão informadas quando aplicável.",

      'consent.r6.lbl': "Direitos conforme a Lei 19.628:",
      'consent.r6.val': "Você pode solicitar informações ou acesso, retificação, exclusão e bloqueio e se opor ao uso para publicidade. Escreva para contacto@comercialamerika.cl, assunto 'Proteção de dados pessoais'. Consulte a <a href=\"privacidad.html\">política de privacidade</a>.",

      'consent.accept': 'Aceitar e continuar',

      'contact.form.comms': 'Autorizo o envio de comunicações comerciais, ofertas e novidades da Comercial Amerika SpA por meios eletrônicos (E-mail/WhatsApp). Opcional.',

      // ---------- Quem somos: etapas interativas ----------
      'ns.l1': '1. Importação',
      'ns.l2': '2. Conformidade',
      'ns.l3': '3. Estratégia',
      'ns.l4': '4. Distribuição',
      'ns.l5': '5. Ponto de Venda',

      'ns.b1': 'ETAPA 01 DE 05',
      'ns.b2': 'ETAPA 02 DE 05',
      'ns.b3': 'ETAPA 03 DE 05',
      'ns.b4': 'ETAPA 04 DE 05',
      'ns.b5': 'ETAPA 05 DE 05',

      'ns.t1': 'Importação',
      'ns.t2': 'Registros e conformidade',
      'ns.t3': 'Estratégia comercial',
      'ns.t4': 'Distribuição',
      'ns.t5': 'Execução no ponto de venda',

      'ns.d1': 'Trabalhamos diretamente com fabricantes de tradição — como Comary (Brasil, 1952) e Vieira (Portugal, 1943) — e gerenciamos cada detalhe do comércio exterior e dos processos aduaneiros.',

      'ns.d2': 'Facilitamos o processo regulatório: registros junto ao SAG, à SEREMI de Saúde, à alfândega e às autoridades municipais, com rotulagem e selos adequados desde a origem.',

      'ns.d3': 'Construímos o posicionamento de sua marca e uma estratégia comercial personalizada: preços por canal, mix de produtos e planos promocionais que geram vendas.',

      'ns.d4': 'Levamos seu produto a supermercados, lojas de conveniência, canal tradicional, atacadistas, HORECA e lojas especializadas, com logística própria a partir de Colina.',

      'ns.d5': 'Ativamos a marca onde a decisão de compra acontece: lançamentos, degustações, exposições e trade marketing para gerar giro e recompra.',

      // ---------- Destaques das etapas ----------
      'ns.tt1': 'Comércio Exterior',
      'ns.tt2': 'Regulamentação Local',
      'ns.tt3': 'Posicionamento',
      'ns.tt4': 'Logística Central',
      'ns.tt5': 'Trade Marketing',

      'ns.td1': 'Relacionamento direto com fornecedores no Brasil e em Portugal.',
      'ns.td2': 'Conformidade regulatória e rotulagem desde a origem.',
      'ns.td3': 'Marca, preço e estratégia por canal.',
      'ns.td4': 'Expedição direta a partir do centro de distribuição em Colina.',
      'ns.td5': 'Giro ativo e recompra na gôndola.',

      // ---------- Botões de navegação ----------
      'ns.prev': 'Anterior',
      'ns.next': 'Próxima etapa →',
      'ns.first': 'Voltar ao início',

      // ---------- Galeria de marcas ----------
      'bg.badge': 'Portfólio exclusivo no Chile',

      'bg.view.label': 'Alterar visualização da galeria',
      'bg.view.accordion': 'Acordeão',
      'bg.view.grid': 'Mosaico',

      'bg.filters.label': 'Filtrar por categoria',

      'bg.open': 'Ver ficha completa',
      'bg.open.sr': 'Ver ficha de',
      'bg.details': 'Ver detalhes',
      'bg.close': 'Fechar',

      // ---------- Informações da marca ----------
      'bg.modal.about': 'Sobre a marca',
      'bg.modal.origin': 'Origem',
      'bg.modal.maker': 'Fabricante',
      'bg.modal.dist': 'Distribuição',
      'bg.modal.dist.val': 'Exclusiva no Chile',
      'bg.modal.flavors': 'Sabores',

      'bg.modal.page': 'Ver página da marca',
      'bg.modal.cta': 'Tem interesse em comercializar esta marca?',
      'bg.modal.btn': 'Consultar sobre esta marca',

      'bg.about.drinkball': 'Coquetéis prontos para curtir, diretamente do Brasil. Da Comary, fabricante com mais de 70 anos de história (1952).',

      'bg.about.pinkmoon': 'Frisante da Comary, Brasil. Lema da marca: “Experiência e estilo”.',

      'bg.country.br': 'Brasil',
      'bg.country.es': 'Espanha',

      // ---------- Route to market: etiquetas ----------
      'route.lbl.multicanal': 'Estratégia Multicanal',
      'route.lbl.infra': 'Infraestrutura',
    "home.selection.title": "Identificamos marcas com potencial",
    'how.selection.text': "Selecionamos marcas por meio de uma metodologia de dez critérios que nos permite identificar, analisar e avaliar seu potencial de crescimento no Chile e na região.",
    'how.selection.link': "Conheça nossa metodologia",
    'route.selection.label': "Seleção estratégica",
    'route.selection.title': "Nossa metodologia de seleção de marcas",
    'route.selection.intro': "Avaliamos oportunidades de crescimento por meio de uma metodologia que considera dez etapas de análise e seleção.",
    'route.selection.item1.title': "Definição estratégica",
    'route.selection.item1.text': "Categorias, mercados e canais prioritários.",
    'route.selection.item2.title': "Busca de oportunidades",
    'route.selection.item2.text': "Identificação de marcas internacionais.",
    'route.selection.item3.title': "Viabilidade inicial",
    'route.selection.item3.text': "Requisitos comerciais, regulatórios e operacionais.",
    'route.selection.item4.title': "Sucesso no mercado de origem",
    'route.selection.item4.text': "Trajetória e desempenho no mercado de origem.",
    'route.selection.item5.title': "Potencial de mercado",
    'route.selection.item5.text': "Demanda, concorrência e consumidor local.",
    'route.selection.item6.title': "Viabilidade econômica",
    'route.selection.item6.text': "Rentabilidade e competitividade comercial.",
    'route.selection.item7.title': "Parceria com fabricantes",
    'route.selection.item7.text': "Capacidade e condições de colaboração.",
    'route.selection.item8.title': "Avaliação integral",
    'route.selection.item8.text': "Análise comparativa de oportunidades.",
    'route.selection.item9.title': "Validação comercial",
    'route.selection.item9.text': "Testes de mercado e aceitação comercial.",
    'route.selection.item10.title': "Seleção estratégica",
    'route.selection.item10.text': "Priorização e acompanhamento de oportunidades.",

      'route.lbl.proceso': 'Processo Integrado',
      'route.lbl.soporte': 'Suporte Contínuo',

      'route.map.badge': 'Chile, com perspectiva de expansão para o Peru e a Argentina',

      // ---------- Chamadas para ação ----------
      'cta.brand': 'Impulsione sua marca',
      'cta.buy': 'Quero comprar',
      'cta.meeting': 'Agende uma reunião',

      // ---------- Indicadores comerciais ----------
      'stats.n1': '+30',
      'stats.n1.lbl': 'anos de experiência no setor de bens de consumo',
      'stats.n2': '6',
      'stats.n2.lbl': 'canais de venda',
      'stats.n3': '2',
      'stats.n3.lbl': 'marcas internacionais confirmadas',
      'stats.n5': '+2',
      'stats.n5.lbl': 'marcas em processo de incorporação',
      'stats.n4': 'Chile',
      'stats.n4.lbl': 'com perspectiva de expansão para o Peru e a Argentina',

      // ---------- Desenvolvimento de marcas ----------
      'how.label': 'Como impulsionamos sua marca',

      'manifesto.title': 'Sua marca, nosso mercado, resultados sustentáveis',
      // ---------- Galeria de marcas por país ----------
      'gb.country.select': 'Selecionar país',
      'gb.country.br': 'Brasil',
      'gb.country.pt': 'Portugal',
      'gb.country.pe': 'Peru',
      'gb.country.ar': 'Argentina',

      'gb.manufacturer': 'FABRICANTE',
      'gb.manufacturer.partner': 'FABRICANTE / PARCEIRO',
      'gb.manufacturer.link': 'Conheça o fabricante →',

      'gb.comary.desc': 'Fabricante brasileiro com tradição no desenvolvimento de bebidas. A partir do Brasil, impulsionamos marcas com potencial para o mercado chileno.',

      'gb.vieira.desc': 'Fabricante português com tradição desde 1943, integrante de nossa rede de parceiros internacionais.',

      'gb.brands.title': 'Marcas que estamos impulsionando',

      'gb.drinkball.desc': 'Coquetéis prontos para beber · Comary, Brasil',
      'gb.pinkmoon.desc': 'Frisante · Comary, Brasil',

      'gb.details': 'Ver detalhes →',

      'gb.coming.label': 'EM BREVE',
      'gb.coming.desc': 'Estamos explorando novas oportunidades e marcas para continuar conectando mercados.',
      // ---------- Advertência sanitária ----------
      'legal.warning.aria': 'Advertência sanitária',
      'legal.importer': "Importa e distribui: Comercial Amerika SpA · RUT 78.474.378-0 · Colina, Região Metropolitana, Chile.",
      'legal.minor': "Venda proibida a menores de 18 anos.",
      'legal.warning.title': 'ADVERTÊNCIA',
      'legal.warning.text': 'O CONSUMO NOCIVO DE ÁLCOOL PREJUDICA SUA SAÚDE.',
    }
  };

  /* ------------------------------------------
     FRANJA "TRABAJAMOS CON" (index.html) — VERSIÓN ESTÁTICA
     Grid estilo ICB: los logos se pintan una sola vez,
     sin cinta ni animación. Para agregar o quitar una marca,
     edita solo este array (ruta de imagen + texto alternativo).
     ------------------------------------------ */
  const ALLIES_LOGOS = [
    {
      src: 'img/movimiento/comary.svg',
      alt: 'Comary',
      href: 'https://comary.com.br/'
    },
    {
      src: 'img/movimiento/5 (1).svg',
      alt: 'DrinkBall',
      href: 'drinkball.html'
    },
    {
      src: 'img/movimiento/6 (1).svg',
      alt: 'Pink Moon',
      href: 'pinkmoon.html'
    },
    {
      src: 'img/movimiento/vieira.svg',
      alt: 'Vieira',
      href: 'https://vieiradecastro.pt/'
    },
  ];

  function initAlliesBand() {
    const grid = document.getElementById('alliesTrack');
    if (!grid) return;
    grid.replaceChildren(...ALLIES_LOGOS.map(function (logo) {
      const a = document.createElement('a');
      a.href = logo.href;
      a.setAttribute('aria-label', logo.alt);
      const img = document.createElement('img');
      img.src = logo.src;
      img.alt = logo.alt;
      img.loading = 'eager';
      img.decoding = 'async';
      a.appendChild(img);
      return a;
    }));
    grid.dataset.ready = 'true';
  }

  /* ------------------------------------------
     SISTEMA MULTI-IDIOMA
     ------------------------------------------ */
  let currentLang = DEFAULT_LANG;
  const missingKeys = new Set();

  function normalizeLang(lang) {
    const code = String(lang || '').toLowerCase().split('-')[0];
    return SUPPORTED_LANGS.indexOf(code) !== -1 ? code : DEFAULT_LANG;
  }

  function readStoredLanguage() {
    try {
      return normalizeLang(window.localStorage.getItem(STORAGE_KEY));
    } catch (error) {
      return DEFAULT_LANG; // file:// puede bloquear localStorage
    }
  }

  function storeLanguage(lang) {
    try {
      if (window.localStorage.getItem(STORAGE_KEY) !== lang) window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) { /* sin almacenamiento: igual se aplica en esta página */ }
  }

  function getTranslation(lang, key) {
    const dict = translations[lang] || {};
    const fallback = translations[DEFAULT_LANG];

    if (Object.prototype.hasOwnProperty.call(dict, key) && dict[key]) {
      return dict[key];
    }
    if (Object.prototype.hasOwnProperty.call(fallback, key) && fallback[key]) {
      missingKeys.add(lang + ':' + key);
      return fallback[key];
    }
    missingKeys.add(lang + ':' + key + ' (sin texto de respaldo)');
    return null;
  }

  function applyTranslations(lang) {
    const safeLang = normalizeLang(lang);

    // Textos (admite HTML como <br> o <strong>)
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const value = getTranslation(safeLang, el.getAttribute('data-i18n'));
      if (value === null) return;
      if (el.tagName === 'TITLE') {
        if (el.textContent !== value) el.textContent = value;
      } else {
        if (el.innerHTML !== value) el.innerHTML = value;
      }
    });

    // Placeholders de inputs y textareas
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      const value = getTranslation(safeLang, el.getAttribute('data-i18n-placeholder'));
      if (value !== null && el.getAttribute('placeholder') !== value) el.setAttribute('placeholder', value);
    });

    // Meta etiquetas (description, og:description, etc.)
    document.querySelectorAll('[data-i18n-content]').forEach(function (el) {
      const value = getTranslation(safeLang, el.getAttribute('data-i18n-content'));
      if (value !== null && el.getAttribute('content') !== value) el.setAttribute('content', value);
    });

    // Atributos aria-label
    document.querySelectorAll('[data-i18n-aria-label]').forEach(function (el) {
      const value = getTranslation(safeLang, el.getAttribute('data-i18n-aria-label'));
      if (value !== null && el.getAttribute('aria-label') !== value) el.setAttribute('aria-label', value);
    });

    // Estado visual de los botones ES / EN / PT
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      const isActive = btn.dataset.lang === safeLang;
      if (btn.classList.contains('active') !== isActive) btn.classList.toggle('active', isActive);
      if (btn.getAttribute('aria-pressed') !== String(isActive)) btn.setAttribute('aria-pressed', String(isActive));
    });

    if (document.documentElement.getAttribute('lang') !== safeLang) document.documentElement.setAttribute('lang', safeLang);
    if (document.documentElement.getAttribute('data-lang') !== safeLang) document.documentElement.setAttribute('data-lang', safeLang);

    // Actualizar el idioma declarado en los metadatos
    const ogLocale = document.querySelector('meta[property="og:locale"]');

    if (ogLocale && ogLocale.getAttribute('content') !== (
        safeLang === 'pt' ? 'pt_BR' :
          safeLang === 'en' ? 'en_US' : 'es_CL'
      )) {
      ogLocale.setAttribute(
        'content',
        safeLang === 'pt' ? 'pt_BR' :
          safeLang === 'en' ? 'en_US' : 'es_CL'
      );
    }
  }

  function setLanguage(lang) {
    currentLang = normalizeLang(lang);
    applyTranslations(currentLang);
    storeLanguage(currentLang);
    document.dispatchEvent(new CustomEvent('amerika:languagechange', {
      detail: { lang: currentLang }
    }));
    return currentLang;
  }

  function reportMissingKeys() {
    if (!missingKeys.size) return;
    if (window.console && typeof window.console.warn === 'function') {
      window.console.warn(
        '[AMERIKA i18n] Claves sin traducción en el idioma activo: ' +
        Array.from(missingKeys).join(', ')
      );
    }
  }

  function initLanguageButtons() {
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const idiomaAnterior = currentLang;

        setLanguage(btn.dataset.lang);

        if (idiomaAnterior !== currentLang) {
          trackAmerikaEvent('language_change', {
            site_language: currentLang
          });
        }

        // Cerrar el desplegable después de seleccionar
        const dropdown = btn.closest('.lang-switch');

        if (dropdown && dropdown.tagName === 'DETAILS') {
          dropdown.open = false;
        }
      });
    });
  }

  /* ------------------------------------------
     MENÚ MÓVIL
     ------------------------------------------ */

  function initMobileMenu() {
    const toggle = document.querySelector('.mobile-toggle');
    const drawer = document.querySelector('.nav-drawer');
    const backdrop = document.querySelector('.menu-backdrop');

    if (!toggle || !drawer || !backdrop) return;

    function closeMenu(returnFocus) {
      drawer.classList.remove('open');
      document.body.classList.remove('menu-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = '☰';

      // En escritorio, la navegación debe estar habilitada.
      if (window.innerWidth > 1024) {
        drawer.removeAttribute('inert');
        drawer.setAttribute('aria-hidden', 'false');
      } else {
        // En móvil, permanece deshabilitada mientras está cerrada.
        drawer.setAttribute('inert', '');
        drawer.setAttribute('aria-hidden', 'true');
      }

      if (returnFocus) toggle.focus();
    }

    function openMenu() {
      drawer.classList.add('open');
      drawer.removeAttribute('inert');
      drawer.setAttribute('aria-hidden', 'false');
      document.body.classList.add('menu-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.textContent = '×';
    }

    // Estado inicial según el tamaño de pantalla.
    if (window.innerWidth > 1024) {
      drawer.removeAttribute('inert');
      drawer.setAttribute('aria-hidden', 'false');
    } else {
      closeMenu(false);
    }

    toggle.addEventListener('click', function () {
      if (drawer.classList.contains('open')) {
        closeMenu(false);
      } else {
        openMenu();
      }
    });

    backdrop.addEventListener('click', function () {
      closeMenu(true);
    });

    drawer.querySelectorAll('a, .lang-btn').forEach(function (item) {
      item.addEventListener('click', function () {
        // Solo cerrar el menú cuando estamos en móvil.
        if (window.innerWidth <= 1024) {
          closeMenu(false);
        }
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && drawer.classList.contains('open')) {
        closeMenu(true);
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1024) {
        closeMenu(false);
      } else if (!drawer.classList.contains('open')) {
        closeMenu(false);
      }
    });
  }


  /* ------------------------------------------
     MODAL DEL EQUIPO (Quiénes somos)
     ------------------------------------------ */
  function initTeamModal() {
    const btnOpen = document.getElementById('btnOpenTeam');
    const btnClose = document.getElementById('btnCloseTeam');
    const modal = document.getElementById('teamModal');
    if (!modal) return;

    let previousFocus = null;

    function openModal() {
      const consentContent = modal.querySelector('.consent-modal-content');
      const consentList = modal.querySelector('.consent-list');

      // Reiniciar únicamente el desplazamiento del desplegable
      if (consentContent) consentContent.scrollTop = 0;
      if (consentList) consentList.scrollTop = 0;

      modal.classList.add('show');
      document.body.style.overflow = 'hidden';

      // Asegurar que el contenido quede arriba después de abrirse
      requestAnimationFrame(() => {
        if (consentContent) consentContent.scrollTop = 0;
        if (consentList) consentList.scrollTop = 0;
      });
    }

    function closeModal() {
      modal.classList.remove('show');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus();
    }

    if (btnOpen) btnOpen.addEventListener('click', openModal);
    if (btnClose) {
      btnClose.addEventListener('click', closeModal);
      btnClose.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          closeModal();
        }
      });
    }

    modal.addEventListener('click', function (event) {
      if (event.target === modal) closeModal();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && modal.classList.contains('show')) closeModal();
    });
  }


  /* MODAL DE CONSENTIMIENTO DE DATOS */
  function initConsentModal() {
    const btnClose = document.getElementById('btnCloseConsent');
    const modal = document.getElementById('consentModal');
    if (!modal) return;

    const btnAccept = document.getElementById('btnConsentAccept');
    const formPrivacidad = document.getElementById('privacidad');

    function openModal() {
      // Reiniciar el desplazamiento del modal y su contenido
      modal.scrollTop = 0;

      const consentContent = modal.querySelector('.consent-modal-content');
      if (consentContent) {
        consentContent.scrollTop = 0;
      }

      modal.classList.add('show');
      document.body.style.overflow = 'hidden';

      // Asegurar que comience desde el principio una vez visible
      requestAnimationFrame(() => {
        modal.scrollTop = 0;

        if (consentContent) {
          consentContent.scrollTop = 0;
        }
      });
    }

    function closeModal() {
      modal.classList.remove('show');
      document.body.style.overflow = '';
    }

    // Aceptar consentimiento
    if (btnAccept) {
      btnAccept.addEventListener('click', function () {
        if (formPrivacidad) formPrivacidad.checked = true;
        closeModal();
      });
    }

    // Abrir desde el enlace de política de privacidad
    document.addEventListener('click', function (event) {
      const link = event.target.closest('[data-consent-open]');
      if (!link) return;

      event.preventDefault();
      event.stopPropagation();

      openModal();
    });

    // Cerrar con la X
    if (btnClose) {
      btnClose.addEventListener('click', closeModal);
    }

    // Cerrar al hacer clic fuera del contenido
    window.addEventListener('click', function (event) {
      if (event.target === modal) closeModal();
    });

    // Cerrar con Escape
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && modal.classList.contains('show')) {
        closeModal();
      }
    });
  }

  /* ------------------------------------------
     AVISO DE COOKIES (todas las páginas)
     La primera vez, muestra la barra y guarda la decisión
     en localStorage ("amerika-cookies-v2": aceptada / rechazada).
     Con una decisión guardada, la barra ya no vuelve a aparecer,
     pero puede reabrirse con el enlace "Política de cookies"
     del pie de página (data-cookies-open).
     La clave es versionada: al subir la versión (v2, v3...) todos
     los visitantes vuelven a ver el aviso (p. ej. si cambia la
     política), y nunca se arrastran decisiones de pruebas viejas.
     ------------------------------------------ */
  const COOKIES_KEY = 'amerika-cookies-v2';

  /* ------------------------------------------
     GOOGLE ANALYTICS 4 (con consentimiento previo)
     El script de GA solo se instala si el usuario
     aceptó las cookies de medición en el aviso.
     Integracion mediante Google Tag Manager y Consent Mode v2.
     ------------------------------------------ */

  const GTM_CONTAINER_ID = 'GTM-TM44HMKB';
  const GA_MEASUREMENT_ID = 'G-3Z4SPSK7TP';

  window.dataLayer = window.dataLayer || [];

  window.gtag = function () {
    window.dataLayer.push(arguments);
  };

  window.gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  });

  window['ga-disable-' + GA_MEASUREMENT_ID] = true;

  function loadGoogleAnalytics() {

    // Evitar contaminar las estadisticas de produccion.
    const hostsPermitidos = [
      'comercialamerika.cl',
      'www.comercialamerika.cl'
    ];

    if (!hostsPermitidos.includes(location.hostname)) {
      return;
    }

    if (document.getElementById('gtm-script')) {
      return;
    }

    window['ga-disable-' + GA_MEASUREMENT_ID] = false;

    window.gtag('consent', 'update', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });

    window.dataLayer.push({
      'gtm.start': Date.now(),
      event: 'gtm.js'
    });

    const script = document.createElement('script');

    script.id = 'gtm-script';
    script.async = true;
    script.src =
      'https://www.googletagmanager.com/gtm.js?id=' +
      GTM_CONTAINER_ID;

    document.head.appendChild(script);
  }

  function revokeGoogleAnalytics() {

    window['ga-disable-' + GA_MEASUREMENT_ID] = true;

    window.gtag('consent', 'update', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });



    const estabaCargado =
      !!document.getElementById('gtm-script');

    const nombres = document.cookie
      .split(';')
      .map(cookie => cookie.split('=')[0].trim())
      .filter(nombre =>
        /^(_ga($|_)|_gid$|_gat($|_))/.test(nombre)
      );

    const dominios = [
      '',
      location.hostname,
      'comercialamerika.cl',
      '.comercialamerika.cl'
    ];

    nombres.forEach(nombre => {
      dominios.forEach(dominio => {
        document.cookie =
          nombre +
          '=; Max-Age=0; Path=/' +
          (dominio ? '; Domain=' + dominio : '');
      });
    });

    if (estabaCargado) {
      location.reload();
    }
  }


  /* ------------------------------------------
     EVENTOS COMERCIALES - GOOGLE ANALYTICS
     Solo con consentimiento de medicion.
     No se envian datos personales.
     ------------------------------------------ */

  function trackAmerikaEvent(nombre, parametros = {}) {

    const eventosPermitidos = [
      'generate_lead',
      'click_whatsapp',
      'click_email',
      'click_phone',
      'brand_interest',
      'language_change',
      'methodology_click'
    ];

    if (!eventosPermitidos.includes(nombre)) return;

    try {
      if (
        window.localStorage.getItem(COOKIES_KEY)
        !== 'aceptada'
      ) return;
    } catch (e) {
      return;
    }

    if (!document.getElementById('gtm-script')) return;

    if (window['ga-disable-' + GA_MEASUREMENT_ID]) {
      return;
    }

    if (!Array.isArray(window.dataLayer)) return;

    const datos = {
      event: nombre,
      brand_name: undefined,
      site_language: undefined
    };

    if (
      ['drinkball', 'pinkmoon'].includes(
        parametros.brand_name
      )
    ) {
      datos.brand_name = parametros.brand_name;
    }

    if (
      ['es', 'en', 'pt'].includes(
        parametros.site_language
      )
    ) {
      datos.site_language = parametros.site_language;
    }

    window.dataLayer.push(datos);
  }

  function initAnalyticsEvents() {

    document.addEventListener('click', function (e) {

      if (!(e.target instanceof Element)) return;

      const enlace = e.target.closest('a[href]');

      if (!enlace) return;

      const href = enlace.getAttribute('href') || '';

      let url;

      try {
        url = new URL(href, window.location.href);
      } catch (error) {
        return;
      }

      // WHATSAPP
      if (
        url.protocol === 'https:' &&
        ['wa.me', 'api.whatsapp.com'].includes(
          url.hostname
        )
      ) {
        trackAmerikaEvent('click_whatsapp');
        return;
      }

      // CORREO ELECTRONICO
      if (url.protocol === 'mailto:') {
        trackAmerikaEvent('click_email');
        return;
      }

      // TELEFONO
      if (url.protocol === 'tel:') {
        trackAmerikaEvent('click_phone');
        return;
      }

      // Solo enlaces internos desde aqui.
      if (url.origin !== window.location.origin) return;

      const pagina = url.pathname
        .split('/')
        .pop()
        .replace(/\.html$/i, '');

      // INTERES COMERCIAL POR MARCA
      const marca = url.searchParams.get('marca');

      if (
        pagina === 'contacto' &&
        ['drinkball', 'pinkmoon'].includes(marca)
      ) {
        trackAmerikaEvent('brand_interest', {
          brand_name: marca
        });
        return;
      }

      // METODOLOGIA COMERCIAL
      if (
        pagina === 'routemarket' &&
        url.hash === '#metodologia'
      ) {
        trackAmerikaEvent('methodology_click');
      }

    }, true);
  }

  function initCookieBanner() {
    initAnalyticsEvents();
    const banner = document.getElementById('cbCard');
    if (!banner) return; // la página no incluye el aviso

    const btnAccept = document.getElementById('cbAccept');
    const btnReject = document.getElementById('cbReject');

    document.querySelectorAll('[data-cookies-open]')
      .forEach(function (boton) {
        boton.addEventListener('click', function () {
          banner.hidden = false;
          if (btnReject) btnReject.focus();
        });
      });

    function leerDecision() {
      try { return window.localStorage.getItem(COOKIES_KEY); } catch (e) { return null; }
    }

    function guardarDecision(valor) {
      try { window.localStorage.setItem(COOKIES_KEY, valor); } catch (e) { /* file:// puede bloquear localStorage */ }
      banner.hidden = true;
    }

    // Respeta la Ley 21.719: sin decisión guardada, no se instala NADA.
    // Además, no se muestra mientras el modal de control de edad (+18)
    // esté abierto: el aviso aparece recién cuando la puerta se resuelve,
    // para no tapar sus botones (bug del banner compacto).
    const ageModal = document.getElementById('ageModal');

    function bannerDebeEsperar() {
      return !!(ageModal && !ageModal.classList.contains('hidden'));
    }

    function mostrarBanner() {
      if (!leerDecision()) banner.hidden = false;
    }

    if (!bannerDebeEsperar()) mostrarBanner();
    document.addEventListener('amerika:age-confirmed', mostrarBanner);

    if (btnAccept) btnAccept.addEventListener('click', function () {
      guardarDecision('aceptada');
      // Consentimiento otorgado: recién ahora se instala GA
      loadGoogleAnalytics();
    });
    if (btnReject) btnReject.addEventListener('click', function () {
      guardarDecision('rechazada');
      revokeGoogleAnalytics();
      // Rechazado: no se instala NINGÚN script de medición
    });

    // Si en una visita anterior ya aceptó, GA se carga de inmediato
    if (leerDecision() === 'aceptada') loadGoogleAnalytics();
  }

  /* REVEAL AL HACER SCROLL (todas las páginas):
     los bloques "suben" suavemente al entrar en pantalla.
     Aplica las clases automáticamente, sin tocar el HTML. */
  function initScrollReveal() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(max-width: 767px)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    const objetivos = document.querySelectorAll(
      '.section > .container, .page-hero > .container, .cta-banner-inner, .impact-banner-inner'
    );

    if (!objetivos.length) return;

    const pendientes = new Set(objetivos);
    let temporizador;

    const observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (!entrada.isIntersecting) return;

        entrada.target.classList.add('reveal-in');
        observador.unobserve(entrada.target);
        pendientes.delete(entrada.target);
      });

      if (!pendientes.size) {
        clearTimeout(temporizador);
        observador.disconnect();
      }
    }, { threshold: 0.12 });

    objetivos.forEach(function (bloque) {
      bloque.classList.add('reveal');
      observador.observe(bloque);
    });

    temporizador = setTimeout(function () {
      pendientes.forEach(function (bloque) {
        bloque.classList.add('reveal-in');
      });

      pendientes.clear();
      observador.disconnect();
    }, 1500);
  }

  /* ------------------------------------------
     NAVBAR ESTILO ICB (solo index):
     verde arriba; cuando el usuario baja, blanco.
     La clase .scrolled cambia los colores vía CSS.
     ------------------------------------------ */
  function initNavbarScroll() {
    const header = document.querySelector('.header');

    if (!header || !document.querySelector('.hero-showcase')) return;

    let pendiente = false;
    let estadoAnterior = null;

    function actualizar() {
      const estado = window.scrollY > 30;

      if (estado !== estadoAnterior) {
        header.classList.toggle('scrolled', estado);
        estadoAnterior = estado;
      }

      pendiente = false;
    }

    actualizar();

    window.addEventListener('scroll', function () {
      if (pendiente) return;

      pendiente = true;
      window.requestAnimationFrame(actualizar);
    }, { passive: true });
  }

  /* ------------------------------------------
     MENSAJES ROTATIVOS DEL HERO (index.html)     Cambia una frase cada 4 segundos con un fundido.
     Usa el diccionario actual, así que respeta ES/EN.
     ------------------------------------------ */
  function initHeroRotator() {
    const el = document.getElementById('heroRotator');
    if (!el) return;

    const mensajes = ['hero.rot1', 'hero.rot2', 'hero.rot3'];
    const movimiento = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    let indice = 0;
    let intervalo = null;
    let fundido = null;

    function actualizarTexto() {
      const texto = window.AmerikaI18n.getTranslation(
        mensajes[indice]
      );

      if (texto !== null && el.textContent !== texto) {
        el.textContent = texto;
      }
    }

    function detener() {
      clearInterval(intervalo);
      clearTimeout(fundido);

      intervalo = null;
      fundido = null;
      el.style.opacity = '1';
    }

    function mostrarSiguiente() {
      if (document.hidden || movimiento.matches) return;

      el.style.opacity = '0';

      fundido = setTimeout(function () {
        indice = (indice + 1) % mensajes.length;
        actualizarTexto();
        el.style.opacity = '1';
        fundido = null;
      }, 400);
    }

    function iniciar() {
      detener();

      if (movimiento.matches) indice = 0;

      actualizarTexto();

      if (!document.hidden && !movimiento.matches) {
        intervalo = setInterval(mostrarSiguiente, 4000);
      }
    }

    document.addEventListener(
      'visibilitychange',
      iniciar
    );

    document.addEventListener(
      'amerika:languagechange',
      actualizarTexto
    );

    movimiento.addEventListener('change', iniciar);

    iniciar();
  }

  /* NOSOTROS: stepper "A qué nos dedicamos" (distribución tipo referencia,
     con los textos reales del documento comercial). 5 etapas navegables. */
  const NS_ICONS = {
    1: '<svg viewBox="0 0 24 24"><path d="M21 8V21H3V8M1 3h22v5H1zM10 12h4"/></svg>',
    2: '<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M9 15l2 2 4-4"/></svg>',
    3: '<svg viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-8M14 7h7v7"/></svg>',
    4: '<svg viewBox="0 0 24 24"><path d="M1 3h15v13H1zM16 8h4l3 3v5h-7V8zM5.5 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18.5 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/></svg>',
    5: '<svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0"/></svg>'
  };

  function initNsStepper() {
    const card = document.getElementById('nsCard');
    if (!card) return; // solo existe en nosotros.html

    const botones = document.querySelectorAll('.ns-step, .ns-pill');
    const prev = document.getElementById('nsPrev');
    const next = document.getElementById('nsNext');
    const progreso = document.getElementById('nsProgress');
    let etapa = parseInt(document.querySelector('.ns-step.is-active').getAttribute('data-step'), 10) || 1;

    function textos(num) {
      return {
        badge: window.AmerikaI18n.getTranslation('ns.b' + num),
        title: window.AmerikaI18n.getTranslation('ns.t' + num),
        desc: window.AmerikaI18n.getTranslation('ns.d' + num),
        tagTitle: window.AmerikaI18n.getTranslation('ns.tt' + num),
        tagDesc: window.AmerikaI18n.getTranslation('ns.td' + num)
      };
    }

    function pintarEstado() {
      // etiquetas: activa / ya recorrida / pendiente
      document.querySelectorAll('.ns-step').forEach(function (btn) {
        const num = parseInt(btn.getAttribute('data-step'), 10);
        btn.classList.toggle('is-active', num === etapa);
        btn.classList.toggle('is-done', num < etapa);
      });
      document.querySelectorAll('.ns-pill').forEach(function (pill) {
        pill.classList.toggle('is-active', parseInt(pill.getAttribute('data-step'), 10) === etapa);
      });


      // Desplazamiento automático de las etapas en móviles
      if (window.innerWidth <= 1024) {
        const contenedor = document.querySelector('.ns-pills');

        if (contenedor) {
          const etapaActiva = contenedor.querySelector('.ns-pill.is-active');

          if (etapaActiva) {
            const posicion =
              etapaActiva.offsetLeft -
              contenedor.offsetLeft -
              (contenedor.clientWidth - etapaActiva.offsetWidth) / 2;

            const reducirMovimiento = window.matchMedia(
              '(prefers-reduced-motion: reduce)'
            ).matches;

            contenedor.scrollTo({
              left: Math.max(0, posicion),
              behavior: reducirMovimiento ? 'auto' : 'smooth'
            });
          }
        }
      }




      // línea de progreso: 20% por etapa
      progreso.style.width = (etapa * 20) + '%';

      // tarjeta con textos del idioma actual
      const t = textos(etapa);
      card.querySelector('.ns-watermark').textContent = etapa < 10 ? '0' + etapa : etapa;
      document.getElementById('nsBadge').textContent = t.badge;
      document.getElementById('nsTitle').textContent = t.title;
      document.getElementById('nsDesc').textContent = t.desc;
      document.getElementById('nsTagTitle').textContent = t.tagTitle;
      document.getElementById('nsTagDesc').textContent = t.tagDesc;
      document.getElementById('nsIcon').innerHTML = NS_ICONS[etapa] || NS_ICONS[1];

      prev.disabled = etapa === 1;
      next.textContent = etapa === 5
        ? window.AmerikaI18n.getTranslation('ns.first')
        : window.AmerikaI18n.getTranslation('ns.next');
    }

    botones.forEach(function (btn) {
      btn.addEventListener('click', function () {
        etapa = parseInt(btn.getAttribute('data-step'), 10);
        pintarEstado();
      });
    });
    prev.addEventListener('click', function () {
      if (etapa > 1) { etapa--; pintarEstado(); }
    });
    next.addEventListener('click', function () {
      etapa = etapa < 5 ? etapa + 1 : 1;
      pintarEstado();
    });

    // al cambiar el idioma, la tarjeta se redibuja con el texto nuevo
    document.addEventListener('amerika:languagechange', pintarEstado);
    pintarEstado();
  }

  /* CONTROL DE EDAD 18+ */
  /* ------------------------------------------ */
  const AGE_KEY = 'amerika-mayor-de-18:' + window.location.pathname;

  function initAgeGate() {
    const modal = document.getElementById('ageModal');
    if (!modal) return;

    let yaConfirmo = false;
    try {
      yaConfirmo = sessionStorage.getItem(AGE_KEY) === 'si';
    } catch (error) { /* sin almacenamiento: siempre preguntamos */ }

    if (yaConfirmo) {
      modal.classList.add('hidden');
      return;
    }

    const btnYes = document.getElementById('btnAgeYes');
    if (btnYes) {
      btnYes.addEventListener('click', function () {
        try { sessionStorage.setItem(AGE_KEY, 'si'); } catch (error) { }
        modal.classList.add('hidden');
        // Avisar al resto del sitio (ej: el aviso de cookies espera esta puerta)
        document.dispatchEvent(new CustomEvent('amerika:age-confirmed'));
      });
    }

    const btnNo = document.getElementById('btnAgeNo');
    if (btnNo) {
      btnNo.addEventListener('click', function () {
        // Página con vista "restringida" (drinkball): mostrarla en vez de navegar
        const restricted = document.getElementById('ageRestrictedView');
        const confirmView = document.getElementById('ageConfirmView');
        if (restricted && confirmView) {
          confirmView.style.display = 'none';
          restricted.style.display = 'block';
          return;
        }
        window.location.href = 'index.html';
      });
    }

    // Botón "Volver a verificar" de la vista restringida (drinkball)
    const btnRetry = document.getElementById('btnAgeRetry');
    if (btnRetry) {
      btnRetry.addEventListener('click', function () {
        const restricted = document.getElementById('ageRestrictedView');
        const confirmView = document.getElementById('ageConfirmView');
        if (restricted && confirmView) {
          restricted.style.display = 'none';
          confirmView.style.display = 'block';
        }
      });
    }
  }

  /* ------------------------------------------
     AVISO DEL FORMULARIO DE CONTACTO
     ------------------------------------------ */

  function trackConfirmedLead() {

    const parametros = new URLSearchParams(
      window.location.search
    );

    const confirmado = document.cookie
      .split(';')
      .some(cookie =>
        cookie.trim() === 'amerika_lead_confirmed=1'
      );

    if (!confirmado) return;

    // Consumir una sola vez, incluso sin consentimiento.
    document.cookie =
      'amerika_lead_confirmed=; Max-Age=0; Path=/; Secure; SameSite=Lax';

    if (parametros.get('enviado') !== '1') return;

    trackAmerikaEvent('generate_lead');
  }

  function initFormAnalyticsConsent() {
    const form = document.getElementById('contactForm');
    const campo = document.getElementById('analyticsConsent');

    if (!form || !campo) return;

    form.addEventListener('submit', function () {
      campo.value = '0';

      try {
        if (
          localStorage.getItem(COOKIES_KEY) === 'aceptada' &&
          ['comercialamerika.cl', 'www.comercialamerika.cl']
            .includes(location.hostname) &&
          !window['ga-disable-' + GA_MEASUREMENT_ID]
        ) {
          campo.value = '1';
        }
      } catch (e) {
        campo.value = '0';
      }
    });
  }

  function initFormAlert() {
    initFormAnalyticsConsent();
    const alerta = document.getElementById('formAlert');
    if (!alerta) return;

    if (window.location.search.indexOf('enviado=1') !== -1) {

      trackConfirmedLead();
      alerta.innerHTML = getTranslation(currentLang, 'contact.alert.success');
      alerta.className = 'form-alert success';
      window.history.replaceState({}, '', 'contacto');
    } else if (window.location.search.indexOf('error=1') !== -1) {
      alerta.innerHTML = getTranslation(currentLang, 'contact.alert.error');
      alerta.className = 'form-alert error';
      window.history.replaceState({}, '', 'contacto');
    }
  }

  /* ------------------------------------------
     TOAST de enlaces demo (páginas de marca)
     Muestra un aviso al hacer clic en un enlace demo.
     ------------------------------------------ */
  function initDemoToast() {
    const toast = document.getElementById('toastMsg');
    if (!toast) return;
    let toastTimer;
    document.querySelectorAll('.demo-cta').forEach(function (el) {
      el.addEventListener('click', function (event) {
        event.preventDefault();
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 3200);
      });
    });
  }

  /* ------------------------------------------
     ARRANQUE
     ------------------------------------------ */
  function init() {
    initLanguageButtons();
    initMobileMenu();
    initTeamModal();
    initConsentModal();
    initAlliesBand();
    initHeroRotator();
    initAgeGate();
    initCookieBanner();
    initScrollReveal();
    initNavbarScroll();
    initNsStepper();
    initDemoToast();
    setLanguage(readStoredLanguage());
    initFormAlert();
    reportMissingKeys();
  }

  // API pública para depurar
  window.AmerikaI18n = {
    get language() { return currentLang; },
    setLanguage: setLanguage,
    applyTranslations: applyTranslations,
    getTranslation: function (key) { return getTranslation(currentLang, key); },
    translations: translations
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }


// ============================================
// CONTACTO - PREVENCIÓN DE ENVÍOS DUPLICADOS
// ============================================

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");

  if (!form) return;

  const boton = form.querySelector('button[type="submit"]');

  if (!boton) return;

  let enviando = false;
  const textoOriginal = boton.textContent;

  const textos = {
    es: "Enviando mensaje...",
    en: "Sending message...",
    pt: "Enviando mensagem..."
  };

  form.addEventListener("submit", function (event) {
    if (enviando) {
      event.preventDefault();
      return;
    }

    enviando = true;

    const idioma = document.documentElement.lang
      .toLowerCase()
      .split("-")[0];

    boton.disabled = true;
    boton.setAttribute("aria-busy", "true");
    boton.textContent = textos[idioma] || textos.es;
  });

  // Restablecer el botón al volver mediante el navegador.
  window.addEventListener("pageshow", function (event) {
    if (event.persisted && enviando) {
      enviando = false;
      boton.disabled = false;
      boton.removeAttribute("aria-busy");

      const idioma = document.documentElement.lang
        .toLowerCase()
        .split("-")[0];

      const originales = {
        es: "Enviar mensaje",
        en: "Send message",
        pt: "Enviar mensagem"
      };

      boton.textContent = originales[idioma] || textoOriginal;
    }
  });
});

})();

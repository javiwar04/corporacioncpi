# CONTENT_TODO.md — Información pendiente de verificar

> Registro de datos **incompletos, contradictorios o no confirmados** encontrados en los documentos.
> Regla: nada de esto se publica como dato afirmado. En el código se usa `undefined` / placeholder
> (`TODO:` en `data/`) hasta que Corporación CPI lo confirme.

Leyenda de severidad: 🔴 bloquea publicación fiable · 🟡 conviene aclarar · 🟢 menor.

---

## Corporación CPI (marca / global)
- 🟡 **Correo electrónico oficial.** No aparece en los documentos. Placeholder `TODO` en `data/site.ts`. Fuente: sitio actual no expone email en texto plano. → Confirmar dirección de correo.
- 🟢 **Colores corporativos exactos.** Derivados por muestreo del sitio actual (`#08053E`, `#007BFF`, `#FFA500`). → Confirmar códigos oficiales de marca (manual de identidad).
- 🟢 **Cifras institucionales.** «+10 años», «+55 colaboradores», «+30 proyectos» provienen de los brochures 2025/2026. → Confirmar vigencia.

## Villa Armonía (antes «Antigua Gardens») · fuente: `antigua gardens - cpi 2026.pdf`
> **Dic. 2026:** la casa se publica como **Villa Armonía** (slug `villa-armonia`; `/proyectos/antigua-gardens`
> redirige). El condominio sigue siendo Residencial Antigua Gardens.
- 🔴 **Coordenadas GPS.** No especificadas. Se usa una coordenada **aproximada** sobre la R-14 cerca de Ciudad Vieja. → Confirmar ubicación exacta del condominio.
- 🟡 **Número real de habitaciones.** El PDF dice «3 habitaciones» pero describe además una «habitación de visitas / estudio». → ¿3 o 4 dormitorios? Se publica 3 (dato textual) con nota.
- 🟡 **Nomenclatura / cantidad de unidades.** El PDF describe «Antigua Gardens 2»; el inventario interno lista «AG 1 Antigua Gardens» y «Antigua Gardens 2». → Confirmar cuántas casas/modelos hay y sus códigos oficiales, precios y disponibilidad de cada una.
- 🟡 **Baños.** No se indica el número de baños del modelo. Campo dejado vacío.
- 🟢 **Estacionamientos.** No se menciona explícitamente. Campo vacío.

## Casas nuevas (dic. 2026) · Casa Fuego, Casa Tierra y Casa Aire, Casa Dos Calles, Casa Elgin
- 🔴 **Precios.** Solo Casa Elgin trae precio (US$495,000). Fuego, Tierra/Aire y Dos Calles muestran
  «Precio bajo consulta». → Enviar precios.
- 🟡 **Estado «En preventa».** Fuego, Tierra/Aire y Dos Calles son renders/planos de proyecto (2025–2026),
  así que se publicaron como «En preventa». → Confirmar si están en construcción o terminadas.
- 🟡 **Casa Tierra y Casa Aire = un solo diseño.** El PDF describe una sola casa («Casa 3 · Paseo Antigua»,
  lote 3, La Chacra). Se publicaron como dos casas gemelas con los mismos datos. → Confirmar si difieren
  (lote, área, orientación, precio) y qué renders son de cada una.
- 🟡 **Tierra/Aire: áreas.** 377 + 40 = 417 m², pero la lámina dice 413 m² total (el propio PDF lo señala).
  Se publica 413 m². Baños publicados: 4.5 (4 privados + visitas). Plazas de garaje: sin dato.
- 🟡 **Casa Fuego.** El PDF es del arquitecto (Paliare, «Proyecto Castellanos»). No trae área de terreno ni
  número de baños (el plano muestra 4 dormitorios con baño + baño de visitas + baño exterior).
  Construcción publicada: 546.78 m² techados (482.78 + 64); área total 764.30 m². ¿Confirmar que está en
  Paseo Antigua? (lo indicó Javier; el PDF no lo dice).
- 🟡 **Casa Dos Calles.** Sin áreas (terreno/construcción). Renders con rótulos en inglés recortados. Hay un
  video (WhatsApp, 28 MB) sin publicar. → ¿Se sube a YouTube/Vimeo para incrustarlo?
- 🟡 **Casa Elgin.** Las imágenes son «propuesta de remodelación» (así se indica en la ficha). Sin fotos del
  estado actual ni área de terreno.
- 🔴 **Coordenadas** de las 5 casas: aproximadas (Paseo Antigua ≈ Santa Inés del Monte Pulciano; Elgin ≈ final
  Av. Las Américas). → Confirmar.

## Portal de Antigua  · ✅ VENDIDA (dic. 2026)
> **Diciembre 2026:** la casa remodelada (PA-02) también se vendió. Salió de proyectos en venta y pasó a
> ejecutados como `casa-remodelada-portal-de-antigua`; `/proyectos/portal-de-antigua` redirige ahí.
> Los pendientes de abajo quedan solo como historial.

### (historial) fuente: `casa portal de antigua - presentacion CPI - Julio - Agosto 26.pdf`
> ⚠️ **La casa del brochure 2025 (`Portal de Antigua CPI 2025.pdf`, 4 hab / 5 baños / 250 m² / $500,000)
> ya se vendió.** La ficha publica ahora la **casa remodelada** de la presentación Julio–Agosto 2026
> (4 dormitorios / 3.5 baños / 220 m²). La casa vendida **no se eliminó**: pasó al portafolio de
> obra ejecutada como `casa-portal-de-antigua` (`data/executed.ts`), con sus fotos y planos en
> `public/ejecutados/casa-portal-de-antigua/`.

- 🔴 **Precio.** La presentación Julio–Agosto 2026 **no incluye precio**. La ficha muestra «Precio bajo consulta». → Enviar precio (y si incluye impuestos / vigencia).
- 🔴 **Coordenadas GPS.** No especificadas. Aproximada (Antigua Guatemala, acceso calle Chipilapa). → Confirmar.
- 🟡 **Código de unidad.** La presentación no trae código. Se usó `PA-02` para distinguirla de la casa vendida (`PA-01`). → Confirmar nomenclatura oficial.
- 🟡 **Área de terreno.** No se declara. El plano indica 7.50 m de frente; el fondo no se lee con certeza. Campo vacío. → Confirmar m² de terreno.
- 🟡 **Estacionamientos.** El plano muestra garaje, sin número de plazas declarado. Campo vacío.
- 🟡 **Distancia al casco.** La presentación dice «≈5 minutos del casco» (pág. 4) y «11 min en vehículo al parque central» (pág. 2). → Confirmar cuál usar.
- 🟡 **Disponibilidad / n.º de unidades.** El inventario lista «Portal de antigua» y «Portal de Antigua 2». → Confirmar cuántas casas hay y el estado de cada una (disponible/reservada/vendida).
- 🟡 **Foto exterior de la casa.** Las únicas tomas exteriores de la presentación son de la calle del condominio (747×520 px, baja resolución). → Enviar fotos de fachada de la casa en alta resolución.

## Refugio de la Condesa · fuente: `Casa Refugio de la Condesa ... 2026.pdf`
- 🔴 **Coordenadas GPS.** No especificadas. Aproximada (Antigua Guatemala, ingreso calle Tetuán). → Confirmar.
- 🟡 **Inconsistencia de áreas.** Primer nivel 145 m² + mezzanine 93 m² = 238 m², pero total declarado = 233 m². → Confirmar desglose correcto. Se publica el total 233 m² con nota.
- 🟢 **Vigencia del precio.** $575,000 con impuestos, vigencia declarada «Julio/Agosto 2026». → Actualizar tras ese periodo.
- 🟢 **Estacionamientos.** No se menciona. Campo vacío.

## IMANA — Complejo de bodegas · fuente: `IMANA_Noviembre_2026_Areas_Corregidas.pdf` ✅ ACTUALIZADO
> **Diciembre 2026:** la fuente principal pasó a ser la propuesta de inversión de noviembre 2026
> (`source-documents/`). Todo su contenido comercial vive en `src/data/imana.ts` y la página tiene
> diseño propio (`components/imana/ImanaPage.tsx`). imana.gt queda como fuente secundaria.

- 🟢 **Áreas reales por bodega.** Se usan las ÁREAS CORREGIDAS de la tabla visible del PDF
  (B4/B5/B9: 721 + 94 + 94 + 139 = 1,048 m²; B6: 526 m²; B8: 931 m²). ⚠️ El PDF conserva debajo una
  capa de texto oculta con las áreas viejas (727.56 m², US$827,088…): **no usarlas**. El plano
  dibujado dentro del PDF también rotula aún «727mts2 bodega / 167mts2 Oficinas».
- 🟢 **Precios por bodega.** Venta US$800/m² (B6: US$900/m²) y renta US$6.00/m² al mes (B6:
  US$6.50) + parqueo a US$1.50/m², más IVA. Reserva de US$10,000 (el PDF la ubica en el modelo
  de renta). Todas las filas se verificaron aritméticamente. Vigencia: noviembre 2026.
- 🟢 **Disponibilidad.** Disponibles 4, 5, 6, 8, 9 (coincide con el PDF). Se deriva de
  `imanaAvailable`: una bodega está disponible si y solo si aparece ahí.
- 🟢 **Bodegas vendidas sin área.** Se quitaron las áreas referenciales que se habían inventado
  (650/1200/520/980 m²); de las vendidas no hay medida oficial.
- 🟡 **Renta: US$5.50 → US$6.00.** En julio se publicó «renta desde $5.50/m²» por indicación
  directa; el PDF de noviembre dice US$6.00/m². Se usó el PDF. → Confirmar que $6.00 es lo vigente.
- 🟡 **Datos de mercado de terceros.** La sección «Por qué Petén» cita el estudio de CABI Data
  Analytics (octubre 2026) con su fuente. El PDF está marcado «CONFIDENCIAL». → Confirmar que CPI
  puede publicar esas cifras y las tablas de precio.
- 🟡 **«Energía industrial (IPPSA)».** Aparece en la home pero no en el PDF de noviembre. → Confirmar.
- 🔴 **Coordenadas GPS.** «Santa Elena, Petén» sin coordenada exacta. Aproximada. → Confirmar.
- 🟢 **Contacto IMANA.** Tel propio del proyecto: (+502) 4512-2900 (distinto del general de CPI).

## Inventario interno «Portales» · fuente: `Portales.jpeg`, `Portales2.jpeg`, `Portales3.jpeg`
- 🟢 **Resuelto.** Corresponde al portafolio de **proyectos ejecutados** (ver `ejecutados.php`). Ya integrado en `/proyectos-ejecutados` con nombre, ubicación y foto.

## Proyectos ejecutados · fuente: `corporacioncpi.com/ejecutados.php`
- 🟢 **Descripciones normalizadas.** El sitio original repite un mismo texto en varias casas del Casco del Cerro con números de casa erróneos (p. ej. la ficha de «No. 58» menciona «No. 62»). Se usó una descripción genérica fiel para evitar propagar el error. → Si CPI tiene la descripción correcta de cada casa, reemplazar en `data/executed.ts`.
- 🟡 **Fotos.** Se reutilizaron las imágenes del sitio actual (`assets/proyectos_ejecutados`, `assets/mas_proyectos`). Algunas son capturas de pantalla de baja resolución. → Si tienes fotos en mejor calidad, envíamelas y las reemplazo (mismo nombre de archivo en `public/ejecutados/`).
- 🟡 **«La Serenísima No. 17»** aparece dos veces (galería principal + «Más proyectos») tal como en el sitio original. Confirmar si es correcto o si una debería ser otra unidad.

---

## Planos interactivos (ambientes seleccionables)
- 🟢 **Los tres residenciales ya tienen plano interactivo en ambos niveles:** Portal de Antigua
  (Primer/Segundo nivel), Refugio de la Condesa (Planta baja/alta) y Antigua Gardens (Planta baja/alta).
  Cada ambiente (dormitorios, cocina, sala, comedor, baños, garaje, patio, pérgola…) se resalta al
  pasar el cursor y aparece en el listado lateral. Alineación verificada sobre cada plano.
- 🟡 **Polígonos trazados a ojo.** Las zonas se ubicaron visualmente sobre el plano; pueden requerir
  ajuste fino. Se refinan editando `interactiveFloorplan` en `data/projects.ts` (o con
  `/dev/masterplan-editor`).
- 🟡 **Áreas por ambiente.** No se leen con claridad en los planos (texto pequeño) → los ambientes
  no muestran m² individuales. Si CPI los tiene, se agregan al campo `area` de cada `FloorplanRoom`.

## Elementos de UI dependientes de datos por confirmar
- **Precios** solo se muestran cuando `price` está definido y `priceConfirmed !== false`. IMANA muestra el precio de venta por bodega disponible.
- **Contadores** (total/disponibles/…): se calculan automáticamente de las unidades. Alimentan también las «puertas» de la home.
- **Mapa geográfico:** las coordenadas marcadas `approximate: true` muestran una nota «ubicación aproximada» en el popup.
- **Botones de WhatsApp:** el mensaje incluye el código de unidad y el nombre del proyecto; no incluye precio.

## Mapa maestro (home) · coordenadas por condominio
- 🟡 **Coordenadas aproximadas por zona.** Los ejecutados se ubican en el mapa por condominio
  (Antigua Gardens, Casco del Cerro, Los Franciscanos, Paseo Antigua, La Serenísima, Refugio del
  Ángel, Hacienda del Comendador, Portales de Antigua) con coordenadas aproximadas en
  `data/mapPoints.ts` (`ZONE_COORDS`). Los hoteles se agrupan en Isla de Flores. → Confirmar
  coordenadas reales de cada condominio y del punto de hoteles si se desea mayor precisión.

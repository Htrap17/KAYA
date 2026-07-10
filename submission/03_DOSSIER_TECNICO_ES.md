# Dossier técnico de inteligencia de dominio

## Taktline AI — Track 2: Supply Chain

### Tesis técnica

La diferenciación no debe ser «un chatbot que lee documentos». Taktline debe presentarse como un **gemelo probabilístico de preparación de materiales**: un sistema que convierte evidencia multimodal en eventos verificables, proyecta esos eventos sobre una red de dependencias de obra y optimiza una respuesta ejecutable.

El objeto central no es el chat. Es el **Material Readiness Graph**, donde cada paquete de material se conecta con submittals, líneas de orden de compra, hitos de fabricación, inspecciones, transporte, ubicación de obra y actividades del cronograma.

## Stack de inteligencia recomendado

### 1. Recuperación visual de documentos

**ColPali** permite recuperar páginas directamente desde su representación visual. Esto resulta especialmente relevante para planos, tablas, programas de obra y documentos cuya estructura comunica tanto como el texto. El sistema debe guardar la página, la región y el fragmento exacto que sustenta cada evento.

**Docling** aporta conversión estructurada de PDF, análisis de layout y reconocimiento de tablas con un coste operativo razonable. Para la primera versión, Docling transforma documentos en objetos y ColPali recupera las páginas relevantes.

**Qwen2.5-VL** se usa solamente después de la recuperación, para extraer un esquema controlado: paquete, proveedor, compromiso, fecha, cantidad, bloqueo, unidad y nivel de confianza. En fotografías de fabricación o entrega puede localizar etiquetas, contar unidades visibles y contrastar el estado físico con el declarado.

### 2. Resolución de entidades de construcción

Los mismos elementos suelen aparecer con nombres distintos en P6, ERP, planos y correos. La resolución debe combinar claves duras —número de PO, submittal y actividad— con similitud semántica y contexto de zona, proveedor, especificación y cantidad.

El grafo debe incluir, como mínimo:

- MaterialPackage
- PurchaseOrderLine
- Submittal
- FabricationMilestone
- Shipment
- Vendor
- ScheduleActivity
- SiteLocation
- EvidenceEvent

La clasificación debe poder mapearse a estándares abiertos del sector, especialmente IFC y bSDD, sin obligar al usuario a abandonar sus códigos internos.

### 3. Forecast probabilístico híbrido

No conviene usar un único modelo. La opción defendible es un ensemble:

- **Modelo de supervivencia o tiempo-hasta-evento** para aprobación, fabricación, inspección, transporte y entrega. Maneja correctamente paquetes todavía incompletos.
- **Chronos o TimesFM** como prior zero-shot/few-shot cuando el historial local es corto.
- **Monte Carlo sobre el grafo** para propagar las distribuciones de cada hito hacia la actividad de obra dependiente.
- **Conformal prediction** para calibrar intervalos P10/P50/P90 y evitar una falsa precisión.

El prototipo ya incluye un motor reproducible de 20.000 escenarios. Usa evidencia de aprobación, velocidad de proveedor, tránsito y contingencia para producir P10/P50/P90, probabilidad de puntualidad y sensibilidad por factor.

### 4. Optimización contrafactual

La recomendación no debe salir de una respuesta generativa. Cada acción —dividir entrega, acelerar transporte, sustituir proveedor, cambiar secuencia o reservar inspección— modifica restricciones y distribuciones reales.

Para el piloto, un simulador de escenarios calcula coste esperado, retraso residual y probabilidad de proteger la fecha ROJ. Para una operación mayor, **OR-Tools CP-SAT** permite resolver secuencias, capacidad, ventanas de transporte y restricciones de instalación. El objetivo debe minimizar:

`coste de acción + coste esperado de retraso + penalización por riesgo downstream`

Una evolución posterior puede aplicar decision-focused learning para entrenar los predictores según la calidad de la decisión final, no solamente según el error de fecha.

### 5. Agente con límites deterministas

El agente puede recuperar evidencia, redactar instrucciones, preparar cambios de cronograma y enviar notificaciones. No debe decidir por sí mismo sobre dinero, contratos o comunicaciones externas.

El flujo correcto es:

`DETECTAR → EXPLICAR → SIMULAR → PROPONER → APROBACIÓN HUMANA → EJECUTAR → MEDIR`

LangGraph es apropiado para el estado durable y la interrupción humana, pero la autorización debe estar separada del prompt mediante reglas deterministas: permitir, exigir confirmación o bloquear.

## Ventaja inesperada: proof-of-reality

La función más diferenciadora para una ronda final sería contrastar el estado declarado con evidencia física:

1. El proveedor envía una fotografía o vídeo corto del lote.
2. Un VLM identifica etiqueta, paquete, cantidad visible, embalaje y etapa de fabricación.
3. El sistema compara esa evidencia con PO, submittal y compromiso del proveedor.
4. Una discrepancia modifica automáticamente la distribución de entrega y crea una señal citada.

Esto une VLM, document intelligence, forecasting, optimización y agente en un solo ciclo de negocio, en lugar de mostrar cinco demos desconectadas.

## Riesgos técnicos que debemos reconocer

- Los datos históricos de un proyecto suelen ser escasos y sesgados. Debemos comparar siempre contra reglas simples y modelos clásicos.
- Un modelo de series temporales puro no entiende censura, dependencias o cambios de alcance. Por eso se combina con supervivencia y grafo.
- Los VLM pueden extraer un valor incorrecto de un plano. Cada evento debe conservar cita visual, confianza y ruta de revisión.
- Un plan óptimo puede ser contractualmente imposible. Las restricciones comerciales deben modelarse antes de recomendar.
- «Confidence» debe significar cobertura calibrada o fiabilidad histórica, no una puntuación inventada por el LLM.

## Investigación primaria utilizada

- ColPali: *Efficient Document Retrieval with Vision Language Models* — https://arxiv.org/abs/2407.01449
- IBM Docling Technical Report — https://research.ibm.com/publications/docling-technical-report
- Qwen2.5-VL Technical Report — https://arxiv.org/abs/2502.13923
- Chronos: *Learning the Language of Time Series* — https://arxiv.org/abs/2403.07815
- TimesFM: *A decoder-only foundation model for time-series forecasting* — https://arxiv.org/abs/2310.10688
- *Online conformal inference for multi-step time series forecasting* — https://arxiv.org/abs/2410.13115
- *Decision-Focused Learning to Predict Action Costs for Planning* — https://arxiv.org/abs/2408.06876
- Google OR-Tools CP-SAT — https://developers.google.com/optimization/cp
- LangGraph durable human-in-the-loop agents — https://github.com/langchain-ai/langgraph
- GraphRAG survey — https://arxiv.org/abs/2501.00309


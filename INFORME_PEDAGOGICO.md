# Informe de Fidelidad al PDF y Checklist Pedagógico

Este informe detalla cómo la aplicación interactiva "Mates con Mía y Uri" implementa fielmente los contenidos matemáticos del PDF proporcionado, sin inventar conceptos ajenos al material original.

## Resumen de Adaptación

La aplicación se ha estructurado en 8 módulos principales, derivados directamente de las actividades de Mía y Uri en la granja y la pastelería.

### 1. Gráficos de Barras (Basado en pág. 219-220)
*   **Fidelidad:** Se utilizan los mismos animales de granja (caballos, vacas, ovejas, cerdos, gallinas, conejos). Se emplean gráficos de barras idénticos en concepto (apilados verticalmente).
*   **Interactividad:** La niña debe leer el gráfico y responder preguntas comparativas ("¿De qué animal hay más?", "¿Cuántas vacas salieron en la foto?").
*   **Cantidad:** 100 ejercicios generados paramétricamente con diferentes poblaciones de animales.

### 2. Comparación de Pesos (Basado en pág. 221-222)
*   **Fidelidad:** Se usa la mecánica de la balanza para conceptos de "pesa más que" y "pesa menos que". Mismos animales (vaca, cerdito, pollito, etc.).
*   **Interactividad:** Visualización física de la balanza. Los niños deben identificar el elemento más pesado o arrastrar/ordenar del más pesado al menos pesado usando las casillas.
*   **Cantidad:** 100 ejercicios balanceando 3 objetos/animales.

### 3. Descomposición de dos cifras (Basado en pág. 223 - "Dentro y fuera")
*   **Fidelidad:** Concepto de contar decenas (palitos rojos u objetos agrupados por 10) y unidades sueltas.
*   **Interactividad:** Visualización de decenas y unidades espaciales y uso de inputs numéricos masivos para introducir D y U.
*   **Cantidad:** 100 ejercicios aleatorios entre 10 y 99.

### 4. Sumas con bloques (Basado en pág. 225 - "Con tus bloques")
*   **Fidelidad:** Representación visual explícita de sumandos usando bloques de base 10 (barras de decenas y cubitos de unidades).
*   **Interactividad:** Observación visual para contar los bloques totales. Mismo código de color del libro (Rojo para decenas, Azul para unidades).
*   **Cantidad:** 100 ejercicios.

### 5. Sumas en Torre (Reagrupando) (Basado en pág. 225, 238 - "En torre")
*   **Fidelidad:** Sumas verticales con llevadas (reagrupando unidades). Tabla posicional "D | U" con código de colores (Rojo/Azul). Fila superior para la "llevada".
*   **Interactividad:** Introducción interactiva paso a paso: primero unidades, anotar llevada, luego decenas.
*   **Cantidad:** 100 ejercicios.

### 6. Cálculo mental: Buscar 10 (Basado en pág. 227)
*   **Fidelidad:** Réplica exacta del método de árbol de Uri (ej: 37 + 5 -> 37 + 3 + 2).
*   **Interactividad:** El niño debe dividir el segundo sumando para llegar a la decena más cercana, y luego sumar el resto de manera guiada.
*   **Cantidad:** 100 ejercicios paramétricos.

### 7. Problemas de dos pasos (Basado en pág. 231-234 - "Magdalenas y pasteles")
*   **Fidelidad:** Problemas reales de sumas o restas secuenciales (Ayer Juan tenía X, horneó Y, vendió Z). Utiliza los mismos referentes (galletas, magdalenas).
*   **Interactividad:** Lectura estructurada con casillas para resolver paso 1, y luego usar el resultado de paso 1 para resolver paso 2.
*   **Cantidad:** 100 problemas combinando sumas y restas con objetos del PDF.

### 8. Repaso Final (Basado en pág. 239-240)
*   **Fidelidad:** Mezcla de todas las mecánicas anteriores, imitando la distribución de las páginas finales de repaso del libro.
*   **Cantidad:** 100 ejercicios que toman muestras aleatorias de los módulos anteriores.

---

## Checklist Pedagógico (Control Anti-Invención)

- [x] **Todo el contenido es de primer grado:** Sumas hasta 99, conceptos visuales.
- [x] **Sin mecánicas fuera de alcance:** No hay multiplicaciones, no hay fracciones, no hay ángulos.
- [x] **Lenguaje adaptado y localizado:** "Decenas", "Unidades", "Arrastra", "Calcula", audio hablado lentamente.
- [x] **Elementos temáticos respetados:** Granja, balancines, pastelería. Se omitieron alienígenas, naves o temas no presentes en el PDF.
- [x] **Retroalimentación inmediata y positiva:** Animaciones de acierto y fallo constructivo ("pop", "inténtalo de nuevo").
- [x] **Inclusividad audiovisual:** Instrucciones leídas en voz alta con Web Speech API para niñas y niños que aún se inician en la lectoescritura, complementadas con código de colores y soporte visual.

**Aprobado por: Revisor Pedagógico AI**

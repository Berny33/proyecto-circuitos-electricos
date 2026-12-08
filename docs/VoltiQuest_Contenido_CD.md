# VoltiQuest — Contenido completo: Circuitos Eléctricos de CD

**Estructura:** 3 unidades · 6 niveles · 6 ejemplos resueltos · 24 ejercicios (12 opción múltiple + 12 numéricos).
Cada nivel sigue el mismo orden: Explicación → Fórmulas → Ejemplo resuelto (con diagrama) → Ejercicios X.1 a X.4 con dificultad creciente.

**Convenciones de los diagramas SVG**
- Flechas **rojas** = sentido de la corriente convencional (de + a −). En fuentes de voltaje: signo **+** (rojo) y **−** (azul) junto a cada terminal; la placa larga es el +.
- Flechas azules punteadas = voltaje medido (la punta apunta al terminal +).
- Los diagramas son autocontenidos (fondo blanco, sin dependencias) y se pueden pegar tal cual en HTML.
- Distractores de opción múltiple = errores típicos (unidades, fórmula invertida, ignorar un elemento).
- Opción correcta distribuida entre letras distintas se puede barajar en el programa; aquí se dejó indicada para revisión.

**Unidades:** Unidad 1 → Niveles 1-2 · Unidad 2 → Niveles 3-4 · Unidad 3 → Niveles 5-6.

## Clave de respuestas (para revisión rápida)

| Ejercicio | Tipo | Respuesta correcta |
|---|---|---|
| 1.1 | MC | B) 9 C |
| 1.2 | Num | 12 V |
| 1.3 | MC | B) 0.56 Ω |
| 1.4 | Num | 360 J |
| 2.1 | MC | B) 54.5 mA |
| 2.2 | Num | 250 Ω |
| 2.3 | MC | B) 0.528 W |
| 2.4 | Num | 9.6 Ω |
| 3.1 | MC | B) 650 Ω |
| 3.2 | Num | 10 Ω |
| 3.3 | MC | B) 3 A |
| 3.4 | Num | 12 V |
| 4.1 | MC | B) 9 V |
| 4.2 | Num | 7.2 mA |
| 4.3 | MC | D) 15 V |
| 4.4 | Num | 2.5 V |
| 5.1 | MC | B) 6 A |
| 5.2 | Num | 13.5 V |
| 5.3 | MC | B) 10 V |
| 5.4 | Num | 1 A |
| 6.1 | MC | B) 3 V |
| 6.2 | Num | 10 V |
| 6.3 | MC | C) 2 A |
| 6.4 | Num | 6 V |

---
### Nivel 1: Voltaje, corriente y resistencia (Unidad 1)
- **Explicación breve:** El **voltaje** (V) es la energía que se entrega por cada coulomb de carga (J/C). La **corriente** (I) es la cantidad de carga que pasa por un punto cada segundo (C/s = A); por convención, la corriente "convencional" sale del terminal **+** de la fuente. La **resistencia** (R) mide qué tanto se opone un material al paso de la corriente: aumenta con la longitud y la resistividad del material, y disminuye con el área de su sección transversal.
- **Fórmulas:**
  * Corriente: **I = Q / t**  (A = C/s)
  * Voltaje: **V = W / Q**  (V = J/C)
  * Energía entregada: **W = V · Q**
  * Resistencia de un conductor: **R = ρ · L / A**  (Ω; ρ en Ω·m, L en m, A en m²)
  * Prefijos: 1 mA = 10⁻³ A · 1 kΩ = 10³ Ω · 1 mm² = 10⁻⁶ m² · 1 min = 60 s
- **Ejemplo resuelto:**
  * **Enunciado:** Una batería mueve 90 C de carga a través de una carga durante 30 s, realizando 1080 J de trabajo. Calcula la corriente I y el voltaje V de la batería.
  * **Diagrama del circuito** (descripción técnica + código SVG): circuito de un solo lazo: batería a la izquierda (terminal + arriba), bloque "Carga" en el alambre superior, flecha roja de corriente convencional de izquierda a derecha por arriba (sale del +). Datos dentro del lazo: Q = 90 C, t = 30 s, W = 1080 J.
    ```svg
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 240" width="420" height="240" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#1f2937">
      <defs>
        <marker id="arrI" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker>
        <marker id="arrK" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f2937"/></marker>
        <marker id="arrB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker>
      </defs>
      <rect width="420" height="240" fill="#ffffff"/>
      <polyline points="80,50 340,50 340,190 80,190 80,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <rect x="58" y="104" width="44" height="32" fill="#ffffff"/>
      <polyline points="80,104 80,114" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <polyline points="80,126 80,136" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <line x1="64" y1="114" x2="96" y2="114" stroke="#1f2937" stroke-width="2"/>
      <line x1="71" y1="126" x2="89" y2="126" stroke="#1f2937" stroke-width="4"/>
      <text x="100" y="112" text-anchor="start" fill="#dc2626" font-size="16" font-weight="bold">+</text>
      <text x="100" y="139" text-anchor="start" fill="#2563eb" font-size="16" font-weight="bold">−</text>
      <text x="54" y="125" text-anchor="end" fill="#1f2937" font-size="14">V = ?</text>
      <rect x="200" y="39" width="60" height="22" fill="#ffffff"/>
      <polyline points="200,50 210,50 215,41 225,59 235,41 245,59 250,50 260,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <text x="230" y="32" text-anchor="middle" fill="#1f2937" font-size="14">Carga</text>
      <line x1="105" y1="50" x2="145" y2="50" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arrI)"/>
      <text x="125" y="34" text-anchor="middle" fill="#dc2626" font-size="14" font-weight="bold">I = ?</text>
      <text x="210" y="118" text-anchor="middle" fill="#1f2937" font-size="14">Q = 90 C en t = 30 s</text>
      <text x="210" y="140" text-anchor="middle" fill="#1f2937" font-size="14">W = 1080 J</text>
    </svg>
    ```
  * **Procedimiento paso a paso y resultado:**
    1. Datos: Q = 90 C, t = 30 s, W = 1080 J.
    2. Corriente: I = Q/t = 90 / 30 = **3 A**.
    3. Voltaje: V = W/Q = 1080 / 90 = **12 V**.
    4. Comprobación: W = V·Q = 12 × 90 = 1080 J ✔.
    5. **Resultado: I = 3 A, V = 12 V.**

#### Ejercicio 1.1 — Opción Múltiple
- **Enunciado:** Por el circuito circula una corriente de 450 mA durante 20 s. ¿Cuánta carga atraviesa cualquier punto del circuito en ese tiempo?
- **Diagrama del circuito:** lazo con batería de 9 V (+ arriba), resistor R = 20 Ω en el alambre superior y flecha de corriente I = 450 mA (sentido horario). Dato adicional: t = 20 s.
  ```svg
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 240" width="420" height="240" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#1f2937">
    <defs>
      <marker id="arrI" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker>
      <marker id="arrK" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f2937"/></marker>
      <marker id="arrB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker>
    </defs>
    <rect width="420" height="240" fill="#ffffff"/>
    <polyline points="80,50 340,50 340,190 80,190 80,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <rect x="58" y="104" width="44" height="32" fill="#ffffff"/>
    <polyline points="80,104 80,114" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="80,126 80,136" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <line x1="64" y1="114" x2="96" y2="114" stroke="#1f2937" stroke-width="2"/>
    <line x1="71" y1="126" x2="89" y2="126" stroke="#1f2937" stroke-width="4"/>
    <text x="100" y="112" text-anchor="start" fill="#dc2626" font-size="16" font-weight="bold">+</text>
    <text x="100" y="139" text-anchor="start" fill="#2563eb" font-size="16" font-weight="bold">−</text>
    <text x="54" y="125" text-anchor="end" fill="#1f2937" font-size="14">9 V</text>
    <rect x="200" y="39" width="60" height="22" fill="#ffffff"/>
    <polyline points="200,50 210,50 215,41 225,59 235,41 245,59 250,50 260,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="230" y="32" text-anchor="middle" fill="#1f2937" font-size="14">R = 20 Ω</text>
    <line x1="105" y1="50" x2="145" y2="50" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arrI)"/>
    <text x="125" y="34" text-anchor="middle" fill="#dc2626" font-size="14" font-weight="bold">I = 450 mA</text>
    <text x="210" y="125" text-anchor="middle" fill="#1f2937" font-size="14">t = 20 s</text>
  </svg>
  ```
- **Opciones / Formato de respuesta:**
  * A) 0.0225 C
  * B) 9 C
  * C) 44.4 C
  * D) 9000 C
- **Respuesta correcta:** **B) 9 C**
- **Pista (opcional):** Convierte primero los mA a A.
- **Por qué es la respuesta correcta (explicación paso a paso):**
  1. Convertir: 450 mA = 0.450 A.
  2. Q = I · t = 0.450 × 20 = **9 C**.
  3. Errores típicos: A) dividir I/t; C) dividir t/I; D) olvidar convertir mA a A (450 × 20 = 9000).

#### Ejercicio 1.2 — Respuesta Numérica
- **Enunciado:** Una fuente realiza 54 J de trabajo para mover 4.5 C de carga a través de la carga. ¿Cuál es el voltaje de la fuente?
- **Diagrama del circuito:** lazo con fuente de voltaje desconocido V = ? (+ arriba), bloque "Carga" y flecha de corriente I. Datos dentro del lazo: Q = 4.5 C, W = 54 J.
  ```svg
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 240" width="420" height="240" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#1f2937">
    <defs>
      <marker id="arrI" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker>
      <marker id="arrK" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f2937"/></marker>
      <marker id="arrB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker>
    </defs>
    <rect width="420" height="240" fill="#ffffff"/>
    <polyline points="80,50 340,50 340,190 80,190 80,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <rect x="58" y="104" width="44" height="32" fill="#ffffff"/>
    <polyline points="80,104 80,114" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="80,126 80,136" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <line x1="64" y1="114" x2="96" y2="114" stroke="#1f2937" stroke-width="2"/>
    <line x1="71" y1="126" x2="89" y2="126" stroke="#1f2937" stroke-width="4"/>
    <text x="100" y="112" text-anchor="start" fill="#dc2626" font-size="16" font-weight="bold">+</text>
    <text x="100" y="139" text-anchor="start" fill="#2563eb" font-size="16" font-weight="bold">−</text>
    <text x="54" y="125" text-anchor="end" fill="#1f2937" font-size="14">V = ?</text>
    <rect x="200" y="39" width="60" height="22" fill="#ffffff"/>
    <polyline points="200,50 210,50 215,41 225,59 235,41 245,59 250,50 260,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="230" y="32" text-anchor="middle" fill="#1f2937" font-size="14">Carga</text>
    <line x1="105" y1="50" x2="145" y2="50" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arrI)"/>
    <text x="125" y="34" text-anchor="middle" fill="#dc2626" font-size="14" font-weight="bold">I</text>
    <text x="210" y="118" text-anchor="middle" fill="#1f2937" font-size="14">Q = 4.5 C movidos</text>
    <text x="210" y="140" text-anchor="middle" fill="#1f2937" font-size="14">W = 54 J realizados</text>
  </svg>
  ```
- **Opciones / Formato de respuesta:**
  * Respuesta numérica en **V**. Tolerancia aceptada: **±0.01 V**.
- **Respuesta correcta:** **12 V**
- **Pista (opcional):** Voltaje = energía entre carga.
- **Por qué es la respuesta correcta (explicación paso a paso):**
  1. V = W / Q.
  2. V = 54 / 4.5 = **12 V** (división exacta).

#### Ejercicio 1.3 — Opción Múltiple
- **Enunciado:** Un cable de cobre (ρ = 1.68×10⁻⁸ Ω·m) mide 50 m de largo y tiene una sección transversal de 1.5 mm². ¿Cuál es su resistencia?
- **Diagrama del circuito:** conductor cilíndrico recto de cobre; longitud L = 50 m (cota con flechas en ambos extremos), área de la sección transversal A = 1.5 mm² en el extremo derecho y ρ = 1.68×10⁻⁸ Ω·m.
  ```svg
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 215" width="440" height="215" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#1f2937">
    <defs>
      <marker id="arrI" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker>
      <marker id="arrK" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f2937"/></marker>
      <marker id="arrB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker>
    </defs>
    <rect width="440" height="215" fill="#ffffff"/>
    <rect x="60" y="70" width="300" height="50" fill="#fcd9a0" stroke="#1f2937" stroke-width="2"/>
    <ellipse cx="360" cy="95" rx="14" ry="25" fill="#e5a74a" stroke="#1f2937" stroke-width="2"/>
    <polyline points="360,54 360,68" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="360" y="48" text-anchor="middle" fill="#1f2937" font-size="14">A = 1.5 mm²</text>
    <text x="190" y="52" text-anchor="middle" fill="#1f2937" font-size="14">Cobre: ρ = 1.68×10⁻⁸ Ω·m</text>
    <line x1="60" y1="148" x2="360" y2="148" stroke="#1f2937" stroke-width="2" marker-start="url(#arrK)" marker-end="url(#arrK)"/>
    <text x="210" y="170" text-anchor="middle" fill="#1f2937" font-size="14">L = 50 m</text>
    <text x="210" y="200" text-anchor="middle" fill="#1f2937" font-size="12">Conductor cilíndrico recto (sección uniforme)</text>
  </svg>
  ```
- **Opciones / Formato de respuesta:**
  * A) 0.056 Ω
  * B) 0.56 Ω
  * C) 5.6 Ω
  * D) 560 Ω
- **Respuesta correcta:** **B) 0.56 Ω**
- **Pista (opcional):** 1 mm² = 10⁻⁶ m², no 10⁻³ m².
- **Por qué es la respuesta correcta (explicación paso a paso):**
  1. Convertir el área: 1.5 mm² = 1.5×10⁻⁶ m².
  2. R = ρL/A = (1.68×10⁻⁸ × 50) / (1.5×10⁻⁶) = (8.4×10⁻⁷) / (1.5×10⁻⁶).
  3. R = **0.56 Ω** (exacto).
  4. Las otras opciones son errores de potencias de 10 al convertir unidades.

#### Ejercicio 1.4 — Respuesta Numérica
- **Enunciado:** Una batería de 6 V alimenta un resistor de 12 Ω durante 2 minutos. ¿Cuánta energía entrega la batería en ese tiempo?
- **Diagrama del circuito:** lazo con batería de 6 V (+ arriba), resistor R = 12 Ω y flecha I = 0.5 A. Dato: t = 2 min.
  ```svg
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 240" width="420" height="240" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#1f2937">
    <defs>
      <marker id="arrI" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker>
      <marker id="arrK" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f2937"/></marker>
      <marker id="arrB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker>
    </defs>
    <rect width="420" height="240" fill="#ffffff"/>
    <polyline points="80,50 340,50 340,190 80,190 80,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <rect x="58" y="104" width="44" height="32" fill="#ffffff"/>
    <polyline points="80,104 80,114" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="80,126 80,136" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <line x1="64" y1="114" x2="96" y2="114" stroke="#1f2937" stroke-width="2"/>
    <line x1="71" y1="126" x2="89" y2="126" stroke="#1f2937" stroke-width="4"/>
    <text x="100" y="112" text-anchor="start" fill="#dc2626" font-size="16" font-weight="bold">+</text>
    <text x="100" y="139" text-anchor="start" fill="#2563eb" font-size="16" font-weight="bold">−</text>
    <text x="54" y="125" text-anchor="end" fill="#1f2937" font-size="14">6 V</text>
    <rect x="200" y="39" width="60" height="22" fill="#ffffff"/>
    <polyline points="200,50 210,50 215,41 225,59 235,41 245,59 250,50 260,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="230" y="32" text-anchor="middle" fill="#1f2937" font-size="14">R = 12 Ω</text>
    <line x1="105" y1="50" x2="145" y2="50" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arrI)"/>
    <text x="125" y="34" text-anchor="middle" fill="#dc2626" font-size="14" font-weight="bold">I = 0.5 A</text>
    <text x="210" y="125" text-anchor="middle" fill="#1f2937" font-size="14">t = 2 min</text>
  </svg>
  ```
- **Opciones / Formato de respuesta:**
  * Respuesta numérica en **J (joules)**. Tolerancia aceptada: **±1 J**. (única pregunta del nivel cuya unidad es energía).
- **Respuesta correcta:** **360 J**
- **Pista (opcional):** Primero calcula la carga Q = I·t con t en segundos.
- **Por qué es la respuesta correcta (explicación paso a paso):**
  1. Convertir: t = 2 min = 120 s.
  2. Carga: Q = I·t = 0.5 × 120 = 60 C.
  3. Energía: W = V·Q = 6 × 60 = **360 J**.
  4. Comprobación: P = V·I = 3 W; W = P·t = 3 × 120 = 360 J ✔.

---
### Nivel 2: Ley de Ohm y potencia (Unidad 1)
- **Explicación breve:** La **Ley de Ohm** dice que en un resistor la corriente es proporcional al voltaje aplicado e inversamente proporcional a su resistencia. La **potencia** es la rapidez con la que se transforma energía eléctrica (en un resistor, en calor): se mide en watts (1 W = 1 J/s). Combinando ambas leyes se obtienen tres formas equivalentes de calcular potencia.
- **Fórmulas:**
  * **V = I · R**   ·   **I = V / R**   ·   **R = V / I**
  * Potencia: **P = V · I = I² · R = V² / R**  (W)
  * Energía: **W = P · t**  (J, con t en s)
  * Prefijos: 1 mA = 10⁻³ A · 1 kΩ = 10³ Ω
- **Ejemplo resuelto:**
  * **Enunciado:** Una batería de 24 V se conecta a un resistor de 8 Ω. Calcula la corriente y la potencia que disipa el resistor.
  * **Diagrama del circuito** (descripción técnica + código SVG): lazo simple: batería de 24 V (+ arriba), resistor R = 8 Ω en el alambre superior, flecha roja I = ? sentido horario.
    ```svg
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 240" width="420" height="240" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#1f2937">
      <defs>
        <marker id="arrI" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker>
        <marker id="arrK" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f2937"/></marker>
        <marker id="arrB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker>
      </defs>
      <rect width="420" height="240" fill="#ffffff"/>
      <polyline points="80,50 340,50 340,190 80,190 80,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <rect x="58" y="104" width="44" height="32" fill="#ffffff"/>
      <polyline points="80,104 80,114" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <polyline points="80,126 80,136" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <line x1="64" y1="114" x2="96" y2="114" stroke="#1f2937" stroke-width="2"/>
      <line x1="71" y1="126" x2="89" y2="126" stroke="#1f2937" stroke-width="4"/>
      <text x="100" y="112" text-anchor="start" fill="#dc2626" font-size="16" font-weight="bold">+</text>
      <text x="100" y="139" text-anchor="start" fill="#2563eb" font-size="16" font-weight="bold">−</text>
      <text x="54" y="125" text-anchor="end" fill="#1f2937" font-size="14">24 V</text>
      <rect x="200" y="39" width="60" height="22" fill="#ffffff"/>
      <polyline points="200,50 210,50 215,41 225,59 235,41 245,59 250,50 260,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <text x="230" y="32" text-anchor="middle" fill="#1f2937" font-size="14">R = 8 Ω</text>
      <line x1="105" y1="50" x2="145" y2="50" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arrI)"/>
      <text x="125" y="34" text-anchor="middle" fill="#dc2626" font-size="14" font-weight="bold">I = ?</text>
    </svg>
    ```
  * **Procedimiento paso a paso y resultado:**
    1. Corriente: I = V/R = 24 / 8 = **3 A**.
    2. Potencia: P = V·I = 24 × 3 = **72 W**.
    3. Comprobación con otras fórmulas: I²R = 3² × 8 = 72 W ✔; V²/R = 576 / 8 = 72 W ✔.
    4. **Resultado: I = 3 A, P = 72 W.**

#### Ejercicio 2.1 — Opción Múltiple
- **Enunciado:** ¿Qué corriente circula por el resistor de 220 Ω conectado a la fuente de 12 V?
- **Diagrama del circuito:** lazo con fuente de 12 V (+ arriba), resistor R = 220 Ω y flecha I = ?.
  ```svg
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 240" width="420" height="240" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#1f2937">
    <defs>
      <marker id="arrI" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker>
      <marker id="arrK" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f2937"/></marker>
      <marker id="arrB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker>
    </defs>
    <rect width="420" height="240" fill="#ffffff"/>
    <polyline points="80,50 340,50 340,190 80,190 80,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <rect x="58" y="104" width="44" height="32" fill="#ffffff"/>
    <polyline points="80,104 80,114" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="80,126 80,136" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <line x1="64" y1="114" x2="96" y2="114" stroke="#1f2937" stroke-width="2"/>
    <line x1="71" y1="126" x2="89" y2="126" stroke="#1f2937" stroke-width="4"/>
    <text x="100" y="112" text-anchor="start" fill="#dc2626" font-size="16" font-weight="bold">+</text>
    <text x="100" y="139" text-anchor="start" fill="#2563eb" font-size="16" font-weight="bold">−</text>
    <text x="54" y="125" text-anchor="end" fill="#1f2937" font-size="14">12 V</text>
    <rect x="200" y="39" width="60" height="22" fill="#ffffff"/>
    <polyline points="200,50 210,50 215,41 225,59 235,41 245,59 250,50 260,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="230" y="32" text-anchor="middle" fill="#1f2937" font-size="14">R = 220 Ω</text>
    <line x1="105" y1="50" x2="145" y2="50" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arrI)"/>
    <text x="125" y="34" text-anchor="middle" fill="#dc2626" font-size="14" font-weight="bold">I = ?</text>
  </svg>
  ```
- **Opciones / Formato de respuesta:**
  * A) 0.545 A
  * B) 54.5 mA
  * C) 18.3 A
  * D) 2.64 kA
- **Respuesta correcta:** **B) 54.5 mA**  (valor exacto 54.5454… mA, redondeado a 0.1 mA)
- **Pista (opcional):** I = V/R, no R/V.
- **Por qué es la respuesta correcta (explicación paso a paso):**
  1. I = V/R = 12 / 220 = 0.054545… A.
  2. Redondeo: 0.0545 A = **54.5 mA**.
  3. Errores: A) coma mal colocada; C) R/V = 18.3; D) V·R = 2640.

#### Ejercicio 2.2 — Respuesta Numérica
- **Enunciado:** Con 5 V aplicados, el resistor conduce 20 mA. ¿Cuál es su resistencia?
- **Diagrama del circuito:** lazo con fuente de 5 V (+ arriba), resistor R = ? y flecha I = 20 mA.
  ```svg
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 240" width="420" height="240" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#1f2937">
    <defs>
      <marker id="arrI" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker>
      <marker id="arrK" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f2937"/></marker>
      <marker id="arrB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker>
    </defs>
    <rect width="420" height="240" fill="#ffffff"/>
    <polyline points="80,50 340,50 340,190 80,190 80,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <rect x="58" y="104" width="44" height="32" fill="#ffffff"/>
    <polyline points="80,104 80,114" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="80,126 80,136" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <line x1="64" y1="114" x2="96" y2="114" stroke="#1f2937" stroke-width="2"/>
    <line x1="71" y1="126" x2="89" y2="126" stroke="#1f2937" stroke-width="4"/>
    <text x="100" y="112" text-anchor="start" fill="#dc2626" font-size="16" font-weight="bold">+</text>
    <text x="100" y="139" text-anchor="start" fill="#2563eb" font-size="16" font-weight="bold">−</text>
    <text x="54" y="125" text-anchor="end" fill="#1f2937" font-size="14">5 V</text>
    <rect x="200" y="39" width="60" height="22" fill="#ffffff"/>
    <polyline points="200,50 210,50 215,41 225,59 235,41 245,59 250,50 260,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="230" y="32" text-anchor="middle" fill="#1f2937" font-size="14">R = ?</text>
    <line x1="105" y1="50" x2="145" y2="50" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arrI)"/>
    <text x="125" y="34" text-anchor="middle" fill="#dc2626" font-size="14" font-weight="bold">I = 20 mA</text>
  </svg>
  ```
- **Opciones / Formato de respuesta:**
  * Respuesta numérica en **Ω**. Tolerancia aceptada: **±1 Ω**.
- **Respuesta correcta:** **250 Ω**
- **Pista (opcional):** Convierte 20 mA a amperes.
- **Por qué es la respuesta correcta (explicación paso a paso):**
  1. 20 mA = 0.020 A.
  2. R = V/I = 5 / 0.020 = **250 Ω** (exacto).

#### Ejercicio 2.3 — Opción Múltiple
- **Enunciado:** Un resistor de 330 Ω conduce 40 mA. ¿Qué potencia disipa?
- **Diagrama del circuito:** lazo con una fuente (sin valor, no hace falta), resistor R = 330 Ω y flecha I = 40 mA.
  ```svg
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 240" width="420" height="240" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#1f2937">
    <defs>
      <marker id="arrI" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker>
      <marker id="arrK" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f2937"/></marker>
      <marker id="arrB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker>
    </defs>
    <rect width="420" height="240" fill="#ffffff"/>
    <polyline points="80,50 340,50 340,190 80,190 80,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <rect x="58" y="104" width="44" height="32" fill="#ffffff"/>
    <polyline points="80,104 80,114" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="80,126 80,136" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <line x1="64" y1="114" x2="96" y2="114" stroke="#1f2937" stroke-width="2"/>
    <line x1="71" y1="126" x2="89" y2="126" stroke="#1f2937" stroke-width="4"/>
    <text x="100" y="112" text-anchor="start" fill="#dc2626" font-size="16" font-weight="bold">+</text>
    <text x="100" y="139" text-anchor="start" fill="#2563eb" font-size="16" font-weight="bold">−</text>
    <text x="54" y="125" text-anchor="end" fill="#1f2937" font-size="14">Fuente</text>
    <rect x="200" y="39" width="60" height="22" fill="#ffffff"/>
    <polyline points="200,50 210,50 215,41 225,59 235,41 245,59 250,50 260,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="230" y="32" text-anchor="middle" fill="#1f2937" font-size="14">R = 330 Ω</text>
    <line x1="105" y1="50" x2="145" y2="50" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arrI)"/>
    <text x="125" y="34" text-anchor="middle" fill="#dc2626" font-size="14" font-weight="bold">I = 40 mA</text>
  </svg>
  ```
- **Opciones / Formato de respuesta:**
  * A) 13.2 W
  * B) 0.528 W
  * C) 0.0528 W
  * D) 528 W
- **Respuesta correcta:** **B) 0.528 W**
- **Pista (opcional):** Usa P = I²·R con I en amperes.
- **Por qué es la respuesta correcta (explicación paso a paso):**
  1. I = 40 mA = 0.04 A.
  2. P = I²R = (0.04)² × 330 = 0.0016 × 330 = **0.528 W**.
  3. Comprobación: V = IR = 13.2 V; P = VI = 13.2 × 0.04 = 0.528 W ✔.
  4. A) 13.2 es el voltaje (no la potencia).

#### Ejercicio 2.4 — Respuesta Numérica
- **Enunciado:** Un calentador de 1500 W funciona a 120 V. ¿Cuál es su resistencia?
- **Diagrama del circuito:** lazo con fuente de 120 V (+ arriba), resistor "Calentador" R = ? con P = 1500 W.
  ```svg
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 240" width="420" height="240" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#1f2937">
    <defs>
      <marker id="arrI" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker>
      <marker id="arrK" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f2937"/></marker>
      <marker id="arrB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker>
    </defs>
    <rect width="420" height="240" fill="#ffffff"/>
    <polyline points="80,50 340,50 340,190 80,190 80,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <rect x="58" y="104" width="44" height="32" fill="#ffffff"/>
    <polyline points="80,104 80,114" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="80,126 80,136" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <line x1="64" y1="114" x2="96" y2="114" stroke="#1f2937" stroke-width="2"/>
    <line x1="71" y1="126" x2="89" y2="126" stroke="#1f2937" stroke-width="4"/>
    <text x="100" y="112" text-anchor="start" fill="#dc2626" font-size="16" font-weight="bold">+</text>
    <text x="100" y="139" text-anchor="start" fill="#2563eb" font-size="16" font-weight="bold">−</text>
    <text x="54" y="125" text-anchor="end" fill="#1f2937" font-size="14">120 V</text>
    <rect x="200" y="39" width="60" height="22" fill="#ffffff"/>
    <polyline points="200,50 210,50 215,41 225,59 235,41 245,59 250,50 260,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="230" y="32" text-anchor="middle" fill="#1f2937" font-size="14">R = ?</text>
    <line x1="105" y1="50" x2="145" y2="50" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arrI)"/>
    <text x="125" y="34" text-anchor="middle" fill="#dc2626" font-size="14" font-weight="bold">I</text>
    <text x="210" y="125" text-anchor="middle" fill="#1f2937" font-size="14">Calentador: P = 1500 W</text>
  </svg>
  ```
- **Opciones / Formato de respuesta:**
  * Respuesta numérica en **Ω**. Tolerancia aceptada: **±0.05 Ω**.
- **Respuesta correcta:** **9.6 Ω**
- **Pista (opcional):** Usa R = V²/P.
- **Por qué es la respuesta correcta (explicación paso a paso):**
  1. R = V²/P = 120² / 1500 = 14400 / 1500 = **9.6 Ω**.
  2. Comprobación: I = P/V = 12.5 A; I²R = 156.25 × 9.6 = 1500 W ✔.

---
### Nivel 3: Serie y paralelo (Unidad 2)
- **Explicación breve:** En **serie** los elementos comparten un único camino: misma corriente en todos, los voltajes se suman y las resistencias se suman. En **paralelo** los elementos comparten los mismos dos nodos: mismo voltaje en todos, las corrientes se suman y la resistencia equivalente es siempre menor que la menor de las ramas. En circuitos mixtos se reduce paso a paso y luego se "regresa" calculando corrientes y voltajes.
- **Fórmulas:**
  * Serie: **R_eq = R₁ + R₂ + … + Rₙ**
  * Paralelo: **1/R_eq = 1/R₁ + 1/R₂ + … + 1/Rₙ**
  * Dos resistores en paralelo: **R_eq = R₁·R₂ / (R₁ + R₂)**
  * N resistores iguales en paralelo: **R_eq = R / N**
- **Ejemplo resuelto:**
  * **Enunciado:** Una fuente de 24 V alimenta a R₁ = 4 Ω en serie con el paralelo de R₂ = 6 Ω y R₃ = 12 Ω. Calcula la resistencia equivalente, la corriente total, el voltaje en el paralelo y las corrientes por R₂ y R₃.
  * **Diagrama del circuito** (descripción técnica + código SVG): batería de 24 V a la izquierda (+ arriba); R₁ = 4 Ω en el alambre superior; después del nodo superior, R₂ = 6 Ω y R₃ = 12 Ω en ramas verticales en paralelo hasta el nodo inferior que regresa a la batería. Flecha roja I = corriente total.
    ```svg
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 240" width="440" height="240" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#1f2937">
      <defs>
        <marker id="arrI" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker>
        <marker id="arrK" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f2937"/></marker>
        <marker id="arrB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker>
      </defs>
      <rect width="440" height="240" fill="#ffffff"/>
      <polyline points="80,50 340,50 340,190 80,190 80,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <polyline points="260,50 260,190" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="260" cy="50" r="4" fill="#1f2937"/>
      <circle cx="260" cy="190" r="4" fill="#1f2937"/>
      <rect x="58" y="104" width="44" height="32" fill="#ffffff"/>
      <polyline points="80,104 80,114" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <polyline points="80,126 80,136" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <line x1="64" y1="114" x2="96" y2="114" stroke="#1f2937" stroke-width="2"/>
      <line x1="71" y1="126" x2="89" y2="126" stroke="#1f2937" stroke-width="4"/>
      <text x="100" y="112" text-anchor="start" fill="#dc2626" font-size="16" font-weight="bold">+</text>
      <text x="100" y="139" text-anchor="start" fill="#2563eb" font-size="16" font-weight="bold">−</text>
      <text x="54" y="125" text-anchor="end" fill="#1f2937" font-size="14">24 V</text>
      <rect x="160" y="39" width="60" height="22" fill="#ffffff"/>
      <polyline points="160,50 170,50 175,41 185,59 195,41 205,59 210,50 220,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <text x="190" y="32" text-anchor="middle" fill="#1f2937" font-size="14">R₁ = 4 Ω</text>
      <rect x="249" y="90" width="22" height="60" fill="#ffffff"/>
      <polyline points="260,90 260,100 251,105 269,115 251,125 269,135 260,140 260,150" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <text x="240" y="125" text-anchor="end" fill="#1f2937" font-size="14">R₂ = 6 Ω</text>
      <rect x="329" y="90" width="22" height="60" fill="#ffffff"/>
      <polyline points="340,90 340,100 331,105 349,115 331,125 349,135 340,140 340,150" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <text x="360" y="125" text-anchor="start" fill="#1f2937" font-size="14">R₃ = 12 Ω</text>
      <line x1="105" y1="50" x2="145" y2="50" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arrI)"/>
      <text x="125" y="34" text-anchor="middle" fill="#dc2626" font-size="14" font-weight="bold">I</text>
    </svg>
    ```
  * **Procedimiento paso a paso y resultado:**
    1. Paralelo: R₂₃ = (6·12)/(6+12) = 72/18 = **4 Ω**.
    2. Equivalente: R_eq = R₁ + R₂₃ = 4 + 4 = **8 Ω**.
    3. Corriente total: I = V/R_eq = 24/8 = **3 A**.
    4. Voltaje en el paralelo: V₂₃ = I·R₂₃ = 3 × 4 = **12 V**.
    5. Corrientes: I₂ = 12/6 = **2 A**, I₃ = 12/12 = **1 A**.
    6. Comprobación: I₂ + I₃ = 3 A = I ✔; V_R1 + V₂₃ = 12 + 12 = 24 V ✔.

#### Ejercicio 3.1 — Opción Múltiple
- **Enunciado:** ¿Cuál es la resistencia equivalente R_AB de tres resistores en serie de 100 Ω, 220 Ω y 330 Ω?
- **Diagrama del circuito:** tres resistores en serie en el alambre entre las terminales A (izquierda) y B (derecha): R₁ = 100 Ω, R₂ = 220 Ω, R₃ = 330 Ω.
  ```svg
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 175" width="420" height="175" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#1f2937">
    <defs>
      <marker id="arrI" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker>
      <marker id="arrK" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f2937"/></marker>
      <marker id="arrB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker>
    </defs>
    <rect width="420" height="175" fill="#ffffff"/>
    <polyline points="40,100 380,100" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="40" cy="100" r="4" fill="#ffffff" stroke="#1f2937" stroke-width="2"/>
    <circle cx="380" cy="100" r="4" fill="#ffffff" stroke="#1f2937" stroke-width="2"/>
    <text x="40" y="82" text-anchor="middle" fill="#1f2937" font-size="14">A</text>
    <text x="380" y="82" text-anchor="middle" fill="#1f2937" font-size="14">B</text>
    <rect x="80" y="89" width="60" height="22" fill="#ffffff"/>
    <polyline points="80,100 90,100 95,91 105,109 115,91 125,109 130,100 140,100" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="110" y="82" text-anchor="middle" fill="#1f2937" font-size="14">R₁ = 100 Ω</text>
    <rect x="180" y="89" width="60" height="22" fill="#ffffff"/>
    <polyline points="180,100 190,100 195,91 205,109 215,91 225,109 230,100 240,100" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="210" y="82" text-anchor="middle" fill="#1f2937" font-size="14">R₂ = 220 Ω</text>
    <rect x="280" y="89" width="60" height="22" fill="#ffffff"/>
    <polyline points="280,100 290,100 295,91 305,109 315,91 325,109 330,100 340,100" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="310" y="82" text-anchor="middle" fill="#1f2937" font-size="14">R₃ = 330 Ω</text>
    <text x="210" y="160" text-anchor="middle" fill="#1f2937" font-size="13">Terminales abiertos A y B: calcula R_AB</text>
  </svg>
  ```
- **Opciones / Formato de respuesta:**
  * A) 56.9 Ω
  * B) 650 Ω
  * C) 550 Ω
  * D) 6.5 kΩ
- **Respuesta correcta:** **B) 650 Ω**
- **Pista (opcional):** En serie, simplemente se suman.
- **Por qué es la respuesta correcta (explicación paso a paso):**
  1. R_AB = 100 + 220 + 330 = **650 Ω**.
  2. A) es el resultado de (erróneamente) tratarlos en paralelo; C) omite R₁; D) error de potencia de 10.

#### Ejercicio 3.2 — Respuesta Numérica
- **Enunciado:** Calcula la resistencia equivalente R_AB de tres resistores en paralelo: 30 Ω, 20 Ω y 60 Ω.
- **Diagrama del circuito:** tres ramas horizontales en paralelo entre dos rieles verticales, con terminales A (izquierda) y B (derecha): R₁ = 30 Ω, R₂ = 20 Ω, R₃ = 60 Ω.
  ```svg
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 190" width="420" height="190" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#1f2937">
    <defs>
      <marker id="arrI" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker>
      <marker id="arrK" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f2937"/></marker>
      <marker id="arrB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker>
    </defs>
    <rect width="420" height="190" fill="#ffffff"/>
    <polyline points="100,50 100,150" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="320,50 320,150" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="40,100 100,100" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="320,100 380,100" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="100,50 320,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="100,100 320,100" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="100,150 320,150" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="100" cy="100" r="4" fill="#1f2937"/>
    <circle cx="320" cy="100" r="4" fill="#1f2937"/>
    <circle cx="40" cy="100" r="4" fill="#ffffff" stroke="#1f2937" stroke-width="2"/>
    <circle cx="380" cy="100" r="4" fill="#ffffff" stroke="#1f2937" stroke-width="2"/>
    <text x="40" y="84" text-anchor="middle" fill="#1f2937" font-size="14">A</text>
    <text x="380" y="84" text-anchor="middle" fill="#1f2937" font-size="14">B</text>
    <rect x="180" y="39" width="60" height="22" fill="#ffffff"/>
    <polyline points="180,50 190,50 195,41 205,59 215,41 225,59 230,50 240,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="210" y="32" text-anchor="middle" fill="#1f2937" font-size="14">R₁ = 30 Ω</text>
    <rect x="180" y="89" width="60" height="22" fill="#ffffff"/>
    <polyline points="180,100 190,100 195,91 205,109 215,91 225,109 230,100 240,100" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="210" y="82" text-anchor="middle" fill="#1f2937" font-size="14">R₂ = 20 Ω</text>
    <rect x="180" y="139" width="60" height="22" fill="#ffffff"/>
    <polyline points="180,150 190,150 195,141 205,159 215,141 225,159 230,150 240,150" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="210" y="132" text-anchor="middle" fill="#1f2937" font-size="14">R₃ = 60 Ω</text>
  </svg>
  ```
- **Opciones / Formato de respuesta:**
  * Respuesta numérica en **Ω**. Tolerancia aceptada: **±0.01 Ω**.
- **Respuesta correcta:** **10 Ω**
- **Pista (opcional):** Suma los inversos con denominador común 60.
- **Por qué es la respuesta correcta (explicación paso a paso):**
  1. 1/R = 1/30 + 1/20 + 1/60 = 2/60 + 3/60 + 1/60 = 6/60 = 1/10.
  2. R_AB = **10 Ω** (exacto).
  3. Es menor que la menor rama (20 Ω) ✔.

#### Ejercicio 3.3 — Opción Múltiple
- **Enunciado:** En el circuito, ¿qué corriente circula por el resistor R₃ de 3 Ω?
- **Diagrama del circuito:** batería de 18 V (+ arriba); R₁ = 2 Ω en serie en el alambre superior; después, R₂ = 6 Ω y R₃ = 3 Ω en paralelo.
  ```svg
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 240" width="440" height="240" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#1f2937">
    <defs>
      <marker id="arrI" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker>
      <marker id="arrK" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f2937"/></marker>
      <marker id="arrB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker>
    </defs>
    <rect width="440" height="240" fill="#ffffff"/>
    <polyline points="80,50 340,50 340,190 80,190 80,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="260,50 260,190" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="260" cy="50" r="4" fill="#1f2937"/>
    <circle cx="260" cy="190" r="4" fill="#1f2937"/>
    <rect x="58" y="104" width="44" height="32" fill="#ffffff"/>
    <polyline points="80,104 80,114" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="80,126 80,136" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <line x1="64" y1="114" x2="96" y2="114" stroke="#1f2937" stroke-width="2"/>
    <line x1="71" y1="126" x2="89" y2="126" stroke="#1f2937" stroke-width="4"/>
    <text x="100" y="112" text-anchor="start" fill="#dc2626" font-size="16" font-weight="bold">+</text>
    <text x="100" y="139" text-anchor="start" fill="#2563eb" font-size="16" font-weight="bold">−</text>
    <text x="54" y="125" text-anchor="end" fill="#1f2937" font-size="14">18 V</text>
    <rect x="160" y="39" width="60" height="22" fill="#ffffff"/>
    <polyline points="160,50 170,50 175,41 185,59 195,41 205,59 210,50 220,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="190" y="32" text-anchor="middle" fill="#1f2937" font-size="14">R₁ = 2 Ω</text>
    <rect x="249" y="90" width="22" height="60" fill="#ffffff"/>
    <polyline points="260,90 260,100 251,105 269,115 251,125 269,135 260,140 260,150" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="240" y="125" text-anchor="end" fill="#1f2937" font-size="14">R₂ = 6 Ω</text>
    <rect x="329" y="90" width="22" height="60" fill="#ffffff"/>
    <polyline points="340,90 340,100 331,105 349,115 331,125 349,135 340,140 340,150" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="360" y="125" text-anchor="start" fill="#1f2937" font-size="14">R₃ = 3 Ω</text>
    <line x1="105" y1="50" x2="145" y2="50" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arrI)"/>
    <text x="125" y="34" text-anchor="middle" fill="#dc2626" font-size="14" font-weight="bold">I</text>
  </svg>
  ```
- **Opciones / Formato de respuesta:**
  * A) 1.5 A
  * B) 3 A
  * C) 4.5 A
  * D) 6 A
- **Respuesta correcta:** **B) 3 A**
- **Pista (opcional):** Primero la corriente total, luego el voltaje en el paralelo.
- **Por qué es la respuesta correcta (explicación paso a paso):**
  1. R₂₃ = (6·3)/(6+3) = 2 Ω; R_eq = 2 + 2 = 4 Ω.
  2. I_total = 18/4 = 4.5 A.
  3. V₂₃ = 4.5 × 2 = 9 V.
  4. I₃ = 9/3 = **3 A** (e I₂ = 9/6 = 1.5 A; 1.5 + 3 = 4.5 ✔).
  5. C) es la corriente total; D) sería 18/3 ignorando R₁.

#### Ejercicio 3.4 — Respuesta Numérica
- **Enunciado:** ¿Cuál es el voltaje en el grupo en paralelo formado por R₂ y R₃?
- **Diagrama del circuito:** batería de 30 V (+ arriba); R₁ = 10 Ω en el alambre superior; R₂ = 20 Ω y R₃ = 30 Ω en paralelo; R₄ = 8 Ω en el alambre inferior, en serie. El voltaje pedido V se mide entre los nodos superior e inferior del paralelo.
  ```svg
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 240" width="440" height="240" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#1f2937">
    <defs>
      <marker id="arrI" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker>
      <marker id="arrK" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f2937"/></marker>
      <marker id="arrB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker>
    </defs>
    <rect width="440" height="240" fill="#ffffff"/>
    <polyline points="80,50 340,50 340,190 80,190 80,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="260,50 260,190" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="260" cy="50" r="4" fill="#1f2937"/>
    <circle cx="260" cy="190" r="4" fill="#1f2937"/>
    <rect x="58" y="104" width="44" height="32" fill="#ffffff"/>
    <polyline points="80,104 80,114" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="80,126 80,136" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <line x1="64" y1="114" x2="96" y2="114" stroke="#1f2937" stroke-width="2"/>
    <line x1="71" y1="126" x2="89" y2="126" stroke="#1f2937" stroke-width="4"/>
    <text x="100" y="112" text-anchor="start" fill="#dc2626" font-size="16" font-weight="bold">+</text>
    <text x="100" y="139" text-anchor="start" fill="#2563eb" font-size="16" font-weight="bold">−</text>
    <text x="54" y="125" text-anchor="end" fill="#1f2937" font-size="14">30 V</text>
    <rect x="160" y="39" width="60" height="22" fill="#ffffff"/>
    <polyline points="160,50 170,50 175,41 185,59 195,41 205,59 210,50 220,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="190" y="32" text-anchor="middle" fill="#1f2937" font-size="14">R₁ = 10 Ω</text>
    <rect x="249" y="90" width="22" height="60" fill="#ffffff"/>
    <polyline points="260,90 260,100 251,105 269,115 251,125 269,135 260,140 260,150" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="240" y="125" text-anchor="end" fill="#1f2937" font-size="14">R₂ = 20 Ω</text>
    <rect x="329" y="90" width="22" height="60" fill="#ffffff"/>
    <polyline points="340,90 340,100 331,105 349,115 331,125 349,135 340,140 340,150" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="360" y="125" text-anchor="start" fill="#1f2937" font-size="14">R₃ = 30 Ω</text>
    <rect x="160" y="179" width="60" height="22" fill="#ffffff"/>
    <polyline points="160,190 170,190 175,181 185,199 195,181 205,199 210,190 220,190" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="190" y="222" text-anchor="middle" fill="#1f2937" font-size="14">R₄ = 8 Ω</text>
    <line x1="300" y1="152" x2="300" y2="84" stroke="#2563eb" stroke-width="2" stroke-dasharray="5,3" marker-end="url(#arrB)"/>
    <text x="300" y="78" text-anchor="middle" fill="#dc2626" font-size="16" font-weight="bold">+</text>
    <text x="300" y="168" text-anchor="middle" fill="#2563eb" font-size="16" font-weight="bold">−</text>
    <text x="290" y="123" text-anchor="end" fill="#2563eb" font-size="14" font-weight="bold"></text>
    <text x="300" y="38" text-anchor="middle" fill="#2563eb" font-size="14" font-weight="bold">V = ?</text>
  </svg>
  ```
- **Opciones / Formato de respuesta:**
  * Respuesta numérica en **V**. Tolerancia aceptada: **±0.01 V**.
- **Respuesta correcta:** **12 V**
- **Pista (opcional):** Reduce el paralelo, suma todo en serie y calcula I.
- **Por qué es la respuesta correcta (explicación paso a paso):**
  1. R₂₃ = (20·30)/(20+30) = 600/50 = 12 Ω.
  2. R_eq = 10 + 12 + 8 = 30 Ω.
  3. I = 30/30 = 1 A (misma corriente en la serie).
  4. V₂₃ = I·R₂₃ = 1 × 12 = **12 V**.
  5. Comprobación: 10 V + 12 V + 8 V = 30 V ✔.

---
### Nivel 4: Divisores de voltaje y corriente (Unidad 2)
- **Explicación breve:** Un **divisor de voltaje** reparte el voltaje de una fuente entre resistores en serie en proporción a cada resistencia (más resistencia → más voltaje). Un **divisor de corriente** reparte la corriente total entre ramas en paralelo: **la rama con menos resistencia recibe más corriente**. Atención: en el divisor de corriente de dos ramas, la corriente de una rama usa en el numerador la resistencia de la OTRA rama.
- **Fórmulas:**
  * Divisor de voltaje: **Vₓ = V_s · Rₓ / (R₁ + R₂ + … + Rₙ)**
  * Divisor de corriente (2 ramas): **I₁ = I_T · R₂ / (R₁ + R₂)**  ·  **I₂ = I_T · R₁ / (R₁ + R₂)**
  * Divisor de voltaje con carga: usar R₂ ∥ R_L en lugar de R₂ (R_eq = R₂·R_L / (R₂ + R_L))
- **Ejemplo resuelto:**
  * **Enunciado:** (a) Con una fuente de 12 V, R₁ = 10 kΩ y R₂ = 20 kΩ en serie, calcula V₂ y V₁. (b) Una fuente de corriente de 9 mA alimenta a R₃ = 1 kΩ en paralelo con R₄ = 2 kΩ; calcula I₃ e I₄.
  * **Diagrama del circuito** (descripción técnica + código SVG): (a) lazo serie: batería de 12 V, R₁ = 10 kΩ arriba y R₂ = 20 kΩ a la derecha; se mide V₂ en R₂ (+ arriba). (b) fuente de corriente de 9 mA (flecha hacia arriba) alimentando dos ramas en paralelo, R₃ = 1 kΩ y R₄ = 2 kΩ, con flechas I₃ e I₄ hacia abajo.
    ```svg
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 240" width="460" height="240" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#1f2937">
      <defs>
        <marker id="arrI" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker>
        <marker id="arrK" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f2937"/></marker>
        <marker id="arrB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker>
      </defs>
      <rect width="460" height="240" fill="#ffffff"/>
      <polyline points="80,50 340,50 340,190 80,190 80,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <rect x="58" y="104" width="44" height="32" fill="#ffffff"/>
      <polyline points="80,104 80,114" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <polyline points="80,126 80,136" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <line x1="64" y1="114" x2="96" y2="114" stroke="#1f2937" stroke-width="2"/>
      <line x1="71" y1="126" x2="89" y2="126" stroke="#1f2937" stroke-width="4"/>
      <text x="100" y="112" text-anchor="start" fill="#dc2626" font-size="16" font-weight="bold">+</text>
      <text x="100" y="139" text-anchor="start" fill="#2563eb" font-size="16" font-weight="bold">−</text>
      <text x="54" y="125" text-anchor="end" fill="#1f2937" font-size="14">12 V</text>
      <rect x="180" y="39" width="60" height="22" fill="#ffffff"/>
      <polyline points="180,50 190,50 195,41 205,59 215,41 225,59 230,50 240,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <text x="210" y="32" text-anchor="middle" fill="#1f2937" font-size="14">R₁ = 10 kΩ</text>
      <rect x="329" y="90" width="22" height="60" fill="#ffffff"/>
      <polyline points="340,90 340,100 331,105 349,115 331,125 349,135 340,140 340,150" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <text x="360" y="125" text-anchor="start" fill="#1f2937" font-size="14">R₂ = 20 kΩ</text>
      <line x1="105" y1="50" x2="145" y2="50" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arrI)"/>
      <text x="125" y="34" text-anchor="middle" fill="#dc2626" font-size="14" font-weight="bold">I</text>
      <line x1="300" y1="150" x2="300" y2="92" stroke="#2563eb" stroke-width="2" stroke-dasharray="5,3" marker-end="url(#arrB)"/>
      <text x="300" y="86" text-anchor="middle" fill="#dc2626" font-size="16" font-weight="bold">+</text>
      <text x="300" y="166" text-anchor="middle" fill="#2563eb" font-size="16" font-weight="bold">−</text>
      <text x="290" y="126" text-anchor="end" fill="#2563eb" font-size="14" font-weight="bold">V₂ = ?</text>
    </svg>
    ```
    ```svg
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 240" width="420" height="240" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#1f2937">
      <defs>
        <marker id="arrI" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker>
        <marker id="arrK" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f2937"/></marker>
        <marker id="arrB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker>
      </defs>
      <rect width="420" height="240" fill="#ffffff"/>
      <polyline points="80,50 300,50 300,190 80,190 80,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <polyline points="200,50 200,190" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="200" cy="50" r="4" fill="#1f2937"/>
      <circle cx="200" cy="190" r="4" fill="#1f2937"/>
      <circle cx="80" cy="120" r="18" fill="#ffffff" stroke="#1f2937" stroke-width="2"/>
      <line x1="80" y1="130" x2="80" y2="110" stroke="#1f2937" stroke-width="2" marker-end="url(#arrK)"/>
      <text x="52" y="125" text-anchor="end" fill="#1f2937" font-size="14">9 mA</text>
      <rect x="189" y="90" width="22" height="60" fill="#ffffff"/>
      <polyline points="200,90 200,100 191,105 209,115 191,125 209,135 200,140 200,150" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <text x="180" y="125" text-anchor="end" fill="#1f2937" font-size="14">R₃ = 1 kΩ</text>
      <rect x="289" y="90" width="22" height="60" fill="#ffffff"/>
      <polyline points="300,90 300,100 291,105 309,115 291,125 309,135 300,140 300,150" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <text x="320" y="125" text-anchor="start" fill="#1f2937" font-size="14">R₄ = 2 kΩ</text>
      <line x1="200" y1="60" x2="200" y2="84" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arrI)"/>
      <text x="212" y="78" text-anchor="start" fill="#dc2626" font-size="14" font-weight="bold">I₃ = ?</text>
      <line x1="300" y1="60" x2="300" y2="84" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arrI)"/>
      <text x="312" y="78" text-anchor="start" fill="#dc2626" font-size="14" font-weight="bold">I₄ = ?</text>
    </svg>
    ```
  * **Procedimiento paso a paso y resultado:**
    1. **(a)** V₂ = 12 · 20/(10+20) = 12 · 2/3 = **8 V**; V₁ = 12 · 10/30 = **4 V**. Comprobación: 4 + 8 = 12 V ✔.
    2. **(b)** I₃ = 9 mA · R₄/(R₃+R₄) = 9 · 2/3 = **6 mA**; I₄ = 9 · R₃/(R₃+R₄) = 9 · 1/3 = **3 mA**.
    3. Comprobación: 6 + 3 = 9 mA ✔; V = 6 mA·1 kΩ = 6 V = 3 mA·2 kΩ ✔ (mismo voltaje en paralelo).
    4. Nota: la rama de 1 kΩ (menor resistencia) lleva más corriente.

#### Ejercicio 4.1 — Opción Múltiple
- **Enunciado:** ¿Cuál es el voltaje V₂ en el resistor R₂ de 3 kΩ?
- **Diagrama del circuito:** lazo serie: batería de 15 V, R₁ = 2 kΩ arriba y R₂ = 3 kΩ a la derecha; V₂ se mide en R₂ con polaridad + arriba, − abajo.
  ```svg
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 240" width="460" height="240" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#1f2937">
    <defs>
      <marker id="arrI" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker>
      <marker id="arrK" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f2937"/></marker>
      <marker id="arrB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker>
    </defs>
    <rect width="460" height="240" fill="#ffffff"/>
    <polyline points="80,50 340,50 340,190 80,190 80,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <rect x="58" y="104" width="44" height="32" fill="#ffffff"/>
    <polyline points="80,104 80,114" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="80,126 80,136" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <line x1="64" y1="114" x2="96" y2="114" stroke="#1f2937" stroke-width="2"/>
    <line x1="71" y1="126" x2="89" y2="126" stroke="#1f2937" stroke-width="4"/>
    <text x="100" y="112" text-anchor="start" fill="#dc2626" font-size="16" font-weight="bold">+</text>
    <text x="100" y="139" text-anchor="start" fill="#2563eb" font-size="16" font-weight="bold">−</text>
    <text x="54" y="125" text-anchor="end" fill="#1f2937" font-size="14">15 V</text>
    <rect x="180" y="39" width="60" height="22" fill="#ffffff"/>
    <polyline points="180,50 190,50 195,41 205,59 215,41 225,59 230,50 240,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="210" y="32" text-anchor="middle" fill="#1f2937" font-size="14">R₁ = 2 kΩ</text>
    <rect x="329" y="90" width="22" height="60" fill="#ffffff"/>
    <polyline points="340,90 340,100 331,105 349,115 331,125 349,135 340,140 340,150" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="360" y="125" text-anchor="start" fill="#1f2937" font-size="14">R₂ = 3 kΩ</text>
    <line x1="105" y1="50" x2="145" y2="50" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arrI)"/>
    <text x="125" y="34" text-anchor="middle" fill="#dc2626" font-size="14" font-weight="bold">I</text>
    <line x1="300" y1="150" x2="300" y2="92" stroke="#2563eb" stroke-width="2" stroke-dasharray="5,3" marker-end="url(#arrB)"/>
    <text x="300" y="86" text-anchor="middle" fill="#dc2626" font-size="16" font-weight="bold">+</text>
    <text x="300" y="166" text-anchor="middle" fill="#2563eb" font-size="16" font-weight="bold">−</text>
    <text x="290" y="126" text-anchor="end" fill="#2563eb" font-size="14" font-weight="bold">V₂ = ?</text>
  </svg>
  ```
- **Opciones / Formato de respuesta:**
  * A) 6 V
  * B) 9 V
  * C) 7.5 V
  * D) 5 V
- **Respuesta correcta:** **B) 9 V**
- **Pista (opcional):** Mayor resistencia → mayor porción del voltaje.
- **Por qué es la respuesta correcta (explicación paso a paso):**
  1. V₂ = 15 · 3/(2+3) = 15 · 0.6 = **9 V**.
  2. A) 6 V es V₁ (el voltaje de R₁); C) sería con resistencias iguales.

#### Ejercicio 4.2 — Respuesta Numérica
- **Enunciado:** Una fuente de corriente de 12 mA alimenta R₁ = 4 kΩ en paralelo con R₂ = 6 kΩ. ¿Qué corriente circula por R₁?
- **Diagrama del circuito:** fuente de corriente de 12 mA (flecha hacia arriba) a la izquierda; dos ramas verticales en paralelo: R₁ = 4 kΩ (izquierda) y R₂ = 6 kΩ (derecha); I₁ = ? en R₁, hacia abajo.
  ```svg
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 240" width="420" height="240" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#1f2937">
    <defs>
      <marker id="arrI" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker>
      <marker id="arrK" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f2937"/></marker>
      <marker id="arrB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker>
    </defs>
    <rect width="420" height="240" fill="#ffffff"/>
    <polyline points="80,50 300,50 300,190 80,190 80,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="200,50 200,190" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="200" cy="50" r="4" fill="#1f2937"/>
    <circle cx="200" cy="190" r="4" fill="#1f2937"/>
    <circle cx="80" cy="120" r="18" fill="#ffffff" stroke="#1f2937" stroke-width="2"/>
    <line x1="80" y1="130" x2="80" y2="110" stroke="#1f2937" stroke-width="2" marker-end="url(#arrK)"/>
    <text x="52" y="125" text-anchor="end" fill="#1f2937" font-size="14">12 mA</text>
    <rect x="189" y="90" width="22" height="60" fill="#ffffff"/>
    <polyline points="200,90 200,100 191,105 209,115 191,125 209,135 200,140 200,150" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="180" y="125" text-anchor="end" fill="#1f2937" font-size="14">R₁ = 4 kΩ</text>
    <rect x="289" y="90" width="22" height="60" fill="#ffffff"/>
    <polyline points="300,90 300,100 291,105 309,115 291,125 309,135 300,140 300,150" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="320" y="125" text-anchor="start" fill="#1f2937" font-size="14">R₂ = 6 kΩ</text>
    <line x1="200" y1="60" x2="200" y2="84" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arrI)"/>
    <text x="212" y="78" text-anchor="start" fill="#dc2626" font-size="14" font-weight="bold">I₁ = ?</text>
    <line x1="300" y1="60" x2="300" y2="84" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arrI)"/>
    <text x="312" y="78" text-anchor="start" fill="#dc2626" font-size="14" font-weight="bold">I₂</text>
  </svg>
  ```
- **Opciones / Formato de respuesta:**
  * Respuesta numérica en **mA**. Tolerancia aceptada: **±0.01 mA**.
- **Respuesta correcta:** **7.2 mA**
- **Pista (opcional):** En el numerador va la resistencia de la OTRA rama.
- **Por qué es la respuesta correcta (explicación paso a paso):**
  1. I₁ = I_T · R₂/(R₁+R₂) = 12 · 6/10 = **7.2 mA**.
  2. Comprobación: I₂ = 12 · 4/10 = 4.8 mA; 7.2 + 4.8 = 12 mA ✔.
  3. Con voltaje: V = 7.2 mA·4 kΩ = 28.8 V = 4.8 mA·6 kΩ ✔.

#### Ejercicio 4.3 — Opción Múltiple
- **Enunciado:** En el divisor de tres resistores, ¿cuál es el voltaje V_A del nodo A respecto a tierra?
- **Diagrama del circuito:** batería de 18 V (+ arriba), R₁ = 1 kΩ en el alambre superior, nodo A después de R₁ y, en la rama derecha vertical, R₂ = 2 kΩ y R₃ = 3 kΩ en serie hasta el alambre inferior (tierra, 0 V).
  ```svg
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 300" width="440" height="300" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#1f2937">
    <defs>
      <marker id="arrI" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker>
      <marker id="arrK" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f2937"/></marker>
      <marker id="arrB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker>
    </defs>
    <rect width="440" height="300" fill="#ffffff"/>
    <polyline points="80,50 340,50 340,250 80,250 80,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <rect x="58" y="134" width="44" height="32" fill="#ffffff"/>
    <polyline points="80,134 80,144" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="80,156 80,166" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <line x1="64" y1="144" x2="96" y2="144" stroke="#1f2937" stroke-width="2"/>
    <line x1="71" y1="156" x2="89" y2="156" stroke="#1f2937" stroke-width="4"/>
    <text x="100" y="142" text-anchor="start" fill="#dc2626" font-size="16" font-weight="bold">+</text>
    <text x="100" y="169" text-anchor="start" fill="#2563eb" font-size="16" font-weight="bold">−</text>
    <text x="54" y="155" text-anchor="end" fill="#1f2937" font-size="14">18 V</text>
    <rect x="140" y="39" width="60" height="22" fill="#ffffff"/>
    <polyline points="140,50 150,50 155,41 165,59 175,41 185,59 190,50 200,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="170" y="32" text-anchor="middle" fill="#1f2937" font-size="14">R₁ = 1 kΩ</text>
    <circle cx="260" cy="50" r="4" fill="#1f2937"/>
    <text x="260" y="38" text-anchor="middle" fill="#2563eb" font-size="14" font-weight="bold">A</text>
    <rect x="329" y="80" width="22" height="60" fill="#ffffff"/>
    <polyline points="340,80 340,90 331,95 349,105 331,115 349,125 340,130 340,140" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="360" y="115" text-anchor="start" fill="#1f2937" font-size="14">R₂ = 2 kΩ</text>
    <rect x="329" y="160" width="22" height="60" fill="#ffffff"/>
    <polyline points="340,160 340,170 331,175 349,185 331,195 349,205 340,210 340,220" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="360" y="195" text-anchor="start" fill="#1f2937" font-size="14">R₃ = 3 kΩ</text>
    <polyline points="210,250 210,258" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="198,258 222,258" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="202,263 218,263" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="206,268 214,268" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="210" y="292" text-anchor="middle" fill="#1f2937" font-size="12">tierra (0 V)</text>
    <text x="210" y="150" text-anchor="middle" fill="#2563eb" font-size="13" font-weight="bold">V_A = ? (respecto a tierra)</text>
  </svg>
  ```
- **Opciones / Formato de respuesta:**
  * A) 3 V
  * B) 6 V
  * C) 9 V
  * D) 15 V
- **Respuesta correcta:** **D) 15 V**
- **Pista (opcional):** V_A es el voltaje de R₂ + R₃ juntos.
- **Por qué es la respuesta correcta (explicación paso a paso):**
  1. R_total = 1 + 2 + 3 = 6 kΩ.
  2. V_A = V_{R₂+R₃} = 18 · (2+3)/6 = **15 V**.
  3. Comprobación: V_R1 = 18 · 1/6 = 3 V; 18 − 3 = 15 V ✔.

#### Ejercicio 4.4 — Respuesta Numérica
- **Enunciado:** El divisor de voltaje tiene una carga R_L conectada en paralelo con R₂. ¿Cuál es Vout (voltaje en la carga)?
- **Diagrama del circuito:** batería de 10 V (+ arriba); R₁ = 6 kΩ en el alambre superior; R₂ = 6 kΩ y R_L = 3 kΩ en ramas verticales en paralelo; Vout se mide entre el nodo superior (+) y el inferior (−).
  ```svg
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 240" width="440" height="240" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#1f2937">
    <defs>
      <marker id="arrI" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker>
      <marker id="arrK" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f2937"/></marker>
      <marker id="arrB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker>
    </defs>
    <rect width="440" height="240" fill="#ffffff"/>
    <polyline points="80,50 340,50 340,190 80,190 80,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="260,50 260,190" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="260" cy="50" r="4" fill="#1f2937"/>
    <circle cx="260" cy="190" r="4" fill="#1f2937"/>
    <rect x="58" y="104" width="44" height="32" fill="#ffffff"/>
    <polyline points="80,104 80,114" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="80,126 80,136" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <line x1="64" y1="114" x2="96" y2="114" stroke="#1f2937" stroke-width="2"/>
    <line x1="71" y1="126" x2="89" y2="126" stroke="#1f2937" stroke-width="4"/>
    <text x="100" y="112" text-anchor="start" fill="#dc2626" font-size="16" font-weight="bold">+</text>
    <text x="100" y="139" text-anchor="start" fill="#2563eb" font-size="16" font-weight="bold">−</text>
    <text x="54" y="125" text-anchor="end" fill="#1f2937" font-size="14">10 V</text>
    <rect x="160" y="39" width="60" height="22" fill="#ffffff"/>
    <polyline points="160,50 170,50 175,41 185,59 195,41 205,59 210,50 220,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="190" y="32" text-anchor="middle" fill="#1f2937" font-size="14">R₁ = 6 kΩ</text>
    <rect x="249" y="90" width="22" height="60" fill="#ffffff"/>
    <polyline points="260,90 260,100 251,105 269,115 251,125 269,135 260,140 260,150" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="240" y="125" text-anchor="end" fill="#1f2937" font-size="14">R₂ = 6 kΩ</text>
    <rect x="329" y="90" width="22" height="60" fill="#ffffff"/>
    <polyline points="340,90 340,100 331,105 349,115 331,125 349,135 340,140 340,150" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="360" y="125" text-anchor="start" fill="#1f2937" font-size="14">R_L = 3 kΩ</text>
    <line x1="300" y1="152" x2="300" y2="84" stroke="#2563eb" stroke-width="2" stroke-dasharray="5,3" marker-end="url(#arrB)"/>
    <text x="300" y="78" text-anchor="middle" fill="#dc2626" font-size="16" font-weight="bold">+</text>
    <text x="300" y="168" text-anchor="middle" fill="#2563eb" font-size="16" font-weight="bold">−</text>
    <text x="290" y="123" text-anchor="end" fill="#2563eb" font-size="14" font-weight="bold"></text>
    <text x="300" y="38" text-anchor="middle" fill="#2563eb" font-size="14" font-weight="bold">Vout = ?</text>
  </svg>
  ```
- **Opciones / Formato de respuesta:**
  * Respuesta numérica en **V**. Tolerancia aceptada: **±0.01 V**.
- **Respuesta correcta:** **2.5 V**
- **Pista (opcional):** Primero combina R₂ en paralelo con R_L.
- **Por qué es la respuesta correcta (explicación paso a paso):**
  1. R₂ ∥ R_L = (6·3)/(6+3) = 2 kΩ.
  2. Vout = 10 · 2/(6+2) = 10 · 0.25 = **2.5 V**.
  3. Sin carga habría sido 5 V: la carga "carga" al divisor y baja el voltaje.

---
### Nivel 5: Leyes de Kirchhoff (Unidad 3)
- **Explicación breve:** La **Ley de Corrientes de Kirchhoff (LCK)** dice que en cualquier nodo la suma de corrientes que entran es igual a la suma de las que salen (la carga no se acumula). La **Ley de Voltajes de Kirchhoff (LVK)** dice que al recorrer cualquier lazo cerrado la suma algebraica de subidas y bajadas de voltaje es cero. Convención: se elige un sentido de recorrido; pasar de − a + por una fuente es una **subida (+)**; pasar por un resistor en el sentido de la corriente es una **bajada (−)**. Si la corriente sale negativa, simplemente va en sentido contrario al supuesto.
- **Fórmulas:**
  * LCK: **ΣI_entran = ΣI_salen**  (o ΣI = 0 en el nodo)
  * LVK: **ΣV = 0** en un lazo cerrado
  * Lazo de una corriente: **ΣV_fuentes = I · ΣR** (considerando polaridades)
- **Ejemplo resuelto:**
  * **Enunciado:** En el lazo, V₁ = 20 V, V₂ = 8 V (opuesta a V₁), R₁ = 2 Ω y R₂ = 4 Ω. Usa LVK para hallar la corriente I y los voltajes en cada resistor.
  * **Diagrama del circuito** (descripción técnica + código SVG): lazo cerrado: V₁ = 20 V a la izquierda (+ arriba), R₁ = 2 Ω arriba, V₂ = 8 V a la derecha (+ arriba, es decir, opuesta a V₁ en el recorrido horario) y R₂ = 4 Ω abajo. Se supone corriente I en sentido horario (flecha circular roja).
    ```svg
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 240" width="480" height="240" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#1f2937">
      <defs>
        <marker id="arrI" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker>
        <marker id="arrK" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f2937"/></marker>
        <marker id="arrB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker>
      </defs>
      <rect width="480" height="240" fill="#ffffff"/>
      <polyline points="110,50 370,50 370,190 110,190 110,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <rect x="88" y="104" width="44" height="32" fill="#ffffff"/>
      <polyline points="110,104 110,114" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <polyline points="110,126 110,136" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <line x1="94" y1="114" x2="126" y2="114" stroke="#1f2937" stroke-width="2"/>
      <line x1="101" y1="126" x2="119" y2="126" stroke="#1f2937" stroke-width="4"/>
      <text x="130" y="112" text-anchor="start" fill="#dc2626" font-size="16" font-weight="bold">+</text>
      <text x="130" y="139" text-anchor="start" fill="#2563eb" font-size="16" font-weight="bold">−</text>
      <text x="84" y="125" text-anchor="end" fill="#1f2937" font-size="14">V₁ = 20 V</text>
      <rect x="348" y="104" width="44" height="32" fill="#ffffff"/>
      <polyline points="370,104 370,114" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <polyline points="370,126 370,136" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <line x1="354" y1="114" x2="386" y2="114" stroke="#1f2937" stroke-width="2"/>
      <line x1="361" y1="126" x2="379" y2="126" stroke="#1f2937" stroke-width="4"/>
      <text x="390" y="112" text-anchor="start" fill="#dc2626" font-size="16" font-weight="bold">+</text>
      <text x="390" y="139" text-anchor="start" fill="#2563eb" font-size="16" font-weight="bold">−</text>
      <text x="406" y="125" text-anchor="start" fill="#1f2937" font-size="14">V₂ = 8 V</text>
      <rect x="210" y="39" width="60" height="22" fill="#ffffff"/>
      <polyline points="210,50 220,50 225,41 235,59 245,41 255,59 260,50 270,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <text x="240" y="32" text-anchor="middle" fill="#1f2937" font-size="14">R₁ = 2 Ω</text>
      <rect x="210" y="179" width="60" height="22" fill="#ffffff"/>
      <polyline points="210,190 220,190 225,181 235,199 245,181 255,199 260,190 270,190" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <text x="240" y="222" text-anchor="middle" fill="#1f2937" font-size="14">R₂ = 4 Ω</text>
      <path d="M222,120 A18,18 0 1 1 240,138" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#arrI)"/>
      <text x="240" y="125" text-anchor="middle" fill="#dc2626" font-size="13" font-weight="bold">I</text>
      <text x="240" y="160" text-anchor="middle" fill="#1f2937" font-size="12">lazo en sentido horario</text>
    </svg>
    ```
  * **Procedimiento paso a paso y resultado:**
    1. Recorrido horario empezando por V₁: sube 20 V; baja en R₁ (2I); en V₂ se entra por + y se sale por −, así que baja 8 V; baja en R₂ (4I).
    2. LVK: +20 − 2I − 8 − 4I = 0  →  12 = 6I  →  **I = 2 A** (positiva: el sentido horario supuesto es correcto).
    3. V_R1 = 2 × 2 = **4 V**; V_R2 = 4 × 2 = **8 V**.
    4. Comprobación: 20 − 4 − 8 − 8 = 0 ✔.

#### Ejercicio 5.1 — Opción Múltiple
- **Enunciado:** En el nodo N entran 8 A y 3 A, y salen 5 A y Iₓ. ¿Cuánto vale Iₓ?
- **Diagrama del circuito:** un nodo N (punto negro) donde confluyen cuatro alambres: entra 8 A por la izquierda y 3 A por arriba; sale 5 A por la derecha e Iₓ = ? por abajo. Todas las flechas rojas indican el sentido de la corriente.
  ```svg
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 215" width="420" height="215" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#1f2937">
    <defs>
      <marker id="arrI" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker>
      <marker id="arrK" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f2937"/></marker>
      <marker id="arrB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker>
    </defs>
    <rect width="420" height="215" fill="#ffffff"/>
    <polyline points="60,110 360,110" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="210,30 210,190" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="210" cy="110" r="4" fill="#1f2937"/>
    <text x="196" y="100" text-anchor="end" fill="#1f2937" font-size="14" font-weight="bold">N</text>
    <line x1="90" y1="110" x2="150" y2="110" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arrI)"/>
    <text x="120" y="94" text-anchor="middle" fill="#dc2626" font-size="14" font-weight="bold">8 A</text>
    <line x1="210" y1="45" x2="210" y2="85" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arrI)"/>
    <text x="222" y="70" text-anchor="start" fill="#dc2626" font-size="14" font-weight="bold">3 A</text>
    <line x1="240" y1="110" x2="300" y2="110" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arrI)"/>
    <text x="270" y="94" text-anchor="middle" fill="#dc2626" font-size="14" font-weight="bold">5 A</text>
    <line x1="210" y1="130" x2="210" y2="170" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arrI)"/>
    <text x="222" y="155" text-anchor="start" fill="#dc2626" font-size="14" font-weight="bold">Iₓ = ?</text>
  </svg>
  ```
- **Opciones / Formato de respuesta:**
  * A) 0 A
  * B) 6 A
  * C) 10 A
  * D) 16 A
- **Respuesta correcta:** **B) 6 A**
- **Pista (opcional):** Suma lo que entra e iguálalo con lo que sale.
- **Por qué es la respuesta correcta (explicación paso a paso):**
  1. LCK: 8 + 3 = 5 + Iₓ.
  2. Iₓ = 11 − 5 = **6 A**.
  3. D) 16 A sumaría todo sin respetar los sentidos.

#### Ejercicio 5.2 — Respuesta Numérica
- **Enunciado:** Un lazo en serie tiene una fuente de 27 V y tres resistores. Se mide I = 45 mA, con R₁ = 100 Ω y R₂ = 200 Ω. Usa LVK para hallar el voltaje V₃ en R₃.
- **Diagrama del circuito:** lazo en serie: fuente de 27 V (+ arriba), R₁ = 100 Ω y R₂ = 200 Ω en el alambre superior, R₃ = ? a la derecha; flecha I = 45 mA (sentido horario); V₃ medido en R₃ con + arriba.
  ```svg
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 235" width="440" height="235" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#1f2937">
    <defs>
      <marker id="arrI" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker>
      <marker id="arrK" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f2937"/></marker>
      <marker id="arrB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker>
    </defs>
    <rect width="440" height="235" fill="#ffffff"/>
    <polyline points="80,50 340,50 340,190 80,190 80,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <rect x="58" y="104" width="44" height="32" fill="#ffffff"/>
    <polyline points="80,104 80,114" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="80,126 80,136" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <line x1="64" y1="114" x2="96" y2="114" stroke="#1f2937" stroke-width="2"/>
    <line x1="71" y1="126" x2="89" y2="126" stroke="#1f2937" stroke-width="4"/>
    <text x="100" y="112" text-anchor="start" fill="#dc2626" font-size="16" font-weight="bold">+</text>
    <text x="100" y="139" text-anchor="start" fill="#2563eb" font-size="16" font-weight="bold">−</text>
    <text x="54" y="125" text-anchor="end" fill="#1f2937" font-size="14">27 V</text>
    <rect x="130" y="39" width="60" height="22" fill="#ffffff"/>
    <polyline points="130,50 140,50 145,41 155,59 165,41 175,59 180,50 190,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="160" y="32" text-anchor="middle" fill="#1f2937" font-size="14">R₁ = 100 Ω</text>
    <rect x="230" y="39" width="60" height="22" fill="#ffffff"/>
    <polyline points="230,50 240,50 245,41 255,59 265,41 275,59 280,50 290,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="260" y="32" text-anchor="middle" fill="#1f2937" font-size="14">R₂ = 200 Ω</text>
    <rect x="329" y="90" width="22" height="60" fill="#ffffff"/>
    <polyline points="340,90 340,100 331,105 349,115 331,125 349,135 340,140 340,150" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="360" y="125" text-anchor="start" fill="#1f2937" font-size="14">R₃ = ?</text>
    <line x1="230" y1="190" x2="190" y2="190" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arrI)"/>
    <text x="210" y="214" text-anchor="middle" fill="#dc2626" font-size="14" font-weight="bold">I = 45 mA</text>
    <line x1="300" y1="150" x2="300" y2="92" stroke="#2563eb" stroke-width="2" stroke-dasharray="5,3" marker-end="url(#arrB)"/>
    <text x="300" y="86" text-anchor="middle" fill="#dc2626" font-size="16" font-weight="bold">+</text>
    <text x="300" y="166" text-anchor="middle" fill="#2563eb" font-size="16" font-weight="bold">−</text>
    <text x="290" y="126" text-anchor="end" fill="#2563eb" font-size="14" font-weight="bold">V₃ = ?</text>
  </svg>
  ```
- **Opciones / Formato de respuesta:**
  * Respuesta numérica en **V**. Tolerancia aceptada: **±0.01 V**.
- **Respuesta correcta:** **13.5 V**
- **Pista (opcional):** Calcula V₁ y V₂ con la ley de Ohm y resta de la fuente.
- **Por qué es la respuesta correcta (explicación paso a paso):**
  1. V₁ = 0.045 × 100 = 4.5 V; V₂ = 0.045 × 200 = 9 V.
  2. LVK: 27 − V₁ − V₂ − V₃ = 0.
  3. V₃ = 27 − 4.5 − 9 = **13.5 V**.
  4. Comprobación: R₃ = 13.5/0.045 = 300 Ω y R_total = 600 Ω → 0.045 × 600 = 27 V ✔.

#### Ejercicio 5.3 — Opción Múltiple
- **Enunciado:** En el lazo (corriente horaria), ¿cuál es la magnitud del voltaje en el resistor R₂?
- **Diagrama del circuito:** lazo cerrado: V₁ = 30 V a la izquierda (+ arriba); R₁ = 3 Ω arriba; V₂ = 6 V a la derecha (+ arriba, opuesta a V₁); R₂ = 5 Ω y R₃ = 4 Ω en el alambre inferior.
  ```svg
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 240" width="480" height="240" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#1f2937">
    <defs>
      <marker id="arrI" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker>
      <marker id="arrK" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f2937"/></marker>
      <marker id="arrB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker>
    </defs>
    <rect width="480" height="240" fill="#ffffff"/>
    <polyline points="110,50 370,50 370,190 110,190 110,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <rect x="88" y="104" width="44" height="32" fill="#ffffff"/>
    <polyline points="110,104 110,114" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="110,126 110,136" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <line x1="94" y1="114" x2="126" y2="114" stroke="#1f2937" stroke-width="2"/>
    <line x1="101" y1="126" x2="119" y2="126" stroke="#1f2937" stroke-width="4"/>
    <text x="130" y="112" text-anchor="start" fill="#dc2626" font-size="16" font-weight="bold">+</text>
    <text x="130" y="139" text-anchor="start" fill="#2563eb" font-size="16" font-weight="bold">−</text>
    <text x="84" y="125" text-anchor="end" fill="#1f2937" font-size="14">V₁ = 30 V</text>
    <rect x="348" y="104" width="44" height="32" fill="#ffffff"/>
    <polyline points="370,104 370,114" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="370,126 370,136" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <line x1="354" y1="114" x2="386" y2="114" stroke="#1f2937" stroke-width="2"/>
    <line x1="361" y1="126" x2="379" y2="126" stroke="#1f2937" stroke-width="4"/>
    <text x="390" y="112" text-anchor="start" fill="#dc2626" font-size="16" font-weight="bold">+</text>
    <text x="390" y="139" text-anchor="start" fill="#2563eb" font-size="16" font-weight="bold">−</text>
    <text x="406" y="125" text-anchor="start" fill="#1f2937" font-size="14">V₂ = 6 V</text>
    <rect x="210" y="39" width="60" height="22" fill="#ffffff"/>
    <polyline points="210,50 220,50 225,41 235,59 245,41 255,59 260,50 270,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="240" y="32" text-anchor="middle" fill="#1f2937" font-size="14">R₁ = 3 Ω</text>
    <rect x="140" y="179" width="60" height="22" fill="#ffffff"/>
    <polyline points="140,190 150,190 155,181 165,199 175,181 185,199 190,190 200,190" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="170" y="222" text-anchor="middle" fill="#1f2937" font-size="14">R₂ = 5 Ω</text>
    <rect x="280" y="179" width="60" height="22" fill="#ffffff"/>
    <polyline points="280,190 290,190 295,181 305,199 315,181 325,199 330,190 340,190" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="310" y="222" text-anchor="middle" fill="#1f2937" font-size="14">R₃ = 4 Ω</text>
    <path d="M222,120 A18,18 0 1 1 240,138" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#arrI)"/>
    <text x="240" y="125" text-anchor="middle" fill="#dc2626" font-size="13" font-weight="bold">I</text>
  </svg>
  ```
- **Opciones / Formato de respuesta:**
  * A) 12.5 V
  * B) 10 V
  * C) 15 V
  * D) 30 V
- **Respuesta correcta:** **B) 10 V**
- **Pista (opcional):** Encuentra primero la corriente del lazo.
- **Por qué es la respuesta correcta (explicación paso a paso):**
  1. LVK horaria: +30 − 3I − 6 − 4I − 5I = 0 → 24 = 12I → I = 2 A.
  2. V_R2 = 5 × 2 = **10 V**.
  3. Errores: A) ignora V₂ (I = 30/12 = 2.5 A); C) usa I = 3 A.
  4. Comprobación: 30 − 6 − 6 − 8 − 10 = 0 ✔.

#### Ejercicio 5.4 — Respuesta Numérica
- **Enunciado:** Calcula la corriente I₃ que circula por R₃ usando LCK y LVK.
- **Diagrama del circuito:** batería de 20 V (+ arriba); R₁ = 2 Ω en el alambre superior; después del nodo superior, R₂ = 4 Ω y R₃ = 12 Ω en ramas verticales en paralelo hasta el nodo inferior; I₃ = ? hacia abajo en R₃.
  ```svg
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 240" width="440" height="240" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#1f2937">
    <defs>
      <marker id="arrI" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker>
      <marker id="arrK" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f2937"/></marker>
      <marker id="arrB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker>
    </defs>
    <rect width="440" height="240" fill="#ffffff"/>
    <polyline points="80,50 340,50 340,190 80,190 80,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="260,50 260,190" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="260" cy="50" r="4" fill="#1f2937"/>
    <circle cx="260" cy="190" r="4" fill="#1f2937"/>
    <rect x="58" y="104" width="44" height="32" fill="#ffffff"/>
    <polyline points="80,104 80,114" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="80,126 80,136" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <line x1="64" y1="114" x2="96" y2="114" stroke="#1f2937" stroke-width="2"/>
    <line x1="71" y1="126" x2="89" y2="126" stroke="#1f2937" stroke-width="4"/>
    <text x="100" y="112" text-anchor="start" fill="#dc2626" font-size="16" font-weight="bold">+</text>
    <text x="100" y="139" text-anchor="start" fill="#2563eb" font-size="16" font-weight="bold">−</text>
    <text x="54" y="125" text-anchor="end" fill="#1f2937" font-size="14">20 V</text>
    <rect x="160" y="39" width="60" height="22" fill="#ffffff"/>
    <polyline points="160,50 170,50 175,41 185,59 195,41 205,59 210,50 220,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="190" y="32" text-anchor="middle" fill="#1f2937" font-size="14">R₁ = 2 Ω</text>
    <rect x="249" y="90" width="22" height="60" fill="#ffffff"/>
    <polyline points="260,90 260,100 251,105 269,115 251,125 269,135 260,140 260,150" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="240" y="125" text-anchor="end" fill="#1f2937" font-size="14">R₂ = 4 Ω</text>
    <rect x="329" y="90" width="22" height="60" fill="#ffffff"/>
    <polyline points="340,90 340,100 331,105 349,115 331,125 349,135 340,140 340,150" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="360" y="125" text-anchor="start" fill="#1f2937" font-size="14">R₃ = 12 Ω</text>
    <line x1="340" y1="58" x2="340" y2="84" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arrI)"/>
    <text x="352" y="76" text-anchor="start" fill="#dc2626" font-size="14" font-weight="bold">I₃ = ?</text>
  </svg>
  ```
- **Opciones / Formato de respuesta:**
  * Respuesta numérica en **A**. Tolerancia aceptada: **±0.01 A**.
- **Respuesta correcta:** **1 A**
- **Pista (opcional):** Llama V_A al voltaje del nodo superior: V_A = 4·I₂ = 12·I₃.
- **Por qué es la respuesta correcta (explicación paso a paso):**
  1. LCK en el nodo superior: I₁ = I₂ + I₃.
  2. Ramas en paralelo (mismo voltaje): 4·I₂ = 12·I₃ → I₂ = 3·I₃. Entonces I₁ = 4·I₃.
  3. LVK por la malla exterior: 20 = 2·I₁ + 12·I₃ = 8·I₃ + 12·I₃ = 20·I₃.
  4. **I₃ = 1 A**.
  5. Comprobación: I₂ = 3 A, I₁ = 4 A; V_A = 12 V; 20 − 2·4 − 12 = 0 ✔.

---
### Nivel 6: Introducción a nodos y mallas (Unidad 3)
- **Explicación breve:** Son dos métodos sistemáticos que usan Kirchhoff para circuitos con varios lazos. **Método nodal:** se elige un nodo de referencia (0 V), las incógnitas son los voltajes de los demás nodos y se escribe una LCK por nodo (útil con ramas en paralelo y fuentes de corriente). **Método de mallas:** se asigna una corriente de malla en sentido horario a cada lazo y se escribe una LVK por malla; un resistor compartido lleva (I_a − I_b) (útil con lazos en serie y fuentes de voltaje).
- **Fórmulas:**
  * Nodal: **Σ (V_A − V_k)/R_k  =  corriente inyectada al nodo A** (corrientes que SALEN del nodo = fuentes que entran)
  * Mallas (2 mallas, resistor compartido R₃): **(R₁+R₃)·I₁ − R₃·I₂ = ΣV_subidas₁**  y  **−R₃·I₁ + (R₂+R₃)·I₂ = ΣV_subidas₂**
  * Corriente en el resistor compartido: **I_R3 = I₁ − I₂**
- **Ejemplo resuelto:**
  * **Enunciado:** Dos mallas comparten R₃ = 2 Ω. V₁ = 12 V, R₁ = 2 Ω, R₂ = 4 Ω, V₂ = 4 V. Con corrientes de malla I₁ e I₂ horarias, calcula I₁, I₂ y el voltaje en R₃. Verifica con el método nodal.
  * **Diagrama del circuito** (descripción técnica + código SVG): dos mallas lado a lado. Izquierda: V₁ = 12 V (+ arriba) y R₁ = 2 Ω en el alambre superior. Centro: R₃ = 2 Ω vertical compartido. Derecha: R₂ = 4 Ω en el alambre superior y V₂ = 4 V (+ ABAJO, de modo que ayuda a la corriente horaria). Flechas circulares rojas I₁ e I₂ (horarias).
    ```svg
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 510 240" width="510" height="240" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#1f2937">
      <defs>
        <marker id="arrI" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker>
        <marker id="arrK" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f2937"/></marker>
        <marker id="arrB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker>
      </defs>
      <rect width="510" height="240" fill="#ffffff"/>
      <polyline points="100,50 400,50 400,190 100,190 100,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <polyline points="230,50 230,190" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="230" cy="50" r="4" fill="#1f2937"/>
      <circle cx="230" cy="190" r="4" fill="#1f2937"/>
      <rect x="78" y="104" width="44" height="32" fill="#ffffff"/>
      <polyline points="100,104 100,114" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <polyline points="100,126 100,136" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <line x1="84" y1="114" x2="116" y2="114" stroke="#1f2937" stroke-width="2"/>
      <line x1="91" y1="126" x2="109" y2="126" stroke="#1f2937" stroke-width="4"/>
      <text x="120" y="112" text-anchor="start" fill="#dc2626" font-size="16" font-weight="bold">+</text>
      <text x="120" y="139" text-anchor="start" fill="#2563eb" font-size="16" font-weight="bold">−</text>
      <text x="74" y="125" text-anchor="end" fill="#1f2937" font-size="14">V₁ = 12 V</text>
      <rect x="135" y="39" width="60" height="22" fill="#ffffff"/>
      <polyline points="135,50 145,50 150,41 160,59 170,41 180,59 185,50 195,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <text x="165" y="32" text-anchor="middle" fill="#1f2937" font-size="14">R₁ = 2 Ω</text>
      <rect x="285" y="39" width="60" height="22" fill="#ffffff"/>
      <polyline points="285,50 295,50 300,41 310,59 320,41 330,59 335,50 345,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <text x="315" y="32" text-anchor="middle" fill="#1f2937" font-size="14">R₂ = 4 Ω</text>
      <rect x="219" y="90" width="22" height="60" fill="#ffffff"/>
      <polyline points="230,90 230,100 221,105 239,115 221,125 239,135 230,140 230,150" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <text x="250" y="125" text-anchor="start" fill="#1f2937" font-size="14">R₃ = 2 Ω</text>
      <rect x="378" y="104" width="44" height="32" fill="#ffffff"/>
      <polyline points="400,104 400,114" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <polyline points="400,126 400,136" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
      <line x1="391" y1="114" x2="409" y2="114" stroke="#1f2937" stroke-width="4"/>
      <line x1="384" y1="126" x2="416" y2="126" stroke="#1f2937" stroke-width="2"/>
      <text x="420" y="112" text-anchor="start" fill="#2563eb" font-size="16" font-weight="bold">−</text>
      <text x="420" y="139" text-anchor="start" fill="#dc2626" font-size="16" font-weight="bold">+</text>
      <text x="436" y="125" text-anchor="start" fill="#1f2937" font-size="14">V₂ = 4 V</text>
      <path d="M149,92 A16,16 0 1 1 165,108" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#arrI)"/>
      <text x="165" y="97" text-anchor="middle" fill="#dc2626" font-size="13" font-weight="bold">I₁</text>
      <path d="M304,92 A16,16 0 1 1 320,108" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#arrI)"/>
      <text x="320" y="97" text-anchor="middle" fill="#dc2626" font-size="13" font-weight="bold">I₂</text>
    </svg>
    ```
  * **Procedimiento paso a paso y resultado:**
    1. Malla 1: (2+2)·I₁ − 2·I₂ = 12  →  **4I₁ − 2I₂ = 12**.
    2. Malla 2: −2·I₁ + (4+2)·I₂ = 4  →  **−2I₁ + 6I₂ = 4**.
    3. De la ecuación 1: I₂ = 2I₁ − 6. Sustituyendo en la 2: −2I₁ + 6(2I₁ − 6) = 4 → 10I₁ − 36 = 4 → **I₁ = 4 A**, **I₂ = 2 A**.
    4. Corriente en R₃ = I₁ − I₂ = 2 A (hacia abajo); V_R3 = 2 × 2 = **4 V**.
    5. Verificación nodal (nodo inferior = 0 V, incógnita V_T = voltaje del nodo superior central): (V_T−12)/2 + V_T/2 + (V_T+4)/4 = 0 → 5V_T = 20 → V_T = 4 V ✔ (en la rama derecha el extremo de R₂ ligado a V₂ está a −4 V, por eso (V_T+4)).

#### Ejercicio 6.1 — Opción Múltiple
- **Enunciado:** Usa el método nodal para hallar el voltaje V_A del nodo A respecto a la referencia.
- **Diagrama del circuito:** batería de 18 V (+ arriba); R₁ = 6 Ω entre la fuente y el nodo A; desde A bajan dos ramas a la referencia (0 V): R₂ = 3 Ω y R₃ = 2 Ω. El nodo A está marcado.
  ```svg
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 240" width="440" height="240" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#1f2937">
    <defs>
      <marker id="arrI" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker>
      <marker id="arrK" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f2937"/></marker>
      <marker id="arrB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker>
    </defs>
    <rect width="440" height="240" fill="#ffffff"/>
    <polyline points="80,50 340,50 340,190 80,190 80,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="260,50 260,190" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="260" cy="50" r="4" fill="#1f2937"/>
    <circle cx="260" cy="190" r="4" fill="#1f2937"/>
    <rect x="58" y="104" width="44" height="32" fill="#ffffff"/>
    <polyline points="80,104 80,114" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="80,126 80,136" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <line x1="64" y1="114" x2="96" y2="114" stroke="#1f2937" stroke-width="2"/>
    <line x1="71" y1="126" x2="89" y2="126" stroke="#1f2937" stroke-width="4"/>
    <text x="100" y="112" text-anchor="start" fill="#dc2626" font-size="16" font-weight="bold">+</text>
    <text x="100" y="139" text-anchor="start" fill="#2563eb" font-size="16" font-weight="bold">−</text>
    <text x="54" y="125" text-anchor="end" fill="#1f2937" font-size="14">18 V</text>
    <rect x="160" y="39" width="60" height="22" fill="#ffffff"/>
    <polyline points="160,50 170,50 175,41 185,59 195,41 205,59 210,50 220,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="190" y="32" text-anchor="middle" fill="#1f2937" font-size="14">R₁ = 6 Ω</text>
    <rect x="249" y="90" width="22" height="60" fill="#ffffff"/>
    <polyline points="260,90 260,100 251,105 269,115 251,125 269,135 260,140 260,150" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="240" y="125" text-anchor="end" fill="#1f2937" font-size="14">R₂ = 3 Ω</text>
    <rect x="329" y="90" width="22" height="60" fill="#ffffff"/>
    <polyline points="340,90 340,100 331,105 349,115 331,125 349,135 340,140 340,150" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="360" y="125" text-anchor="start" fill="#1f2937" font-size="14">R₃ = 2 Ω</text>
    <text x="270" y="40" text-anchor="start" fill="#2563eb" font-size="14" font-weight="bold">A</text>
    <polyline points="210,190 210,198" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="198,198 222,198" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="202,203 218,203" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="206,208 214,208" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="210" y="228" text-anchor="middle" fill="#1f2937" font-size="12">referencia (0 V)</text>
  </svg>
  ```
- **Opciones / Formato de respuesta:**
  * A) 6 V
  * B) 3 V
  * C) 9 V
  * D) 12 V
- **Respuesta correcta:** **B) 3 V**
- **Pista (opcional):** Escribe tres corrientes que salen del nodo A.
- **Por qué es la respuesta correcta (explicación paso a paso):**
  1. LCK en A: (V_A − 18)/6 + V_A/3 + V_A/2 = 0.
  2. Multiplicar por 6: V_A − 18 + 2V_A + 3V_A = 0 → 6V_A = 18.
  3. **V_A = 3 V**.
  4. Comprobación: (3−18)/6 = −2.5 A; 3/3 = 1 A; 3/2 = 1.5 A; suma = 0 ✔.

#### Ejercicio 6.2 — Respuesta Numérica
- **Enunciado:** Usa el método nodal para hallar V_A cuando una fuente de corriente inyecta 1 A al nodo A.
- **Diagrama del circuito:** batería de 20 V (+ arriba); R₁ = 10 Ω entre la fuente y el nodo A; desde A: R₂ = 5 Ω hacia la referencia y una fuente de corriente Is = 1 A conectada de la referencia hacia A (flecha hacia arriba, inyecta 1 A al nodo).
  ```svg
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 240" width="440" height="240" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#1f2937">
    <defs>
      <marker id="arrI" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker>
      <marker id="arrK" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f2937"/></marker>
      <marker id="arrB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker>
    </defs>
    <rect width="440" height="240" fill="#ffffff"/>
    <polyline points="80,50 340,50 340,190 80,190 80,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="260,50 260,190" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="260" cy="50" r="4" fill="#1f2937"/>
    <circle cx="260" cy="190" r="4" fill="#1f2937"/>
    <rect x="58" y="104" width="44" height="32" fill="#ffffff"/>
    <polyline points="80,104 80,114" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="80,126 80,136" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <line x1="64" y1="114" x2="96" y2="114" stroke="#1f2937" stroke-width="2"/>
    <line x1="71" y1="126" x2="89" y2="126" stroke="#1f2937" stroke-width="4"/>
    <text x="100" y="112" text-anchor="start" fill="#dc2626" font-size="16" font-weight="bold">+</text>
    <text x="100" y="139" text-anchor="start" fill="#2563eb" font-size="16" font-weight="bold">−</text>
    <text x="54" y="125" text-anchor="end" fill="#1f2937" font-size="14">20 V</text>
    <rect x="160" y="39" width="60" height="22" fill="#ffffff"/>
    <polyline points="160,50 170,50 175,41 185,59 195,41 205,59 210,50 220,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="190" y="32" text-anchor="middle" fill="#1f2937" font-size="14">R₁ = 10 Ω</text>
    <rect x="249" y="90" width="22" height="60" fill="#ffffff"/>
    <polyline points="260,90 260,100 251,105 269,115 251,125 269,135 260,140 260,150" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="240" y="125" text-anchor="end" fill="#1f2937" font-size="14">R₂ = 5 Ω</text>
    <circle cx="340" cy="120" r="18" fill="#ffffff" stroke="#1f2937" stroke-width="2"/>
    <line x1="340" y1="130" x2="340" y2="110" stroke="#1f2937" stroke-width="2" marker-end="url(#arrK)"/>
    <text x="368" y="125" text-anchor="start" fill="#1f2937" font-size="14">Is = 1 A</text>
    <text x="270" y="40" text-anchor="start" fill="#2563eb" font-size="14" font-weight="bold">A</text>
    <polyline points="210,190 210,198" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="198,198 222,198" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="202,203 218,203" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="206,208 214,208" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="210" y="228" text-anchor="middle" fill="#1f2937" font-size="12">referencia (0 V)</text>
  </svg>
  ```
- **Opciones / Formato de respuesta:**
  * Respuesta numérica en **V**. Tolerancia aceptada: **±0.01 V**.
- **Respuesta correcta:** **10 V**
- **Pista (opcional):** Corrientes que salen de A por resistores = 1 A inyectado.
- **Por qué es la respuesta correcta (explicación paso a paso):**
  1. LCK: (V_A − 20)/10 + V_A/5 = 1.
  2. Multiplicar por 10: V_A − 20 + 2V_A = 10 → 3V_A = 30.
  3. **V_A = 10 V**.
  4. Comprobación: (10−20)/10 = −1 A; 10/5 = 2 A; −1 + 2 = 1 A = Is ✔.

#### Ejercicio 6.3 — Opción Múltiple
- **Enunciado:** Con las corrientes de malla horarias I₁ e I₂, ¿qué corriente circula por el resistor compartido R₃ (de arriba hacia abajo)?
- **Diagrama del circuito:** dos mallas: izquierda con V = 16 V (+ arriba) y R₁ = 2 Ω; centro R₃ = 2 Ω compartido; derecha con R₂ = 1 Ω y sin fuente.
  ```svg
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 510 240" width="510" height="240" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#1f2937">
    <defs>
      <marker id="arrI" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker>
      <marker id="arrK" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f2937"/></marker>
      <marker id="arrB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker>
    </defs>
    <rect width="510" height="240" fill="#ffffff"/>
    <polyline points="100,50 400,50 400,190 100,190 100,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="230,50 230,190" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="230" cy="50" r="4" fill="#1f2937"/>
    <circle cx="230" cy="190" r="4" fill="#1f2937"/>
    <rect x="78" y="104" width="44" height="32" fill="#ffffff"/>
    <polyline points="100,104 100,114" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="100,126 100,136" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <line x1="84" y1="114" x2="116" y2="114" stroke="#1f2937" stroke-width="2"/>
    <line x1="91" y1="126" x2="109" y2="126" stroke="#1f2937" stroke-width="4"/>
    <text x="120" y="112" text-anchor="start" fill="#dc2626" font-size="16" font-weight="bold">+</text>
    <text x="120" y="139" text-anchor="start" fill="#2563eb" font-size="16" font-weight="bold">−</text>
    <text x="74" y="125" text-anchor="end" fill="#1f2937" font-size="14">V = 16 V</text>
    <rect x="135" y="39" width="60" height="22" fill="#ffffff"/>
    <polyline points="135,50 145,50 150,41 160,59 170,41 180,59 185,50 195,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="165" y="32" text-anchor="middle" fill="#1f2937" font-size="14">R₁ = 2 Ω</text>
    <rect x="285" y="39" width="60" height="22" fill="#ffffff"/>
    <polyline points="285,50 295,50 300,41 310,59 320,41 330,59 335,50 345,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="315" y="32" text-anchor="middle" fill="#1f2937" font-size="14">R₂ = 1 Ω</text>
    <rect x="219" y="90" width="22" height="60" fill="#ffffff"/>
    <polyline points="230,90 230,100 221,105 239,115 221,125 239,135 230,140 230,150" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="250" y="125" text-anchor="start" fill="#1f2937" font-size="14">R₃ = 2 Ω</text>
    <path d="M149,92 A16,16 0 1 1 165,108" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#arrI)"/>
    <text x="165" y="97" text-anchor="middle" fill="#dc2626" font-size="13" font-weight="bold">I₁</text>
    <path d="M304,92 A16,16 0 1 1 320,108" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#arrI)"/>
    <text x="320" y="97" text-anchor="middle" fill="#dc2626" font-size="13" font-weight="bold">I₂</text>
  </svg>
  ```
- **Opciones / Formato de respuesta:**
  * A) 4 A
  * B) 6 A
  * C) 2 A
  * D) 10 A
- **Respuesta correcta:** **C) 2 A**
- **Pista (opcional):** La corriente compartida es I₁ − I₂.
- **Por qué es la respuesta correcta (explicación paso a paso):**
  1. Malla 1: (2+2)I₁ − 2I₂ = 16 → 4I₁ − 2I₂ = 16.
  2. Malla 2: −2I₁ + (1+2)I₂ = 0 → I₂ = (2/3)I₁.
  3. Sustituir: 4I₁ − (4/3)I₁ = 16 → (8/3)I₁ = 16 → I₁ = 6 A; I₂ = 4 A.
  4. I_R3 = I₁ − I₂ = **2 A**.
  5. B) y A) son las corrientes de malla; D) es su suma.

#### Ejercicio 6.4 — Respuesta Numérica
- **Enunciado:** ¿Cuál es el voltaje en R₃ (positivo en la parte superior)? Usa el método de mallas.
- **Diagrama del circuito:** dos mallas: izquierda con V₁ = 10 V (+ arriba) y R₁ = 1 Ω; centro R₃ = 2 Ω compartido; derecha con R₂ = 3 Ω y V₂ = 3 V con + ARRIBA (se opone a la corriente horaria).
  ```svg
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 510 240" width="510" height="240" font-family="Arial, Helvetica, sans-serif" font-size="14" fill="#1f2937">
    <defs>
      <marker id="arrI" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker>
      <marker id="arrK" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1f2937"/></marker>
      <marker id="arrB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker>
    </defs>
    <rect width="510" height="240" fill="#ffffff"/>
    <polyline points="100,50 400,50 400,190 100,190 100,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="230,50 230,190" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="230" cy="50" r="4" fill="#1f2937"/>
    <circle cx="230" cy="190" r="4" fill="#1f2937"/>
    <rect x="78" y="104" width="44" height="32" fill="#ffffff"/>
    <polyline points="100,104 100,114" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="100,126 100,136" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <line x1="84" y1="114" x2="116" y2="114" stroke="#1f2937" stroke-width="2"/>
    <line x1="91" y1="126" x2="109" y2="126" stroke="#1f2937" stroke-width="4"/>
    <text x="120" y="112" text-anchor="start" fill="#dc2626" font-size="16" font-weight="bold">+</text>
    <text x="120" y="139" text-anchor="start" fill="#2563eb" font-size="16" font-weight="bold">−</text>
    <text x="74" y="125" text-anchor="end" fill="#1f2937" font-size="14">V₁ = 10 V</text>
    <rect x="135" y="39" width="60" height="22" fill="#ffffff"/>
    <polyline points="135,50 145,50 150,41 160,59 170,41 180,59 185,50 195,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="165" y="32" text-anchor="middle" fill="#1f2937" font-size="14">R₁ = 1 Ω</text>
    <rect x="285" y="39" width="60" height="22" fill="#ffffff"/>
    <polyline points="285,50 295,50 300,41 310,59 320,41 330,59 335,50 345,50" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="315" y="32" text-anchor="middle" fill="#1f2937" font-size="14">R₂ = 3 Ω</text>
    <rect x="219" y="90" width="22" height="60" fill="#ffffff"/>
    <polyline points="230,90 230,100 221,105 239,115 221,125 239,135 230,140 230,150" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <text x="250" y="125" text-anchor="start" fill="#1f2937" font-size="14">R₃ = 2 Ω</text>
    <rect x="378" y="104" width="44" height="32" fill="#ffffff"/>
    <polyline points="400,104 400,114" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <polyline points="400,126 400,136" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round"/>
    <line x1="384" y1="114" x2="416" y2="114" stroke="#1f2937" stroke-width="2"/>
    <line x1="391" y1="126" x2="409" y2="126" stroke="#1f2937" stroke-width="4"/>
    <text x="420" y="112" text-anchor="start" fill="#dc2626" font-size="16" font-weight="bold">+</text>
    <text x="420" y="139" text-anchor="start" fill="#2563eb" font-size="16" font-weight="bold">−</text>
    <text x="436" y="125" text-anchor="start" fill="#1f2937" font-size="14">V₂ = 3 V</text>
    <path d="M149,92 A16,16 0 1 1 165,108" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#arrI)"/>
    <text x="165" y="97" text-anchor="middle" fill="#dc2626" font-size="13" font-weight="bold">I₁</text>
    <path d="M304,92 A16,16 0 1 1 320,108" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#arrI)"/>
    <text x="320" y="97" text-anchor="middle" fill="#dc2626" font-size="13" font-weight="bold">I₂</text>
  </svg>
  ```
- **Opciones / Formato de respuesta:**
  * Respuesta numérica en **V**. Tolerancia aceptada: **±0.01 V**.
- **Respuesta correcta:** **6 V**
- **Pista (opcional):** En la malla 2, V₂ opone a I₂, por lo que va con signo negativo en el lado derecho de la ecuación.
- **Por qué es la respuesta correcta (explicación paso a paso):**
  1. Malla 1: (1+2)I₁ − 2I₂ = 10 → 3I₁ − 2I₂ = 10.
  2. Malla 2: −2I₁ + (3+2)I₂ = −3 → −2I₁ + 5I₂ = −3.
  3. Multiplicar (1) por 5 y (2) por 2: 15I₁ − 10I₂ = 50; −4I₁ + 10I₂ = −6. Sumando: 11I₁ = 44 → **I₁ = 4 A**.
  4. De (1): I₂ = (3·4 − 10)/2 = **1 A**.
  5. I_R3 = 4 − 1 = 3 A hacia abajo → V_R3 = 3 × 2 = **6 V**.
  6. Comprobación: V_T = 10 − 1·4 = 6 V; en la derecha 6 − 3·1 − 3 = 0 ✔.

---

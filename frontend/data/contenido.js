/* Banco verificado de VoltiQuest; fuente: docs/VoltiQuest_Contenido_CD.md. */
const UNIDADES = [
  {
    "id": 1,
    "nombre": "Fundamentos",
    "subtitulo": "Las bases de la electricidad",
    "niveles": [
      1,
      2
    ]
  },
  {
    "id": 2,
    "nombre": "Circuitos básicos",
    "subtitulo": "Cómo se conectan los elementos",
    "niveles": [
      3,
      4
    ]
  },
  {
    "id": 3,
    "nombre": "Análisis de circuitos",
    "subtitulo": "Leyes y métodos para resolver circuitos",
    "niveles": [
      5,
      6
    ]
  }
];

const NIVELES = [
    {
    "id": 1,
    "unidad": 1,
    "titulo": "Voltaje, corriente y resistencia",
    "explicacion": "El voltaje (V) es la diferencia de potencial que entrega una fuente (como una batería): es el “empuje” que mueve a las cargas por el circuito y se mide en volts (V). La corriente (I) es el flujo de cargas eléctricas a través de un conductor y se mide en amperes (A); por convención, la corriente convencional sale del terminal + de la fuente y regresa por el terminal −. La resistencia (R) es la oposición que un material o componente presenta al paso de la corriente y se mide en ohms (Ω).<br><br><strong>¿Cómo se miden?</strong> El voltaje se mide entre dos puntos: el voltímetro se conecta en paralelo con el componente. La corriente se mide con el amperímetro conectado en serie, de modo que la corriente pase por el instrumento. Los valores casi siempre traen prefijos (k = mil, m = milésima): hay que convertirlos a volts, amperes u ohms antes de trabajar con ellos. Cuando varios resistores están conectados uno tras otro (en serie), se pueden sustituir por una sola resistencia total R_T, que es la suma de todas.",
    "formulas": [
      "Unidades: voltaje → volt (V) · corriente → ampere (A) · resistencia → ohm (Ω)<span style='display:block;margin-top:6px;font-family:system-ui,sans-serif;font-size:.84rem;font-weight:500;line-height:1.55;color:#475569'><b>Donde:</b><br>• <b>Voltaje (V)</b>: el “empuje” que la fuente da a las cargas.<br>• <b>Corriente (I)</b>: cuántas cargas fluyen por el conductor.<br>• <b>Resistencia (R)</b>: qué tanto se opone el material al paso de la corriente.<br>• Las letras V, I y R nombran la magnitud; V, A y Ω son las unidades que se escriben junto al número (12 V, 3 A, 100 Ω).</span>",
      "Prefijos: 1 kΩ = 1000 Ω , 1 mA = 0.001 A , 1 mV = 0.001 V<span style='display:block;margin-top:6px;font-family:system-ui,sans-serif;font-size:.84rem;font-weight:500;line-height:1.55;color:#475569'><b>Donde:</b><br>• <b>k (kilo)</b> = mil: 1 kΩ = 1000 Ω.<br>• <b>m (mili)</b> = milésima parte: 1 mA = 0.001 A y 1 mV = 0.001 V.<br>• Convierte a ohms, amperes o volts antes de calcular.</span>",
      "Medición: voltímetro en PARALELO · amperímetro en SERIE<span style='display:block;margin-top:6px;font-family:system-ui,sans-serif;font-size:.84rem;font-weight:500;line-height:1.55;color:#475569'><b>Donde:</b><br>• <b>Voltímetro</b>: mide el voltaje entre dos puntos; se conecta en paralelo con el componente.<br>• <b>Amperímetro</b>: mide la corriente que lo atraviesa; se conecta en serie, dentro del camino de la corriente.</span>",
      "Serie: R_T = R₁ + R₂ + R₃ + …<span style='display:block;margin-top:6px;font-family:system-ui,sans-serif;font-size:.84rem;font-weight:500;line-height:1.55;color:#475569'><b>Donde:</b><br>• <b>R_T</b>: resistencia total o equivalente, la que sustituye a todos los resistores (Ω).<br>• <b>R₁, R₂, R₃</b>: el valor de cada resistor (Ω).<br>• <b>…</b>: si hay más resistores, se siguen sumando.</span>"
    ],
    "ejemplo": {
      "enunciado": "Una fuente de 12 V alimenta tres resistores conectados en serie: R₁ = 1 kΩ, R₂ = 2 kΩ y R₃ = 3 kΩ. ¿Cuál es la resistencia total R_T que ve la fuente?",
      "diagramas": [
        {
          "descripcion": "Lazo con una batería de 12 V (+ arriba) y tres resistores en serie sobre el alambre superior: R₁ = 1 kΩ, R₂ = 2 kΩ y R₃ = 3 kΩ; flecha roja I saliendo del terminal +.",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 160\" width=\"460\" height=\"160\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"14\" fill=\"#1f2937\">\n    <defs>\n      <marker id=\"arrI\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#dc2626\"/></marker>\n      <marker id=\"arrK\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#1f2937\"/></marker>\n      <marker id=\"arrB\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2563eb\"/></marker>\n    </defs>\n    <rect width=\"460\" height=\"160\" fill=\"#ffffff\"/>\n    <polyline points=\"70,60 430,60 430,130 70,130 70,60\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <rect x=\"48\" y=\"79\" width=\"44\" height=\"32\" fill=\"#ffffff\"/>\n    <polyline points=\"70,79 70,89\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"70,101 70,111\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <line x1=\"54\" y1=\"89\" x2=\"86\" y2=\"89\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n    <line x1=\"61\" y1=\"101\" x2=\"79\" y2=\"101\" stroke=\"#1f2937\" stroke-width=\"4\"/>\n    <text x=\"90\" y=\"87\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n    <text x=\"90\" y=\"114\" text-anchor=\"start\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n    <text x=\"44\" y=\"100\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">12 V</text>\n    <rect x=\"160\" y=\"49\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"160,60 170,60 175,51 185,69 195,51 205,69 210,60 220,60\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"190\" y=\"42\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₁ = 1 kΩ</text>\n    <rect x=\"250\" y=\"49\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"250,60 260,60 265,51 275,69 285,51 295,69 300,60 310,60\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"280\" y=\"42\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₂ = 2 kΩ</text>\n    <rect x=\"340\" y=\"49\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"340,60 350,60 355,51 365,69 375,51 385,69 390,60 400,60\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"370\" y=\"42\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₃ = 3 kΩ</text>\n    <line x1=\"100\" y1=\"60\" x2=\"140\" y2=\"60\" stroke=\"#dc2626\" stroke-width=\"2.5\" marker-end=\"url(#arrI)\"/>\n    <text x=\"120\" y=\"44\" text-anchor=\"middle\" fill=\"#dc2626\" font-size=\"14\" font-weight=\"bold\">I</text>\n  </svg>"
        }
      ],
      "pasos": [
        "Identifica la conexión: los tres resistores están uno tras otro, en un solo camino, por eso están en serie.",
        "Serie: R_T = R₁ + R₂ + R₃.",
        "Sustituye con los mismos prefijos: R_T = 1 kΩ + 2 kΩ + 3 kΩ = 6 kΩ.",
        "Conversión: 6 kΩ = 6 × 1000 = 6000 Ω.",
        "Comprobación: R_T es mayor que cualquiera de los resistores (6 kΩ > 3 kΩ) ✔.",
        "Resultado: R_T = 6 kΩ = 6000 Ω."
      ],
      "resultado": "R_T = 6 kΩ (6000 Ω)"
    }
  },
  {
    "id": 2,
    "unidad": 1,
    "titulo": "Ley de Ohm y potencia",
    "explicacion": "La Ley de Ohm dice que en un resistor la corriente es proporcional al voltaje aplicado e inversamente proporcional a su resistencia. La potencia es la rapidez con la que se transforma energía eléctrica (en un resistor, en calor): se mide en watts (1 W = 1 J/s). Combinando ambas leyes se obtienen tres formas equivalentes de calcular potencia.",
    "formulas": [
      "V = I · R  ,  I = V / R  ,  R = V / I<span style='display:block;margin-top:6px;font-family:system-ui,sans-serif;font-size:.84rem;font-weight:500;line-height:1.55;color:#475569'><b>Donde:</b><br>• <b>V</b>: voltaje en el resistor, en volts (V).<br>• <b>I</b>: corriente que pasa por el resistor, en amperes (A).<br>• <b>R</b>: resistencia del resistor, en ohms (Ω).<br>• Son la misma ley (Ley de Ohm) despejada de tres formas: usa la que tenga como incógnita lo que buscas.</span>",
      "Potencia: P = V  ,  I = I²  ,  R = V² / R  (W)<span style='display:block;margin-top:6px;font-family:system-ui,sans-serif;font-size:.84rem;font-weight:500;line-height:1.55;color:#475569'><b>Donde:</b><br>• <b>P</b>: potencia que disipa el resistor, en watts (W).<br>• <b>I²</b>: la corriente multiplicada por sí misma (I × I). <b>V²</b>: el voltaje multiplicado por sí mismo (V × V).<br>• Las tres formas dan el mismo resultado: elige la que use los datos que ya conoces.</span>",
      "Energía: W = P · t  (J, con t en s)<span style='display:block;margin-top:6px;font-family:system-ui,sans-serif;font-size:.84rem;font-weight:500;line-height:1.55;color:#475569'><b>Donde:</b><br>• <b>W</b>: energía consumida, en joules (J). Aquí W es energía, no watts.<br>• <b>P</b>: potencia, en watts (W).<br>• <b>t</b>: tiempo que funciona, en segundos (s).</span>",
      "Prefijos: 1 mA = 10⁻³ A , 1 kΩ = 10³ Ω<span style='display:block;margin-top:6px;font-family:system-ui,sans-serif;font-size:.84rem;font-weight:500;line-height:1.55;color:#475569'><b>Donde:</b><br>• <b>m (mili)</b> = 10⁻³ = 0.001.<br>• <b>k (kilo)</b> = 10³ = 1000.<br>• Pasa todo a unidades base (V, A, Ω) antes de aplicar las fórmulas.</span>"
    ],
    "ejemplo": {
      "enunciado": "Una batería de 24 V se conecta a un resistor de 8 Ω. Calcula la corriente y la potencia que disipa el resistor.",
      "diagramas": [
        {
          "descripcion": "lazo simple: batería de 24 V (+ arriba), resistor R = 8 Ω en el alambre superior, flecha roja I = ? sentido horario.",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 240\" width=\"420\" height=\"240\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"14\" fill=\"#1f2937\">\n      <defs>\n        <marker id=\"arrI\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#dc2626\"/></marker>\n        <marker id=\"arrK\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#1f2937\"/></marker>\n        <marker id=\"arrB\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2563eb\"/></marker>\n      </defs>\n      <rect width=\"420\" height=\"240\" fill=\"#ffffff\"/>\n      <polyline points=\"80,50 340,50 340,190 80,190 80,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <rect x=\"58\" y=\"104\" width=\"44\" height=\"32\" fill=\"#ffffff\"/>\n      <polyline points=\"80,104 80,114\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <polyline points=\"80,126 80,136\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <line x1=\"64\" y1=\"114\" x2=\"96\" y2=\"114\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n      <line x1=\"71\" y1=\"126\" x2=\"89\" y2=\"126\" stroke=\"#1f2937\" stroke-width=\"4\"/>\n      <text x=\"100\" y=\"112\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n      <text x=\"100\" y=\"139\" text-anchor=\"start\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n      <text x=\"54\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">24 V</text>\n      <rect x=\"200\" y=\"39\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n      <polyline points=\"200,50 210,50 215,41 225,59 235,41 245,59 250,50 260,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <text x=\"230\" y=\"32\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R = 8 Ω</text>\n      <line x1=\"105\" y1=\"50\" x2=\"145\" y2=\"50\" stroke=\"#dc2626\" stroke-width=\"2.5\" marker-end=\"url(#arrI)\"/>\n      <text x=\"125\" y=\"34\" text-anchor=\"middle\" fill=\"#dc2626\" font-size=\"14\" font-weight=\"bold\">I = ?</text>\n    </svg>"
        }
      ],
      "pasos": [
        "Corriente: I = V/R = 24 / 8 = 3 A.",
        "Potencia: P = V·I = 24 × 3 = 72 W.",
        "Comprobación con otras fórmulas: I²R = 3² × 8 = 72 W ✔; V²/R = 576 / 8 = 72 W ✔.",
        "Resultado: I = 3 A, P = 72 W."
      ],
      "resultado": "I = 3 A, P = 72 W."
    }
  },
  {
    "id": 3,
    "unidad": 2,
    "titulo": "Serie y paralelo",
    "explicacion": "En serie los elementos comparten un único camino: misma corriente en todos, los voltajes se suman y las resistencias se suman. En paralelo los elementos comparten los mismos dos nodos: mismo voltaje en todos, las corrientes se suman y la resistencia equivalente es siempre menor que la menor de las ramas. En circuitos mixtos se reduce paso a paso y luego se \"regresa\" calculando corrientes y voltajes.",
    "formulas": [
      "Serie: R_T = R₁ + R₂ + … + Rₙ<span style='display:block;margin-top:6px;font-family:system-ui,sans-serif;font-size:.84rem;font-weight:500;line-height:1.55;color:#475569'><b>Donde:</b><br>• <b>R_T</b>: resistencia total o equivalente (también se escribe R_eq), en Ω.<br>• <b>R₁, R₂, … Rₙ</b>: cada resistor del camino; <b>n</b> es cuántos hay.<br>• En serie todos comparten la misma corriente y los voltajes se suman.</span>",
      "Paralelo: R_T = <span class=\"frac\"><span class=\"frac-num\">1</span><span class=\"frac-den\">1/R₁ + 1/R₂ + … + 1/Rₙ</span></span><span style='display:block;margin-top:6px;font-family:system-ui,sans-serif;font-size:.84rem;font-weight:500;line-height:1.55;color:#475569'><b>Donde:</b><br>• <b>R_T</b>: resistencia total o equivalente de las ramas en paralelo (Ω).<br>• <b>1/R₁, 1/R₂, … 1/Rₙ</b>: el inverso de cada rama (1 dividido entre su resistencia).<br>• Se suman los inversos (denominador) y al final se invierte el resultado (el 1 de arriba).<br>• En paralelo todas las ramas tienen el mismo voltaje y R_T es menor que la menor de las ramas.</span>"
    ],
    "ejemplo": {
      "enunciado": "Una fuente de 24 V alimenta a R₁ = 4 Ω en serie con el paralelo de R₂ = 6 Ω y R₃ = 12 Ω. Calcula la resistencia equivalente, la corriente total, el voltaje en el paralelo y las corrientes por R₂ y R₃.",
      "diagramas": [
        {
          "descripcion": "batería de 24 V a la izquierda (+ arriba); R₁ = 4 Ω en el alambre superior; después del nodo superior, R₂ = 6 Ω y R₃ = 12 Ω en ramas verticales en paralelo hasta el nodo inferior que regresa a la batería. Flecha roja I = corriente total.",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 240\" width=\"440\" height=\"240\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"14\" fill=\"#1f2937\">\n      <defs>\n        <marker id=\"arrI\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#dc2626\"/></marker>\n        <marker id=\"arrK\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#1f2937\"/></marker>\n        <marker id=\"arrB\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2563eb\"/></marker>\n      </defs>\n      <rect width=\"440\" height=\"240\" fill=\"#ffffff\"/>\n      <polyline points=\"80,50 340,50 340,190 80,190 80,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <polyline points=\"260,50 260,190\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <circle cx=\"260\" cy=\"50\" r=\"4\" fill=\"#1f2937\"/>\n      <circle cx=\"260\" cy=\"190\" r=\"4\" fill=\"#1f2937\"/>\n      <rect x=\"58\" y=\"104\" width=\"44\" height=\"32\" fill=\"#ffffff\"/>\n      <polyline points=\"80,104 80,114\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <polyline points=\"80,126 80,136\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <line x1=\"64\" y1=\"114\" x2=\"96\" y2=\"114\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n      <line x1=\"71\" y1=\"126\" x2=\"89\" y2=\"126\" stroke=\"#1f2937\" stroke-width=\"4\"/>\n      <text x=\"100\" y=\"112\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n      <text x=\"100\" y=\"139\" text-anchor=\"start\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n      <text x=\"54\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">24 V</text>\n      <rect x=\"160\" y=\"39\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n      <polyline points=\"160,50 170,50 175,41 185,59 195,41 205,59 210,50 220,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <text x=\"190\" y=\"32\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₁ = 4 Ω</text>\n      <rect x=\"249\" y=\"90\" width=\"22\" height=\"60\" fill=\"#ffffff\"/>\n      <polyline points=\"260,90 260,100 251,105 269,115 251,125 269,135 260,140 260,150\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <text x=\"240\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">R₂ = 6 Ω</text>\n      <rect x=\"329\" y=\"90\" width=\"22\" height=\"60\" fill=\"#ffffff\"/>\n      <polyline points=\"340,90 340,100 331,105 349,115 331,125 349,135 340,140 340,150\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <text x=\"360\" y=\"125\" text-anchor=\"start\" fill=\"#1f2937\" font-size=\"14\">R₃ = 12 Ω</text>\n      <line x1=\"105\" y1=\"50\" x2=\"145\" y2=\"50\" stroke=\"#dc2626\" stroke-width=\"2.5\" marker-end=\"url(#arrI)\"/>\n      <text x=\"125\" y=\"34\" text-anchor=\"middle\" fill=\"#dc2626\" font-size=\"14\" font-weight=\"bold\">I</text>\n    </svg>"
        }
      ],
      "pasos": [
        "Paralelo: R₂₃ = 1 / (1/6 + 1/12) = 4 Ω.",
        "Equivalente: R_eq = R₁ + R₂₃ = 4 + 4 = 8 Ω.",
        "Corriente total: I = V/R_eq = 24/8 = 3 A.",
        "Voltaje en el paralelo: V₂₃ = I·R₂₃ = 3 × 4 = 12 V.",
        "Corrientes: I₂ = 12/6 = 2 A, I₃ = 12/12 = 1 A.",
        "Comprobación: I₂ + I₃ = 3 A = I ✔;   V_R1 + V₂₃ = 12 + 12 = 24 V ✔."
      ],
      "resultado": ""
    }
  },
  {
    "id": 4,
    "unidad": 2,
    "titulo": "Divisores de voltaje y corriente",
    "explicacion": "Un divisor de voltaje reparte el voltaje de una fuente entre resistores en serie en proporción a cada resistencia (más resistencia → más voltaje). Un divisor de corriente reparte la corriente total entre ramas en paralelo: la rama con menos resistencia recibe más corriente. Atención: en el divisor de corriente de dos ramas, la corriente de una rama usa en el numerador la resistencia de la OTRA rama.<br><br><strong>¿Cómo se mide el voltaje y la corriente en estos circuitos?</strong> El voltaje siempre se mide entre dos puntos: el voltímetro se conecta en paralelo con el resistor, con la punta positiva (+) del lado de mayor potencial (por donde entra la corriente) y la negativa (−) del otro lado. Cuando el problema pide el voltaje de un nodo “respecto a tierra” (por ejemplo V_A), se mide entre ese nodo y la tierra (0 V); por eso V_A es la suma de los voltajes de los resistores que hay entre A y tierra. En un divisor de voltaje (serie) cada resistor tiene su propio voltaje y la corriente es la misma. En un divisor de corriente (paralelo) pasa lo contrario: todas las ramas tienen el mismo voltaje y lo que cambia es la corriente de cada una, que se mide con un amperímetro conectado en serie con esa rama.",    
    "formulas": [
      "Divisor de voltaje: Vₓ = V_s · Rₓ / (R₁ + R₂ + … + Rₙ)<span style='display:block;margin-top:6px;font-family:system-ui,sans-serif;font-size:.84rem;font-weight:500;line-height:1.55;color:#475569'><b>Donde:</b><br>• <b>Vₓ</b>: el voltaje que buscas, el del resistor Rₓ (V).<br>• <b>V_s</b>: voltaje de la fuente, el total que se va a repartir (V).<br>• <b>Rₓ</b>: el resistor del que quieres el voltaje (Ω).<br>• <b>R₁ + R₂ + … + Rₙ</b>: suma de todas las resistencias en serie, es decir, la resistencia total (Ω).<br>• A mayor resistencia, mayor porción del voltaje.</span>",
      "Divisor de corriente (2 ramas): I₁ = I_T · R₂ / (R₁ + R₂) , I₂ = I_T · R₁ / (R₁ + R₂)<span style='display:block;margin-top:6px;font-family:system-ui,sans-serif;font-size:.84rem;font-weight:500;line-height:1.55;color:#475569'><b>Donde:</b><br>• <b>I_T</b>: corriente total que llega al nodo y se reparte (A).<br>• <b>I₁, I₂</b>: corriente que pasa por cada rama (A).<br>• <b>R₁, R₂</b>: resistencia de cada rama (Ω).<br>• Cuidado: para I₁ el numerador lleva R₂ (la OTRA rama). La rama con menos resistencia recibe más corriente.</span>",
      "Divisor de voltaje con carga: usar R₂ ∥ R_L en lugar de R₂ (R_eq = 1 / (1/R₂ + 1/R_L))<span style='display:block;margin-top:6px;font-family:system-ui,sans-serif;font-size:.84rem;font-weight:500;line-height:1.55;color:#475569'><b>Donde:</b><br>• <b>R_L</b>: resistencia de la carga, lo que se conecta a la salida del divisor (Ω).<br>• <b>∥</b>: significa “en paralelo con”. <b>R₂ ∥ R_L</b> es R₂ y la carga conectadas en paralelo.<br>• <b>R_eq</b>: resistencia equivalente de ese paralelo; es la que se usa en lugar de R₂ en la fórmula del divisor.<br>• <b>V_out</b> (voltaje de salida) es el voltaje en la carga.</span>"
    ],
    "ejemplo": {
      "enunciado": "(a) Con una fuente de 12 V, R₁ = 10 kΩ y R₂ = 20 kΩ en serie, calcula V₂ y V₁. (b) Una fuente de corriente de 9 mA alimenta a R₃ = 1 kΩ en paralelo con R₄ = 2 kΩ; calcula I₃ e I₄.",
      "diagramas": [
        {
          "descripcion": "(a) lazo serie: batería de 12 V, R₁ = 10 kΩ arriba y R₂ = 20 kΩ a la derecha; se mide V₂ en R₂ (+ arriba). (b) fuente de corriente de 9 mA (flecha hacia arriba) alimentando dos ramas en paralelo, R₃ = 1 kΩ y R₄ = 2 kΩ, con flechas I₃ e I₄ hacia abajo.",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 240\" width=\"460\" height=\"240\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"14\" fill=\"#1f2937\">\n      <defs>\n        <marker id=\"arrI\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#dc2626\"/></marker>\n        <marker id=\"arrK\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#1f2937\"/></marker>\n        <marker id=\"arrB\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2563eb\"/></marker>\n      </defs>\n      <rect width=\"460\" height=\"240\" fill=\"#ffffff\"/>\n      <polyline points=\"80,50 340,50 340,190 80,190 80,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <rect x=\"58\" y=\"104\" width=\"44\" height=\"32\" fill=\"#ffffff\"/>\n      <polyline points=\"80,104 80,114\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <polyline points=\"80,126 80,136\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <line x1=\"64\" y1=\"114\" x2=\"96\" y2=\"114\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n      <line x1=\"71\" y1=\"126\" x2=\"89\" y2=\"126\" stroke=\"#1f2937\" stroke-width=\"4\"/>\n      <text x=\"100\" y=\"112\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n      <text x=\"100\" y=\"139\" text-anchor=\"start\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n      <text x=\"54\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">12 V</text>\n      <rect x=\"180\" y=\"39\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n      <polyline points=\"180,50 190,50 195,41 205,59 215,41 225,59 230,50 240,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <text x=\"210\" y=\"32\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₁ = 10 kΩ</text>\n      <rect x=\"329\" y=\"90\" width=\"22\" height=\"60\" fill=\"#ffffff\"/>\n      <polyline points=\"340,90 340,100 331,105 349,115 331,125 349,135 340,140 340,150\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <text x=\"360\" y=\"125\" text-anchor=\"start\" fill=\"#1f2937\" font-size=\"14\">R₂ = 20 kΩ</text>\n      <line x1=\"105\" y1=\"50\" x2=\"145\" y2=\"50\" stroke=\"#dc2626\" stroke-width=\"2.5\" marker-end=\"url(#arrI)\"/>\n      <text x=\"125\" y=\"34\" text-anchor=\"middle\" fill=\"#dc2626\" font-size=\"14\" font-weight=\"bold\">I</text>\n      <line x1=\"300\" y1=\"150\" x2=\"300\" y2=\"92\" stroke=\"#2563eb\" stroke-width=\"2\" stroke-dasharray=\"5,3\" marker-end=\"url(#arrB)\"/>\n      <text x=\"300\" y=\"86\" text-anchor=\"middle\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n      <text x=\"300\" y=\"166\" text-anchor=\"middle\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n      <text x=\"290\" y=\"126\" text-anchor=\"end\" fill=\"#2563eb\" font-size=\"14\" font-weight=\"bold\">V₂ = ?</text>\n    </svg>"
        },
        {
          "descripcion": "(a) lazo serie: batería de 12 V, R₁ = 10 kΩ arriba y R₂ = 20 kΩ a la derecha; se mide V₂ en R₂ (+ arriba). (b) fuente de corriente de 9 mA (flecha hacia arriba) alimentando dos ramas en paralelo, R₃ = 1 kΩ y R₄ = 2 kΩ, con flechas I₃ e I₄ hacia abajo.",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 240\" width=\"420\" height=\"240\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"14\" fill=\"#1f2937\">\n      <defs>\n        <marker id=\"arrI\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#dc2626\"/></marker>\n        <marker id=\"arrK\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#1f2937\"/></marker>\n        <marker id=\"arrB\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2563eb\"/></marker>\n      </defs>\n      <rect width=\"420\" height=\"240\" fill=\"#ffffff\"/>\n      <polyline points=\"80,50 300,50 300,190 80,190 80,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <polyline points=\"200,50 200,190\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <circle cx=\"200\" cy=\"50\" r=\"4\" fill=\"#1f2937\"/>\n      <circle cx=\"200\" cy=\"190\" r=\"4\" fill=\"#1f2937\"/>\n      <circle cx=\"80\" cy=\"120\" r=\"18\" fill=\"#ffffff\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n      <line x1=\"80\" y1=\"130\" x2=\"80\" y2=\"110\" stroke=\"#1f2937\" stroke-width=\"2\" marker-end=\"url(#arrK)\"/>\n      <text x=\"52\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">9 mA</text>\n      <rect x=\"189\" y=\"90\" width=\"22\" height=\"60\" fill=\"#ffffff\"/>\n      <polyline points=\"200,90 200,100 191,105 209,115 191,125 209,135 200,140 200,150\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <text x=\"180\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">R₃ = 1 kΩ</text>\n      <rect x=\"289\" y=\"90\" width=\"22\" height=\"60\" fill=\"#ffffff\"/>\n      <polyline points=\"300,90 300,100 291,105 309,115 291,125 309,135 300,140 300,150\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <text x=\"320\" y=\"125\" text-anchor=\"start\" fill=\"#1f2937\" font-size=\"14\">R₄ = 2 kΩ</text>\n      <line x1=\"200\" y1=\"60\" x2=\"200\" y2=\"84\" stroke=\"#dc2626\" stroke-width=\"2.5\" marker-end=\"url(#arrI)\"/>\n      <text x=\"212\" y=\"78\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"14\" font-weight=\"bold\">I₃ = ?</text>\n      <line x1=\"300\" y1=\"60\" x2=\"300\" y2=\"84\" stroke=\"#dc2626\" stroke-width=\"2.5\" marker-end=\"url(#arrI)\"/>\n      <text x=\"312\" y=\"78\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"14\" font-weight=\"bold\">I₄ = ?</text>\n    </svg>"
        }
      ],
      "pasos": [
        "(a) V₂ = 12 · 20/(10+20) = 12 · 2/3 = 8 V; V₁ = 12 · 10/30 = 4 V. Comprobación: 4 + 8 = 12 V ✔.",
        "(b) I₃ = 9 mA · R₄/(R₃+R₄) = 9 · 2/3 = 6 mA; I₄ = 9 · R₃/(R₃+R₄) = 9 · 1/3 = 3 mA.",
        "Comprobación: 6 + 3 = 9 mA ✔; V = 6 mA·1 kΩ = 6 V = 3 mA·2 kΩ ✔ (mismo voltaje en paralelo).",
        "Nota: la rama de 1 kΩ (menor resistencia) lleva más corriente."
      ],
      "resultado": ""
    }
  },
  {
    "id": 5,
    "unidad": 3,
    "titulo": "Leyes de Kirchhoff",
    "explicacion": "La Ley de Corrientes de Kirchhoff (LCK) dice que en cualquier nodo la suma de corrientes que entran es igual a la suma de las que salen (la carga no se acumula). La Ley de Voltajes de Kirchhoff (LVK) dice que al recorrer cualquier lazo cerrado la suma algebraica de subidas y bajadas de voltaje es cero. Convención: se elige un sentido de recorrido; pasar de − a + por una fuente es una subida (+); pasar por un resistor en el sentido de la corriente es una bajada (−). Si la corriente sale negativa, simplemente va en sentido contrario al supuesto.",
    "formulas": [
      "LCK: ΣI_entran = ΣI_salen  (o ΣI = 0 en el nodo)<span style='display:block;margin-top:6px;font-family:system-ui,sans-serif;font-size:.84rem;font-weight:500;line-height:1.55;color:#475569'><b>Donde:</b><br>• <b>LCK</b>: Ley de Corrientes de Kirchhoff.<br>• <b>Σ</b> (sigma): significa “suma de”.<br>• <b>I_entran / I_salen</b>: las corrientes que llegan al nodo y las que se van de él (A).<br>• <b>Nodo</b>: punto donde se unen dos o más ramas. La carga no se acumula: lo que entra, sale.</span>",
      "LVK: ΣV = 0 en un lazo cerrado<span style='display:block;margin-top:6px;font-family:system-ui,sans-serif;font-size:.84rem;font-weight:500;line-height:1.55;color:#475569'><b>Donde:</b><br>• <b>LVK</b>: Ley de Voltajes de Kirchhoff.<br>• <b>ΣV</b>: suma de todos los voltajes del lazo, cada uno con su signo (V).<br>• <b>Lazo cerrado</b>: recorrido que sale de un punto y regresa a él.<br>• Las subidas (fuentes, de − a +) suman; las bajadas (resistores) restan.</span>",
      "Lazo de una corriente: ΣV_fuentes = I · ΣR  (considerando polaridades)<span style='display:block;margin-top:6px;font-family:system-ui,sans-serif;font-size:.84rem;font-weight:500;line-height:1.55;color:#475569'><b>Donde:</b><br>• <b>ΣV_fuentes</b>: suma de los voltajes de las fuentes, con signo según su polaridad en el sentido del recorrido (V).<br>• <b>I</b>: la corriente única del lazo (A).<br>• <b>ΣR</b>: suma de todas las resistencias del lazo (Ω).<br>• Si I sale negativa, va en sentido contrario al que supusiste.</span>"
    ],
    "ejemplo": {
      "enunciado": "En el lazo, V₁ = 20 V, V₂ = 8 V (opuesta a V₁), R₁ = 2 Ω y R₂ = 4 Ω. Usa LVK para hallar la corriente I y los voltajes en cada resistor.",
      "diagramas": [
        {
          "descripcion": "lazo cerrado: V₁ = 20 V a la izquierda (+ arriba), R₁ = 2 Ω arriba, V₂ = 8 V a la derecha (+ arriba, es decir, opuesta a V₁ en el recorrido horario) y R₂ = 4 Ω abajo. Se supone corriente I en sentido horario (flecha circular roja).",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 240\" width=\"480\" height=\"240\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"14\" fill=\"#1f2937\">\n      <defs>\n        <marker id=\"arrI\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#dc2626\"/></marker>\n        <marker id=\"arrK\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#1f2937\"/></marker>\n        <marker id=\"arrB\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2563eb\"/></marker>\n      </defs>\n      <rect width=\"480\" height=\"240\" fill=\"#ffffff\"/>\n      <polyline points=\"110,50 370,50 370,190 110,190 110,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <rect x=\"88\" y=\"104\" width=\"44\" height=\"32\" fill=\"#ffffff\"/>\n      <polyline points=\"110,104 110,114\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <polyline points=\"110,126 110,136\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <line x1=\"94\" y1=\"114\" x2=\"126\" y2=\"114\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n      <line x1=\"101\" y1=\"126\" x2=\"119\" y2=\"126\" stroke=\"#1f2937\" stroke-width=\"4\"/>\n      <text x=\"130\" y=\"112\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n      <text x=\"130\" y=\"139\" text-anchor=\"start\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n      <text x=\"84\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">V₁ = 20 V</text>\n      <rect x=\"348\" y=\"104\" width=\"44\" height=\"32\" fill=\"#ffffff\"/>\n      <polyline points=\"370,104 370,114\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <polyline points=\"370,126 370,136\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <line x1=\"354\" y1=\"114\" x2=\"386\" y2=\"114\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n      <line x1=\"361\" y1=\"126\" x2=\"379\" y2=\"126\" stroke=\"#1f2937\" stroke-width=\"4\"/>\n      <text x=\"390\" y=\"112\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n      <text x=\"390\" y=\"139\" text-anchor=\"start\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n      <text x=\"406\" y=\"125\" text-anchor=\"start\" fill=\"#1f2937\" font-size=\"14\">V₂ = 8 V</text>\n      <rect x=\"210\" y=\"39\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n      <polyline points=\"210,50 220,50 225,41 235,59 245,41 255,59 260,50 270,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <text x=\"240\" y=\"32\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₁ = 2 Ω</text>\n      <rect x=\"210\" y=\"179\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n      <polyline points=\"210,190 220,190 225,181 235,199 245,181 255,199 260,190 270,190\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <text x=\"240\" y=\"222\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₂ = 4 Ω</text>\n      <path d=\"M222,120 A18,18 0 1 1 240,138\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\" marker-end=\"url(#arrI)\"/>\n      <text x=\"240\" y=\"125\" text-anchor=\"middle\" fill=\"#dc2626\" font-size=\"13\" font-weight=\"bold\">I</text>\n      <text x=\"240\" y=\"160\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"12\">lazo en sentido horario</text>\n    </svg>"
        }
      ],
      "pasos": [
        "Recorrido horario empezando por V₁: sube 20 V; baja en R₁ (2I); en V₂ se entra por + y se sale por −, así que baja 8 V; baja en R₂ (4I).",
        "LVK: +20 − 2I − 8 − 4I = 0  →  12 = 6I  →  I = 2 A (positiva: el sentido horario supuesto es correcto).",
        "V_R1 = 2 × 2 = 4 V; V_R2 = 4 × 2 = 8 V.",
        "Comprobación: 20 − 4 − 8 − 8 = 0 ✔."
      ],
      "resultado": ""
    }
  },
  {
    "id": 6,
    "unidad": 3,
    "titulo": "Introducción a nodos y mallas",
    "explicacion": "Son dos métodos sistemáticos que usan Kirchhoff para circuitos con varios lazos. Método nodal: se elige un nodo de referencia (0 V), las incógnitas son los voltajes de los demás nodos y se escribe una LCK por nodo (útil con ramas en paralelo y fuentes de corriente). Método de mallas: se asigna una corriente de malla en sentido horario a cada lazo y se escribe una LVK por malla; un resistor compartido lleva (I_a − I_b) (útil con lazos en serie y fuentes de voltaje).",
    "formulas": [
      "Nodal: Σ (V_A − V_k)/R_k  =  corriente inyectada al nodo A (corrientes que SALEN del nodo = fuentes que entran)<span style='display:block;margin-top:6px;font-family:system-ui,sans-serif;font-size:.84rem;font-weight:500;line-height:1.55;color:#475569'><b>Donde:</b><br>• <b>V_A</b>: voltaje del nodo A respecto a la referencia de 0 V (V).<br>• <b>V_k</b>: voltaje del nodo vecino (o de la fuente) conectado a A por el resistor R_k (V).<br>• <b>(V_A − V_k)/R_k</b>: corriente que sale de A por esa rama (Ley de Ohm).<br>• <b>Σ</b>: se suman todas las ramas conectadas a A. A la derecha va la corriente que una fuente de corriente mete al nodo (0 si no hay).</span>",
      "Mallas (2 mallas, resistor compartido R₃): (R₁+R₃)·I₁ − R₃·I₂ = ΣV_subidas₁  y  −R₃·I₁ + (R₂+R₃)·I₂ = ΣV_subidas₂<span style='display:block;margin-top:6px;font-family:system-ui,sans-serif;font-size:.84rem;font-weight:500;line-height:1.55;color:#475569'><b>Donde:</b><br>• <b>I₁, I₂</b>: corrientes de malla, cada una en sentido horario dentro de su malla (A).<br>• <b>R₁, R₂</b>: resistores propios de cada malla. <b>R₃</b>: el resistor que comparten las dos mallas (Ω).<br>• <b>(R₁+R₃)</b>: suma de las resistencias por donde pasa I₁. <b>(R₂+R₃)</b>: lo mismo para I₂.<br>• <b>ΣV_subidas</b>: suma de las fuentes que empujan en el sentido de esa corriente (V).<br>• El signo − en R₃·I₂ aparece porque I₂ cruza R₃ en sentido contrario a I₁.</span>",
      "Corriente en el resistor compartido: I_R3 = I₁ − I₂<span style='display:block;margin-top:6px;font-family:system-ui,sans-serif;font-size:.84rem;font-weight:500;line-height:1.55;color:#475569'><b>Donde:</b><br>• <b>I_R3</b>: corriente real que pasa por R₃ (A).<br>• <b>I₁ − I₂</b>: se restan porque en R₃ las dos corrientes de malla van en sentidos opuestos.<br>• Si el resultado es positivo, la corriente va en el sentido de I₁; si es negativo, en el de I₂.</span>"
    ],
    "ejemplo": {
      "enunciado": "Dos mallas comparten R₃ = 2 Ω. V₁ = 12 V, R₁ = 2 Ω, R₂ = 4 Ω, V₂ = 4 V. Con corrientes de malla I₁ e I₂ horarias, calcula I₁, I₂ y el voltaje en R₃. Verifica con el método nodal.",
      "diagramas": [
        {
          "descripcion": "dos mallas lado a lado. Izquierda: V₁ = 12 V (+ arriba) y R₁ = 2 Ω en el alambre superior. Centro: R₃ = 2 Ω vertical compartido. Derecha: R₂ = 4 Ω en el alambre superior y V₂ = 4 V (+ ABAJO, de modo que ayuda a la corriente horaria). Flechas circulares rojas I₁ e I₂ (horarias).",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 510 240\" width=\"510\" height=\"240\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"14\" fill=\"#1f2937\">\n      <defs>\n        <marker id=\"arrI\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#dc2626\"/></marker>\n        <marker id=\"arrK\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#1f2937\"/></marker>\n        <marker id=\"arrB\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2563eb\"/></marker>\n      </defs>\n      <rect width=\"510\" height=\"240\" fill=\"#ffffff\"/>\n      <polyline points=\"100,50 400,50 400,190 100,190 100,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <polyline points=\"230,50 230,190\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <circle cx=\"230\" cy=\"50\" r=\"4\" fill=\"#1f2937\"/>\n      <circle cx=\"230\" cy=\"190\" r=\"4\" fill=\"#1f2937\"/>\n      <rect x=\"78\" y=\"104\" width=\"44\" height=\"32\" fill=\"#ffffff\"/>\n      <polyline points=\"100,104 100,114\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <polyline points=\"100,126 100,136\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <line x1=\"84\" y1=\"114\" x2=\"116\" y2=\"114\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n      <line x1=\"91\" y1=\"126\" x2=\"109\" y2=\"126\" stroke=\"#1f2937\" stroke-width=\"4\"/>\n      <text x=\"120\" y=\"112\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n      <text x=\"120\" y=\"139\" text-anchor=\"start\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n      <text x=\"74\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">V₁ = 12 V</text>\n      <rect x=\"135\" y=\"39\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n      <polyline points=\"135,50 145,50 150,41 160,59 170,41 180,59 185,50 195,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <text x=\"165\" y=\"32\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₁ = 2 Ω</text>\n      <rect x=\"285\" y=\"39\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n      <polyline points=\"285,50 295,50 300,41 310,59 320,41 330,59 335,50 345,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <text x=\"315\" y=\"32\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₂ = 4 Ω</text>\n      <rect x=\"219\" y=\"90\" width=\"22\" height=\"60\" fill=\"#ffffff\"/>\n      <polyline points=\"230,90 230,100 221,105 239,115 221,125 239,135 230,140 230,150\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <text x=\"250\" y=\"125\" text-anchor=\"start\" fill=\"#1f2937\" font-size=\"14\">R₃ = 2 Ω</text>\n      <rect x=\"378\" y=\"104\" width=\"44\" height=\"32\" fill=\"#ffffff\"/>\n      <polyline points=\"400,104 400,114\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <polyline points=\"400,126 400,136\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n      <line x1=\"391\" y1=\"114\" x2=\"409\" y2=\"114\" stroke=\"#1f2937\" stroke-width=\"4\"/>\n      <line x1=\"384\" y1=\"126\" x2=\"416\" y2=\"126\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n      <text x=\"420\" y=\"112\" text-anchor=\"start\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n      <text x=\"420\" y=\"139\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n      <text x=\"436\" y=\"125\" text-anchor=\"start\" fill=\"#1f2937\" font-size=\"14\">V₂ = 4 V</text>\n      <path d=\"M149,92 A16,16 0 1 1 165,108\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\" marker-end=\"url(#arrI)\"/>\n      <text x=\"165\" y=\"97\" text-anchor=\"middle\" fill=\"#dc2626\" font-size=\"13\" font-weight=\"bold\">I₁</text>\n      <path d=\"M304,92 A16,16 0 1 1 320,108\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\" marker-end=\"url(#arrI)\"/>\n      <text x=\"320\" y=\"97\" text-anchor=\"middle\" fill=\"#dc2626\" font-size=\"13\" font-weight=\"bold\">I₂</text>\n    </svg>"
        }
      ],
      "pasos": [
        "Malla 1: (2+2)·I₁ − 2·I₂ = 12  →  4I₁ − 2I₂ = 12.",
        "Malla 2: −2·I₁ + (4+2)·I₂ = 4  →  −2I₁ + 6I₂ = 4.",
        "De la ecuación 1: I₂ = 2I₁ − 6. Sustituyendo en la 2: −2I₁ + 6(2I₁ − 6) = 4 → 10I₁ − 36 = 4 → I₁ = 4 A, I₂ = 2 A.",
        "Corriente en R₃ = I₁ − I₂ = 2 A (hacia abajo); V_R3 = 2 × 2 = 4 V.",
        "Verificación nodal (nodo inferior = 0 V, incógnita V_T = voltaje del nodo superior central): (V_T−12)/2 + V_T/2 + (V_T+4)/4 = 0 → 5V_T = 20 → V_T = 4 V ✔ (en la rama derecha el extremo de R₂ ligado a V₂ está a −4 V, por eso (V_T+4))."
      ],
      "resultado": ""
    }
  }
];

const EJERCICIOS = {
  "1": [
    {
      "id": "1.1",
      "tipo": "opcion",
      "enunciado": "En el circuito de la figura hay una fuente (V), una corriente (I) y un resistor (R). ¿Qué opción describe correctamente las tres magnitudes y sus unidades?",
      "diagrama": {
        "descripcion": "Lazo simple con batería marcada V, resistor marcado R y flecha de corriente I saliendo del terminal +; se identifican las tres magnitudes.",
        "ocultarDescripcion": true,
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 240\" width=\"420\" height=\"240\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"14\" fill=\"#1f2937\">\n    <defs>\n      <marker id=\"arrI\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#dc2626\"/></marker>\n      <marker id=\"arrK\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#1f2937\"/></marker>\n      <marker id=\"arrB\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2563eb\"/></marker>\n    </defs>\n    <rect width=\"420\" height=\"240\" fill=\"#ffffff\"/>\n    <polyline points=\"80,50 340,50 340,190 80,190 80,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <rect x=\"58\" y=\"104\" width=\"44\" height=\"32\" fill=\"#ffffff\"/>\n    <polyline points=\"80,104 80,114\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"80,126 80,136\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <line x1=\"64\" y1=\"114\" x2=\"96\" y2=\"114\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n    <line x1=\"71\" y1=\"126\" x2=\"89\" y2=\"126\" stroke=\"#1f2937\" stroke-width=\"4\"/>\n    <text x=\"100\" y=\"112\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n    <text x=\"100\" y=\"139\" text-anchor=\"start\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n    <text x=\"54\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">V</text>\n    <rect x=\"200\" y=\"39\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"200,50 210,50 215,41 225,59 235,41 245,59 250,50 260,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"230\" y=\"32\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R</text>\n    <line x1=\"105\" y1=\"50\" x2=\"145\" y2=\"50\" stroke=\"#dc2626\" stroke-width=\"2.5\" marker-end=\"url(#arrI)\"/>\n    <text x=\"125\" y=\"34\" text-anchor=\"middle\" fill=\"#dc2626\" font-size=\"14\" font-weight=\"bold\">I</text>\n    <text x=\"210\" y=\"108\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">V: fuente de voltaje</text>\n    <text x=\"210\" y=\"130\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">I: corriente</text>\n    <text x=\"210\" y=\"152\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R: resistor</text>\n  </svg>"
      },
      "opciones": [
        "A) V se opone al flujo (ohms) · I empuja las cargas (volts) · R es el flujo de cargas (amperes)",
        "B) V empuja las cargas (volts) · I es el flujo de cargas (amperes) · R se opone al flujo (ohms)",
        "C) V es el flujo de cargas (amperes) · I se opone al flujo (ohms) · R empuja las cargas (volts)",
        "D) V empuja las cargas (amperes) · I es el flujo de cargas (volts) · R se opone al flujo (ohms)"
      ],
      "respuestaTexto": "B) V empuja las cargas (volts) · I es el flujo de cargas (amperes) · R se opone al flujo (ohms)",
      "correcta": 1,
      "valor": null,
      "unidad": null,
      "tolerancia": null,
      "pista": "Piensa en una manguera: la presión del agua es el empuje, el agua que corre es el flujo y una parte estrecha se opone al paso.",
      "pasos": [
        "Voltaje (V): es la diferencia de potencial que entrega la fuente y empuja a las cargas; su unidad es el volt (V).",
        "Corriente (I): es el flujo de cargas por el conductor; su unidad es el ampere (A) y la corriente convencional sale del terminal +.",
        "Resistencia (R): es la oposición al paso de la corriente; su unidad es el ohm (Ω).",
        "La opción correcta es B. En A, C y D se intercambian las magnitudes o sus unidades."
      ]
    },
        {
      "id": "1.2",
      "tipo": "numerico",
      "enunciado": "Un resistor tiene la etiqueta 4.7 kΩ. ¿Cuál es su resistencia en ohms?",
      "diagrama": {
        "descripcion": "Un resistor entre los terminales A y B con la etiqueta R = 4.7 kΩ.",
        "ocultarDescripcion": true,
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 150\" width=\"420\" height=\"150\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"14\" fill=\"#1f2937\">\n    <defs>\n      <marker id=\"arrI\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#dc2626\"/></marker>\n      <marker id=\"arrK\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#1f2937\"/></marker>\n      <marker id=\"arrB\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2563eb\"/></marker>\n    </defs>\n    <rect width=\"420\" height=\"150\" fill=\"#ffffff\"/>\n    <polyline points=\"60,85 180,85\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"240,85 360,85\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <circle cx=\"60\" cy=\"85\" r=\"4\" fill=\"#ffffff\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n    <circle cx=\"360\" cy=\"85\" r=\"4\" fill=\"#ffffff\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n    <rect x=\"180\" y=\"74\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"180,85 190,85 195,76 205,94 215,76 225,94 230,85 240,85\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"210\" y=\"67\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R = 4.7 kΩ</text>\n    <text x=\"60\" y=\"68\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">A</text>\n    <text x=\"360\" y=\"68\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">B</text>\n    <text x=\"210\" y=\"135\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"13\">Resistor con la etiqueta 4.7 kΩ</text>\n  </svg>"
      },
      "opciones": [],
      "respuestaTexto": "4700 Ω",
      "correcta": null,
      "valor": 4700,
      "unidad": "Ω",
      "tolerancia": 1,
      "pista": "El prefijo k (kilo) significa mil: multiplica por 1000.",
      "pasos": [
        "k (kilo) = 1000, entonces 1 kΩ = 1000 Ω.",
        "4.7 kΩ = 4.7 × 1000 = 4700 Ω.",
        "Comprobación: 4700 Ω y 4.7 kΩ son el mismo valor; el prefijo k mueve el punto decimal tres lugares ✔."
      ]
    },
    {
      "id": "1.3",
      "tipo": "opcion",
      "enunciado": "Se quiere medir el voltaje en el resistor R y la corriente que circula por el circuito. ¿Cómo deben conectarse los instrumentos?",
      "diagrama": {
        "descripcion": "Lazo con batería de 12 V y un resistor R = 330 Ω; flecha de corriente I. Se quiere medir el voltaje en R y la corriente del circuito.",
        "ocultarDescripcion": true,
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 240\" width=\"420\" height=\"240\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"14\" fill=\"#1f2937\">\n    <defs>\n      <marker id=\"arrI\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#dc2626\"/></marker>\n      <marker id=\"arrK\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#1f2937\"/></marker>\n      <marker id=\"arrB\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2563eb\"/></marker>\n    </defs>\n    <rect width=\"420\" height=\"240\" fill=\"#ffffff\"/>\n    <polyline points=\"80,50 340,50 340,190 80,190 80,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <rect x=\"58\" y=\"104\" width=\"44\" height=\"32\" fill=\"#ffffff\"/>\n    <polyline points=\"80,104 80,114\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"80,126 80,136\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <line x1=\"64\" y1=\"114\" x2=\"96\" y2=\"114\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n    <line x1=\"71\" y1=\"126\" x2=\"89\" y2=\"126\" stroke=\"#1f2937\" stroke-width=\"4\"/>\n    <text x=\"100\" y=\"112\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n    <text x=\"100\" y=\"139\" text-anchor=\"start\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n    <text x=\"54\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">12 V</text>\n    <rect x=\"200\" y=\"39\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"200,50 210,50 215,41 225,59 235,41 245,59 250,50 260,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"230\" y=\"32\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R = 330 Ω</text>\n    <line x1=\"105\" y1=\"50\" x2=\"145\" y2=\"50\" stroke=\"#dc2626\" stroke-width=\"2.5\" marker-end=\"url(#arrI)\"/>\n    <text x=\"125\" y=\"34\" text-anchor=\"middle\" fill=\"#dc2626\" font-size=\"14\" font-weight=\"bold\">I</text>\n    <text x=\"210\" y=\"118\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">Se quiere medir:</text>\n    <text x=\"210\" y=\"140\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"13\">• el voltaje en R</text>\n    <text x=\"210\" y=\"160\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"13\">• la corriente I del circuito</text>\n  </svg>"
      },
      "opciones": [
        "Voltímetro en serie con R y amperímetro en paralelo con R",
        "Voltímetro en paralelo con R y amperímetro en serie con el circuito",
        "Los dos instrumentos en serie con R",
        "Los dos instrumentos en paralelo con R"
      ],
      "respuestaTexto": "B) Voltímetro en paralelo con R y amperímetro en serie con el circuito",
      "correcta": 1,
      "valor": null,
      "unidad": null,
      "tolerancia": null,
      "pista": "El voltaje se mide ENTRE los dos extremos del componente; la corriente se mide cuando pasa POR el instrumento.",
      "pasos": [
        "El voltaje es una diferencia entre dos puntos, así que el voltímetro se conecta en paralelo con R (uno en cada extremo, con la punta + del lado de mayor potencial).",
        "La corriente debe atravesar el instrumento para medirse, así que el amperímetro se conecta en serie, abriendo el camino por donde circula la corriente.",
        "Por eso la correcta es B.",
        "Errores típicos: A) invierte las conexiones; C) y D) usan la misma conexión para los dos instrumentos."
      ]
    },
    {
      "id": "1.4",
      "tipo": "numerico",
      "enunciado": "Dos resistores están conectados en serie entre los terminales A y B: R₁ = 2.2 kΩ y R₂ = 680 Ω. ¿Cuál es la resistencia total R_T entre A y B?",
      "diagrama": {
        "descripcion": "Dos resistores en serie entre los terminales A y B: R₁ = 2.2 kΩ y R₂ = 680 Ω.",
        "ocultarDescripcion": true,
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 150\" width=\"420\" height=\"150\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"14\" fill=\"#1f2937\">\n    <defs>\n      <marker id=\"arrI\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#dc2626\"/></marker>\n      <marker id=\"arrK\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#1f2937\"/></marker>\n      <marker id=\"arrB\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2563eb\"/></marker>\n    </defs>\n    <rect width=\"420\" height=\"150\" fill=\"#ffffff\"/>\n    <polyline points=\"40,85 380,85\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <circle cx=\"40\" cy=\"85\" r=\"4\" fill=\"#ffffff\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n    <circle cx=\"380\" cy=\"85\" r=\"4\" fill=\"#ffffff\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n    <text x=\"40\" y=\"68\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">A</text>\n    <text x=\"380\" y=\"68\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">B</text>\n    <rect x=\"100\" y=\"74\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"100,85 110,85 115,76 125,94 135,76 145,94 150,85 160,85\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"130\" y=\"67\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₁ = 2.2 kΩ</text>\n    <rect x=\"230\" y=\"74\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"230,85 240,85 245,76 255,94 265,76 275,94 280,85 290,85\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"260\" y=\"67\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₂ = 680 Ω</text>\n  </svg>"
      },
      "opciones": [],
      "respuestaTexto": "2880 Ω",
      "correcta": null,
      "valor": 2880,
      "unidad": "Ω",
      "tolerancia": 1,
      "pista": "En serie las resistencias se suman; convierte 2.2 kΩ a ohms antes de sumar.",
      "pasos": [
        "Convertir: R₁ = 2.2 kΩ = 2.2 × 1000 = 2200 Ω.",
        "Serie: R_T = R₁ + R₂ = 2200 + 680.",
        "R_T = 2880 Ω (= 2.88 kΩ).",
        "Comprobación: R_T es mayor que cada uno de los resistores ✔."
      ]
    }
  ],
  "2": [
    {
      "id": "2.1",
      "tipo": "opcion",
      "enunciado": "¿Qué corriente circula por el resistor de 220 Ω conectado a la fuente de 12 V?",
      "diagrama": {
        "descripcion": "",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 240\" width=\"420\" height=\"240\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"14\" fill=\"#1f2937\">\n    <defs>\n      <marker id=\"arrI\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#dc2626\"/></marker>\n      <marker id=\"arrK\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#1f2937\"/></marker>\n      <marker id=\"arrB\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2563eb\"/></marker>\n    </defs>\n    <rect width=\"420\" height=\"240\" fill=\"#ffffff\"/>\n    <polyline points=\"80,50 340,50 340,190 80,190 80,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <rect x=\"58\" y=\"104\" width=\"44\" height=\"32\" fill=\"#ffffff\"/>\n    <polyline points=\"80,104 80,114\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"80,126 80,136\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <line x1=\"64\" y1=\"114\" x2=\"96\" y2=\"114\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n    <line x1=\"71\" y1=\"126\" x2=\"89\" y2=\"126\" stroke=\"#1f2937\" stroke-width=\"4\"/>\n    <text x=\"100\" y=\"112\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n    <text x=\"100\" y=\"139\" text-anchor=\"start\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n    <text x=\"54\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">12 V</text>\n    <rect x=\"200\" y=\"39\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"200,50 210,50 215,41 225,59 235,41 245,59 250,50 260,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"230\" y=\"32\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R = 220 Ω</text>\n    <line x1=\"105\" y1=\"50\" x2=\"145\" y2=\"50\" stroke=\"#dc2626\" stroke-width=\"2.5\" marker-end=\"url(#arrI)\"/>\n    <text x=\"125\" y=\"34\" text-anchor=\"middle\" fill=\"#dc2626\" font-size=\"14\" font-weight=\"bold\">I = ?</text>\n  </svg>"
      },
      "opciones": [
        "0.545 A",
        "54.5 mA",
        "18.3 A",
        "2.64 kA"
      ],
      "respuestaTexto": "B) 54.5 mA",
      "correcta": 1,
      "valor": null,
      "unidad": null,
      "tolerancia": null,
      "pista": "I = V/R, no R/V.",
      "pasos": [
        "I = V/R = 12 / 220 = 0.054545… A.",
        "Redondeo: 0.0545 A = 54.5 mA.",
        "Errores: A) coma mal colocada; C) R/V = 18.3; D) V·R = 2640."
      ]
    },
    {
      "id": "2.2",
      "tipo": "numerico",
      "enunciado": "Con 5 V aplicados, el resistor conduce 20 mA. ¿Cuál es su resistencia?",
      "diagrama": {
        "descripcion": "",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 240\" width=\"420\" height=\"240\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"14\" fill=\"#1f2937\">\n    <defs>\n      <marker id=\"arrI\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#dc2626\"/></marker>\n      <marker id=\"arrK\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#1f2937\"/></marker>\n      <marker id=\"arrB\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2563eb\"/></marker>\n    </defs>\n    <rect width=\"420\" height=\"240\" fill=\"#ffffff\"/>\n    <polyline points=\"80,50 340,50 340,190 80,190 80,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <rect x=\"58\" y=\"104\" width=\"44\" height=\"32\" fill=\"#ffffff\"/>\n    <polyline points=\"80,104 80,114\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"80,126 80,136\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <line x1=\"64\" y1=\"114\" x2=\"96\" y2=\"114\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n    <line x1=\"71\" y1=\"126\" x2=\"89\" y2=\"126\" stroke=\"#1f2937\" stroke-width=\"4\"/>\n    <text x=\"100\" y=\"112\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n    <text x=\"100\" y=\"139\" text-anchor=\"start\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n    <text x=\"54\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">5 V</text>\n    <rect x=\"200\" y=\"39\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"200,50 210,50 215,41 225,59 235,41 245,59 250,50 260,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"230\" y=\"32\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R = ?</text>\n    <line x1=\"105\" y1=\"50\" x2=\"145\" y2=\"50\" stroke=\"#dc2626\" stroke-width=\"2.5\" marker-end=\"url(#arrI)\"/>\n    <text x=\"125\" y=\"34\" text-anchor=\"middle\" fill=\"#dc2626\" font-size=\"14\" font-weight=\"bold\">I = 20 mA</text>\n  </svg>"
      },
      "opciones": [],
      "respuestaTexto": "250 Ω",
      "correcta": null,
      "valor": 250.0,
      "unidad": "Ω",
      "tolerancia": 1.0,
      "pista": "Convierte 20 mA a amperes.",
      "pasos": [
        "20 mA = 0.020 A.",
        "R = V/I = 5 / 0.020 = 250 Ω (exacto)."
      ]
    },
    {
      "id": "2.3",
      "tipo": "opcion",
      "enunciado": "Un resistor de 330 Ω conduce 40 mA. ¿Qué potencia disipa?",
      "diagrama": {
        "descripcion": "",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 240\" width=\"420\" height=\"240\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"14\" fill=\"#1f2937\">\n    <defs>\n      <marker id=\"arrI\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#dc2626\"/></marker>\n      <marker id=\"arrK\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#1f2937\"/></marker>\n      <marker id=\"arrB\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2563eb\"/></marker>\n    </defs>\n    <rect width=\"420\" height=\"240\" fill=\"#ffffff\"/>\n    <polyline points=\"80,50 340,50 340,190 80,190 80,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <rect x=\"58\" y=\"104\" width=\"44\" height=\"32\" fill=\"#ffffff\"/>\n    <polyline points=\"80,104 80,114\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"80,126 80,136\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <line x1=\"64\" y1=\"114\" x2=\"96\" y2=\"114\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n    <line x1=\"71\" y1=\"126\" x2=\"89\" y2=\"126\" stroke=\"#1f2937\" stroke-width=\"4\"/>\n    <text x=\"100\" y=\"112\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n    <text x=\"100\" y=\"139\" text-anchor=\"start\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n    <text x=\"54\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">Fuente</text>\n    <rect x=\"200\" y=\"39\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"200,50 210,50 215,41 225,59 235,41 245,59 250,50 260,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"230\" y=\"32\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R = 330 Ω</text>\n    <line x1=\"105\" y1=\"50\" x2=\"145\" y2=\"50\" stroke=\"#dc2626\" stroke-width=\"2.5\" marker-end=\"url(#arrI)\"/>\n    <text x=\"125\" y=\"34\" text-anchor=\"middle\" fill=\"#dc2626\" font-size=\"14\" font-weight=\"bold\">I = 40 mA</text>\n  </svg>"
      },
      "opciones": [
        "13.2 W",
        "0.528 W",
        "0.0528 W",
        "528 W"
      ],
      "respuestaTexto": "B) 0.528 W",
      "correcta": 1,
      "valor": null,
      "unidad": null,
      "tolerancia": null,
      "pista": "Usa P = I²·R con I en amperes.",
      "pasos": [
        "I = 40 mA = 0.04 A.",
        "P = I²R = (0.04)² × 330 = 0.0016 × 330 = 0.528 W.",
        "Comprobación: V = IR = 13.2 V; P = VI = 13.2 × 0.04 = 0.528 W ✔.",
        "A) 13.2 es el voltaje (no la potencia)."
      ]
    },
    {
      "id": "2.4",
      "tipo": "numerico",
      "enunciado": "Un calentador de 1500 W funciona a 120 V. ¿Cuál es su resistencia?",
      "diagrama": {
        "descripcion": "",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 240\" width=\"420\" height=\"240\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"14\" fill=\"#1f2937\">\n    <defs>\n      <marker id=\"arrI\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#dc2626\"/></marker>\n      <marker id=\"arrK\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#1f2937\"/></marker>\n      <marker id=\"arrB\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2563eb\"/></marker>\n    </defs>\n    <rect width=\"420\" height=\"240\" fill=\"#ffffff\"/>\n    <polyline points=\"80,50 340,50 340,190 80,190 80,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <rect x=\"58\" y=\"104\" width=\"44\" height=\"32\" fill=\"#ffffff\"/>\n    <polyline points=\"80,104 80,114\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"80,126 80,136\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <line x1=\"64\" y1=\"114\" x2=\"96\" y2=\"114\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n    <line x1=\"71\" y1=\"126\" x2=\"89\" y2=\"126\" stroke=\"#1f2937\" stroke-width=\"4\"/>\n    <text x=\"100\" y=\"112\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n    <text x=\"100\" y=\"139\" text-anchor=\"start\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n    <text x=\"54\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">120 V</text>\n    <rect x=\"200\" y=\"39\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"200,50 210,50 215,41 225,59 235,41 245,59 250,50 260,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"230\" y=\"32\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R = ?</text>\n    <line x1=\"105\" y1=\"50\" x2=\"145\" y2=\"50\" stroke=\"#dc2626\" stroke-width=\"2.5\" marker-end=\"url(#arrI)\"/>\n    <text x=\"125\" y=\"34\" text-anchor=\"middle\" fill=\"#dc2626\" font-size=\"14\" font-weight=\"bold\">I</text>\n    <text x=\"210\" y=\"125\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">Calentador: P = 1500 W</text>\n  </svg>"
      },
      "opciones": [],
      "respuestaTexto": "9.6 Ω",
      "correcta": null,
      "valor": 9.6,
      "unidad": "Ω",
      "tolerancia": 0.05,
      "pista": "Usa R = V²/P.",
      "pasos": [
        "R = V²/P = 120² / 1500 = 14400 / 1500 = 9.6 Ω.",
        "Comprobación: I = P/V = 12.5 A; I²R = 156.25 × 9.6 = 1500 W ✔."
      ]
    }
  ],
  "3": [
    {
      "id": "3.1",
      "tipo": "opcion",
      "enunciado": "¿Cuál es la resistencia equivalente R_AB de tres resistores en serie de 100 Ω, 220 Ω y 330 Ω?",
      "diagrama": {
        "descripcion": "",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 175\" width=\"420\" height=\"175\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"14\" fill=\"#1f2937\">\n    <defs>\n      <marker id=\"arrI\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#dc2626\"/></marker>\n      <marker id=\"arrK\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#1f2937\"/></marker>\n      <marker id=\"arrB\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2563eb\"/></marker>\n    </defs>\n    <rect width=\"420\" height=\"175\" fill=\"#ffffff\"/>\n    <polyline points=\"40,100 380,100\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <circle cx=\"40\" cy=\"100\" r=\"4\" fill=\"#ffffff\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n    <circle cx=\"380\" cy=\"100\" r=\"4\" fill=\"#ffffff\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n    <text x=\"40\" y=\"82\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">A</text>\n    <text x=\"380\" y=\"82\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">B</text>\n    <rect x=\"80\" y=\"89\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"80,100 90,100 95,91 105,109 115,91 125,109 130,100 140,100\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"110\" y=\"82\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₁ = 100 Ω</text>\n    <rect x=\"180\" y=\"89\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"180,100 190,100 195,91 205,109 215,91 225,109 230,100 240,100\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"210\" y=\"82\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₂ = 220 Ω</text>\n    <rect x=\"280\" y=\"89\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"280,100 290,100 295,91 305,109 315,91 325,109 330,100 340,100\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"310\" y=\"82\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₃ = 330 Ω</text>\n    <text x=\"210\" y=\"160\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"13\">Terminales abiertos A y B: calcula R_AB</text>\n  </svg>"
      },
      "opciones": [
        "56.9 Ω",
        "650 Ω",
        "550 Ω",
        "6.5 kΩ"
      ],
      "respuestaTexto": "B) 650 Ω",
      "correcta": 1,
      "valor": null,
      "unidad": null,
      "tolerancia": null,
      "pista": "En serie, simplemente se suman.",
      "pasos": [
        "R_AB = 100 + 220 + 330 = 650 Ω.",
        "A) es el resultado de (erróneamente) tratarlos en paralelo; C) omite R₁; D) error de potencia de 10."
      ]
    },
    {
      "id": "3.2",
      "tipo": "numerico",
      "enunciado": "Calcula la resistencia equivalente R_AB de tres resistores en paralelo: 30 Ω, 20 Ω y 60 Ω.",
      "diagrama": {
        "descripcion": "",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 190\" width=\"420\" height=\"190\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"14\" fill=\"#1f2937\">\n    <defs>\n      <marker id=\"arrI\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#dc2626\"/></marker>\n      <marker id=\"arrK\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#1f2937\"/></marker>\n      <marker id=\"arrB\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2563eb\"/></marker>\n    </defs>\n    <rect width=\"420\" height=\"190\" fill=\"#ffffff\"/>\n    <polyline points=\"100,50 100,150\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"320,50 320,150\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"40,100 100,100\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"320,100 380,100\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"100,50 320,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"100,100 320,100\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"100,150 320,150\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <circle cx=\"100\" cy=\"100\" r=\"4\" fill=\"#1f2937\"/>\n    <circle cx=\"320\" cy=\"100\" r=\"4\" fill=\"#1f2937\"/>\n    <circle cx=\"40\" cy=\"100\" r=\"4\" fill=\"#ffffff\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n    <circle cx=\"380\" cy=\"100\" r=\"4\" fill=\"#ffffff\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n    <text x=\"40\" y=\"84\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">A</text>\n    <text x=\"380\" y=\"84\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">B</text>\n    <rect x=\"180\" y=\"39\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"180,50 190,50 195,41 205,59 215,41 225,59 230,50 240,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"210\" y=\"32\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₁ = 30 Ω</text>\n    <rect x=\"180\" y=\"89\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"180,100 190,100 195,91 205,109 215,91 225,109 230,100 240,100\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"210\" y=\"82\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₂ = 20 Ω</text>\n    <rect x=\"180\" y=\"139\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"180,150 190,150 195,141 205,159 215,141 225,159 230,150 240,150\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"210\" y=\"132\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₃ = 60 Ω</text>\n  </svg>"
      },
      "opciones": [],
      "respuestaTexto": "10 Ω",
      "correcta": null,
      "valor": 10.0,
      "unidad": "Ω",
      "tolerancia": 0.01,
      "pista": "Suma los inversos con denominador común 60.",
      "pasos": [
        "1/R = 1/30 + 1/20 + 1/60 = 2/60 + 3/60 + 1/60 = 6/60 = 1/10.",
        "R_AB = 10 Ω (exacto).",
        "Es menor que la menor rama (20 Ω) ✔."
      ]
    },
    {
      "id": "3.3",
      "tipo": "opcion",
      "enunciado": "En el circuito, ¿qué corriente circula por el resistor R₃ de 3 Ω?",
      "diagrama": {
        "descripcion": "",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 240\" width=\"440\" height=\"240\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"14\" fill=\"#1f2937\">\n    <defs>\n      <marker id=\"arrI\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#dc2626\"/></marker>\n      <marker id=\"arrK\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#1f2937\"/></marker>\n      <marker id=\"arrB\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2563eb\"/></marker>\n    </defs>\n    <rect width=\"440\" height=\"240\" fill=\"#ffffff\"/>\n    <polyline points=\"80,50 340,50 340,190 80,190 80,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"260,50 260,190\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <circle cx=\"260\" cy=\"50\" r=\"4\" fill=\"#1f2937\"/>\n    <circle cx=\"260\" cy=\"190\" r=\"4\" fill=\"#1f2937\"/>\n    <rect x=\"58\" y=\"104\" width=\"44\" height=\"32\" fill=\"#ffffff\"/>\n    <polyline points=\"80,104 80,114\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"80,126 80,136\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <line x1=\"64\" y1=\"114\" x2=\"96\" y2=\"114\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n    <line x1=\"71\" y1=\"126\" x2=\"89\" y2=\"126\" stroke=\"#1f2937\" stroke-width=\"4\"/>\n    <text x=\"100\" y=\"112\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n    <text x=\"100\" y=\"139\" text-anchor=\"start\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n    <text x=\"54\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">18 V</text>\n    <rect x=\"160\" y=\"39\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"160,50 170,50 175,41 185,59 195,41 205,59 210,50 220,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"190\" y=\"32\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₁ = 2 Ω</text>\n    <rect x=\"249\" y=\"90\" width=\"22\" height=\"60\" fill=\"#ffffff\"/>\n    <polyline points=\"260,90 260,100 251,105 269,115 251,125 269,135 260,140 260,150\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"240\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">R₂ = 6 Ω</text>\n    <rect x=\"329\" y=\"90\" width=\"22\" height=\"60\" fill=\"#ffffff\"/>\n    <polyline points=\"340,90 340,100 331,105 349,115 331,125 349,135 340,140 340,150\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"360\" y=\"125\" text-anchor=\"start\" fill=\"#1f2937\" font-size=\"14\">R₃ = 3 Ω</text>\n    <line x1=\"105\" y1=\"50\" x2=\"145\" y2=\"50\" stroke=\"#dc2626\" stroke-width=\"2.5\" marker-end=\"url(#arrI)\"/>\n    <text x=\"125\" y=\"34\" text-anchor=\"middle\" fill=\"#dc2626\" font-size=\"14\" font-weight=\"bold\">I</text>\n  </svg>"
      },
      "opciones": [
        "1.5 A",
        "3 A",
        "4.5 A",
        "6 A"
      ],
      "respuestaTexto": "B) 3 A",
      "correcta": 1,
      "valor": null,
      "unidad": null,
      "tolerancia": null,
      "pista": "Primero la corriente total, luego el voltaje en el paralelo.",
      "pasos": [
        "R₂₃ = 1 / (1/6 + 1/3) = 2 Ω; R_eq = 2 + 2 = 4 Ω.",
        "I_total = 18/4 = 4.5 A.",
        "V₂₃ = 4.5 × 2 = 9 V.",
        "I₃ = 9/3 = 3 A (e I₂ = 9/6 = 1.5 A; 1.5 + 3 = 4.5 ✔).",
        "C) es la corriente total; D) sería 18/3 ignorando R₁."
      ]
    },
    {
      "id": "3.4",
      "tipo": "numerico",
      "enunciado": "¿Cuál es el voltaje en el grupo en paralelo formado por R₂ y R₃?",
      "diagrama": {
        "descripcion": "",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 240\" width=\"440\" height=\"240\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"14\" fill=\"#1f2937\">\n    <defs>\n      <marker id=\"arrI\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#dc2626\"/></marker>\n      <marker id=\"arrK\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#1f2937\"/></marker>\n      <marker id=\"arrB\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2563eb\"/></marker>\n    </defs>\n    <rect width=\"440\" height=\"240\" fill=\"#ffffff\"/>\n    <polyline points=\"80,50 340,50 340,190 80,190 80,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"260,50 260,190\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <circle cx=\"260\" cy=\"50\" r=\"4\" fill=\"#1f2937\"/>\n    <circle cx=\"260\" cy=\"190\" r=\"4\" fill=\"#1f2937\"/>\n    <rect x=\"58\" y=\"104\" width=\"44\" height=\"32\" fill=\"#ffffff\"/>\n    <polyline points=\"80,104 80,114\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"80,126 80,136\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <line x1=\"64\" y1=\"114\" x2=\"96\" y2=\"114\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n    <line x1=\"71\" y1=\"126\" x2=\"89\" y2=\"126\" stroke=\"#1f2937\" stroke-width=\"4\"/>\n    <text x=\"100\" y=\"112\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n    <text x=\"100\" y=\"139\" text-anchor=\"start\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n    <text x=\"54\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">30 V</text>\n    <rect x=\"160\" y=\"39\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"160,50 170,50 175,41 185,59 195,41 205,59 210,50 220,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"190\" y=\"32\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₁ = 10 Ω</text>\n    <rect x=\"249\" y=\"90\" width=\"22\" height=\"60\" fill=\"#ffffff\"/>\n    <polyline points=\"260,90 260,100 251,105 269,115 251,125 269,135 260,140 260,150\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"240\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">R₂ = 20 Ω</text>\n    <rect x=\"329\" y=\"90\" width=\"22\" height=\"60\" fill=\"#ffffff\"/>\n    <polyline points=\"340,90 340,100 331,105 349,115 331,125 349,135 340,140 340,150\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"360\" y=\"125\" text-anchor=\"start\" fill=\"#1f2937\" font-size=\"14\">R₃ = 30 Ω</text>\n    <rect x=\"160\" y=\"179\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"160,190 170,190 175,181 185,199 195,181 205,199 210,190 220,190\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"190\" y=\"222\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₄ = 8 Ω</text>\n    <line x1=\"300\" y1=\"152\" x2=\"300\" y2=\"84\" stroke=\"#2563eb\" stroke-width=\"2\" stroke-dasharray=\"5,3\" marker-end=\"url(#arrB)\"/>\n    <text x=\"300\" y=\"78\" text-anchor=\"middle\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n    <text x=\"300\" y=\"168\" text-anchor=\"middle\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n    <text x=\"290\" y=\"123\" text-anchor=\"end\" fill=\"#2563eb\" font-size=\"14\" font-weight=\"bold\"></text>\n    <text x=\"300\" y=\"38\" text-anchor=\"middle\" fill=\"#2563eb\" font-size=\"14\" font-weight=\"bold\">V = ?</text>\n  </svg>"
      },
      "opciones": [],
      "respuestaTexto": "12 V",
      "correcta": null,
      "valor": 12.0,
      "unidad": "V",
      "tolerancia": 0.01,
      "pista": "Reduce el paralelo, suma todo en serie y calcula I.",
      "pasos": [
        "R₂₃ = (20·30)/(20+30) = 600/50 = 12 Ω.",
        "R_eq = 10 + 12 + 8 = 30 Ω.",
        "I = 30/30 = 1 A (misma corriente en la serie).",
        "V₂₃ = I·R₂₃ = 1 × 12 = 12 V.",
        "Comprobación: 10 V + 12 V + 8 V = 30 V ✔."
      ]
    }
  ],
  "4": [
    {
      "id": "4.1",
      "tipo": "opcion",
      "enunciado": "¿Cuál es el voltaje V₂ en el resistor R₂ de 3 kΩ?",
      "diagrama": {
        "descripcion": "",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 240\" width=\"460\" height=\"240\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"14\" fill=\"#1f2937\">\n    <defs>\n      <marker id=\"arrI\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#dc2626\"/></marker>\n      <marker id=\"arrK\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#1f2937\"/></marker>\n      <marker id=\"arrB\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2563eb\"/></marker>\n    </defs>\n    <rect width=\"460\" height=\"240\" fill=\"#ffffff\"/>\n    <polyline points=\"80,50 340,50 340,190 80,190 80,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <rect x=\"58\" y=\"104\" width=\"44\" height=\"32\" fill=\"#ffffff\"/>\n    <polyline points=\"80,104 80,114\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"80,126 80,136\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <line x1=\"64\" y1=\"114\" x2=\"96\" y2=\"114\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n    <line x1=\"71\" y1=\"126\" x2=\"89\" y2=\"126\" stroke=\"#1f2937\" stroke-width=\"4\"/>\n    <text x=\"100\" y=\"112\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n    <text x=\"100\" y=\"139\" text-anchor=\"start\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n    <text x=\"54\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">15 V</text>\n    <rect x=\"180\" y=\"39\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"180,50 190,50 195,41 205,59 215,41 225,59 230,50 240,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"210\" y=\"32\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₁ = 2 kΩ</text>\n    <rect x=\"329\" y=\"90\" width=\"22\" height=\"60\" fill=\"#ffffff\"/>\n    <polyline points=\"340,90 340,100 331,105 349,115 331,125 349,135 340,140 340,150\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"360\" y=\"125\" text-anchor=\"start\" fill=\"#1f2937\" font-size=\"14\">R₂ = 3 kΩ</text>\n    <line x1=\"105\" y1=\"50\" x2=\"145\" y2=\"50\" stroke=\"#dc2626\" stroke-width=\"2.5\" marker-end=\"url(#arrI)\"/>\n    <text x=\"125\" y=\"34\" text-anchor=\"middle\" fill=\"#dc2626\" font-size=\"14\" font-weight=\"bold\">I</text>\n    <line x1=\"300\" y1=\"150\" x2=\"300\" y2=\"92\" stroke=\"#2563eb\" stroke-width=\"2\" stroke-dasharray=\"5,3\" marker-end=\"url(#arrB)\"/>\n    <text x=\"300\" y=\"86\" text-anchor=\"middle\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n    <text x=\"300\" y=\"166\" text-anchor=\"middle\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n    <text x=\"290\" y=\"126\" text-anchor=\"end\" fill=\"#2563eb\" font-size=\"14\" font-weight=\"bold\">V₂ = ?</text>\n  </svg>"
      },
      "opciones": [
        "6 V",
        "9 V",
        "7.5 V",
        "5 V"
      ],
      "respuestaTexto": "B) 9 V",
      "correcta": 1,
      "valor": null,
      "unidad": null,
      "tolerancia": null,
      "pista": "Mayor resistencia → mayor porción del voltaje.",
      "pasos": [
        "V₂ = 15 · 3/(2+3) = 15 · 0.6 = 9 V.",
        "A) 6 V es V₁ (el voltaje de R₁); C) sería con resistencias iguales."
      ]
    },
    {
      "id": "4.2",
      "tipo": "numerico",
      "enunciado": "Una fuente de corriente de 12 mA alimenta R₁ = 4 kΩ en paralelo con R₂ = 6 kΩ. ¿Qué corriente circula por R₁?",
      "diagrama": {
        "descripcion": "",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 240\" width=\"420\" height=\"240\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"14\" fill=\"#1f2937\">\n    <defs>\n      <marker id=\"arrI\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#dc2626\"/></marker>\n      <marker id=\"arrK\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#1f2937\"/></marker>\n      <marker id=\"arrB\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2563eb\"/></marker>\n    </defs>\n    <rect width=\"420\" height=\"240\" fill=\"#ffffff\"/>\n    <polyline points=\"80,50 300,50 300,190 80,190 80,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"200,50 200,190\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <circle cx=\"200\" cy=\"50\" r=\"4\" fill=\"#1f2937\"/>\n    <circle cx=\"200\" cy=\"190\" r=\"4\" fill=\"#1f2937\"/>\n    <circle cx=\"80\" cy=\"120\" r=\"18\" fill=\"#ffffff\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n    <line x1=\"80\" y1=\"130\" x2=\"80\" y2=\"110\" stroke=\"#1f2937\" stroke-width=\"2\" marker-end=\"url(#arrK)\"/>\n    <text x=\"52\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">12 mA</text>\n    <rect x=\"189\" y=\"90\" width=\"22\" height=\"60\" fill=\"#ffffff\"/>\n    <polyline points=\"200,90 200,100 191,105 209,115 191,125 209,135 200,140 200,150\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"180\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">R₁ = 4 kΩ</text>\n    <rect x=\"289\" y=\"90\" width=\"22\" height=\"60\" fill=\"#ffffff\"/>\n    <polyline points=\"300,90 300,100 291,105 309,115 291,125 309,135 300,140 300,150\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"320\" y=\"125\" text-anchor=\"start\" fill=\"#1f2937\" font-size=\"14\">R₂ = 6 kΩ</text>\n    <line x1=\"200\" y1=\"60\" x2=\"200\" y2=\"84\" stroke=\"#dc2626\" stroke-width=\"2.5\" marker-end=\"url(#arrI)\"/>\n    <text x=\"212\" y=\"78\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"14\" font-weight=\"bold\">I₁ = ?</text>\n    <line x1=\"300\" y1=\"60\" x2=\"300\" y2=\"84\" stroke=\"#dc2626\" stroke-width=\"2.5\" marker-end=\"url(#arrI)\"/>\n    <text x=\"312\" y=\"78\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"14\" font-weight=\"bold\">I₂</text>\n  </svg>"
      },
      "opciones": [],
      "respuestaTexto": "7.2 mA",
      "correcta": null,
      "valor": 7.2,
      "unidad": "mA",
      "tolerancia": 0.01,
      "pista": "En el numerador va la resistencia de la OTRA rama.",
      "pasos": [
        "I₁ = I_T · R₂/(R₁+R₂) = 12 · 6/10 = 7.2 mA.",
        "Comprobación: I₂ = 12 · 4/10 = 4.8 mA; 7.2 + 4.8 = 12 mA ✔.",
        "Con voltaje: V = 7.2 mA·4 kΩ = 28.8 V = 4.8 mA·6 kΩ ✔."
      ]
    },
    {
      "id": "4.3",
      "tipo": "opcion",
      "enunciado": "En el divisor de tres resistores, ¿cuál es el voltaje V_A del nodo A respecto a tierra?",
      "diagrama": {
        "descripcion": "",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 300\" width=\"440\" height=\"300\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"14\" fill=\"#1f2937\">\n    <defs>\n      <marker id=\"arrI\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#dc2626\"/></marker>\n      <marker id=\"arrK\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#1f2937\"/></marker>\n      <marker id=\"arrB\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2563eb\"/></marker>\n    </defs>\n    <rect width=\"440\" height=\"300\" fill=\"#ffffff\"/>\n    <polyline points=\"80,50 340,50 340,250 80,250 80,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <rect x=\"58\" y=\"134\" width=\"44\" height=\"32\" fill=\"#ffffff\"/>\n    <polyline points=\"80,134 80,144\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"80,156 80,166\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <line x1=\"64\" y1=\"144\" x2=\"96\" y2=\"144\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n    <line x1=\"71\" y1=\"156\" x2=\"89\" y2=\"156\" stroke=\"#1f2937\" stroke-width=\"4\"/>\n    <text x=\"100\" y=\"142\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n    <text x=\"100\" y=\"169\" text-anchor=\"start\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n    <text x=\"54\" y=\"155\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">18 V</text>\n    <rect x=\"140\" y=\"39\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"140,50 150,50 155,41 165,59 175,41 185,59 190,50 200,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"170\" y=\"32\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₁ = 1 kΩ</text>\n    <circle cx=\"260\" cy=\"50\" r=\"4\" fill=\"#1f2937\"/>\n    <text x=\"260\" y=\"38\" text-anchor=\"middle\" fill=\"#2563eb\" font-size=\"14\" font-weight=\"bold\">A</text>\n    <rect x=\"329\" y=\"80\" width=\"22\" height=\"60\" fill=\"#ffffff\"/>\n    <polyline points=\"340,80 340,90 331,95 349,105 331,115 349,125 340,130 340,140\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"360\" y=\"115\" text-anchor=\"start\" fill=\"#1f2937\" font-size=\"14\">R₂ = 2 kΩ</text>\n    <rect x=\"329\" y=\"160\" width=\"22\" height=\"60\" fill=\"#ffffff\"/>\n    <polyline points=\"340,160 340,170 331,175 349,185 331,195 349,205 340,210 340,220\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"360\" y=\"195\" text-anchor=\"start\" fill=\"#1f2937\" font-size=\"14\">R₃ = 3 kΩ</text>\n    <polyline points=\"210,250 210,258\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"198,258 222,258\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"202,263 218,263\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"206,268 214,268\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"210\" y=\"292\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"12\">tierra (0 V)</text>\n    <text x=\"210\" y=\"150\" text-anchor=\"middle\" fill=\"#2563eb\" font-size=\"13\" font-weight=\"bold\">V_A = ? (respecto a tierra)</text>\n  </svg>"
      },
      "opciones": [
        "3 V",
        "6 V",
        "9 V",
        "15 V"
      ],
      "respuestaTexto": "D) 15 V",
      "correcta": 3,
      "valor": null,
      "unidad": null,
      "tolerancia": null,
      "pista": "V_A es el voltaje de R₂ + R₃ juntos.",
      "pasos": [
        "R_total = 1 + 2 + 3 = 6 kΩ.",
        "V_A = V_{R₂+R₃} = 18 · (2+3)/6 = 15 V.",
        "Comprobación: V_R1 = 18 · 1/6 = 3 V; 18 − 3 = 15 V ✔."
      ]
    },
    {
      "id": "4.4",
      "tipo": "numerico",
      "enunciado": "El divisor de voltaje tiene una carga R_L conectada en paralelo con R₂. ¿Cuál es Vout (voltaje en la carga)?",
      "diagrama": {
        "descripcion": "",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 240\" width=\"440\" height=\"240\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"14\" fill=\"#1f2937\">\n    <defs>\n      <marker id=\"arrI\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#dc2626\"/></marker>\n      <marker id=\"arrK\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#1f2937\"/></marker>\n      <marker id=\"arrB\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2563eb\"/></marker>\n    </defs>\n    <rect width=\"440\" height=\"240\" fill=\"#ffffff\"/>\n    <polyline points=\"80,50 340,50 340,190 80,190 80,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"260,50 260,190\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <circle cx=\"260\" cy=\"50\" r=\"4\" fill=\"#1f2937\"/>\n    <circle cx=\"260\" cy=\"190\" r=\"4\" fill=\"#1f2937\"/>\n    <rect x=\"58\" y=\"104\" width=\"44\" height=\"32\" fill=\"#ffffff\"/>\n    <polyline points=\"80,104 80,114\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"80,126 80,136\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <line x1=\"64\" y1=\"114\" x2=\"96\" y2=\"114\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n    <line x1=\"71\" y1=\"126\" x2=\"89\" y2=\"126\" stroke=\"#1f2937\" stroke-width=\"4\"/>\n    <text x=\"100\" y=\"112\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n    <text x=\"100\" y=\"139\" text-anchor=\"start\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n    <text x=\"54\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">10 V</text>\n    <rect x=\"160\" y=\"39\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"160,50 170,50 175,41 185,59 195,41 205,59 210,50 220,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"190\" y=\"32\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₁ = 6 kΩ</text>\n    <rect x=\"249\" y=\"90\" width=\"22\" height=\"60\" fill=\"#ffffff\"/>\n    <polyline points=\"260,90 260,100 251,105 269,115 251,125 269,135 260,140 260,150\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"240\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">R₂ = 6 kΩ</text>\n    <rect x=\"329\" y=\"90\" width=\"22\" height=\"60\" fill=\"#ffffff\"/>\n    <polyline points=\"340,90 340,100 331,105 349,115 331,125 349,135 340,140 340,150\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"360\" y=\"125\" text-anchor=\"start\" fill=\"#1f2937\" font-size=\"14\">R_L = 3 kΩ</text>\n    <line x1=\"300\" y1=\"152\" x2=\"300\" y2=\"84\" stroke=\"#2563eb\" stroke-width=\"2\" stroke-dasharray=\"5,3\" marker-end=\"url(#arrB)\"/>\n    <text x=\"300\" y=\"78\" text-anchor=\"middle\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n    <text x=\"300\" y=\"168\" text-anchor=\"middle\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n    <text x=\"290\" y=\"123\" text-anchor=\"end\" fill=\"#2563eb\" font-size=\"14\" font-weight=\"bold\"></text>\n    <text x=\"300\" y=\"38\" text-anchor=\"middle\" fill=\"#2563eb\" font-size=\"14\" font-weight=\"bold\">Vout = ?</text>\n  </svg>"
      },
      "opciones": [],
      "respuestaTexto": "2.5 V",
      "correcta": null,
      "valor": 2.5,
      "unidad": "V",
      "tolerancia": 0.01,
      "pista": "Primero combina R₂ en paralelo con R_L.",
      "pasos": [
        "R₂ ∥ R_L = 1 / (1/6 + 1/3) = 2 kΩ.",
        "Vout = 10 · 2/(6+2) = 10 · 0.25 = 2.5 V.",
        "Sin carga habría sido 5 V: la carga \"carga\" al divisor y baja el voltaje."
      ]
    }
  ],
  "5": [
    {
      "id": "5.1",
      "tipo": "opcion",
      "enunciado": "En el nodo N entran 8 A y 3 A, y salen 5 A y Iₓ. ¿Cuánto vale Iₓ?",
      "diagrama": {
        "descripcion": "",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 215\" width=\"420\" height=\"215\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"14\" fill=\"#1f2937\">\n    <defs>\n      <marker id=\"arrI\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#dc2626\"/></marker>\n      <marker id=\"arrK\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#1f2937\"/></marker>\n      <marker id=\"arrB\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2563eb\"/></marker>\n    </defs>\n    <rect width=\"420\" height=\"215\" fill=\"#ffffff\"/>\n    <polyline points=\"60,110 360,110\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"210,30 210,190\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <circle cx=\"210\" cy=\"110\" r=\"4\" fill=\"#1f2937\"/>\n    <text x=\"196\" y=\"100\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\" font-weight=\"bold\">N</text>\n    <line x1=\"90\" y1=\"110\" x2=\"150\" y2=\"110\" stroke=\"#dc2626\" stroke-width=\"2.5\" marker-end=\"url(#arrI)\"/>\n    <text x=\"120\" y=\"94\" text-anchor=\"middle\" fill=\"#dc2626\" font-size=\"14\" font-weight=\"bold\">8 A</text>\n    <line x1=\"210\" y1=\"45\" x2=\"210\" y2=\"85\" stroke=\"#dc2626\" stroke-width=\"2.5\" marker-end=\"url(#arrI)\"/>\n    <text x=\"222\" y=\"70\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"14\" font-weight=\"bold\">3 A</text>\n    <line x1=\"240\" y1=\"110\" x2=\"300\" y2=\"110\" stroke=\"#dc2626\" stroke-width=\"2.5\" marker-end=\"url(#arrI)\"/>\n    <text x=\"270\" y=\"94\" text-anchor=\"middle\" fill=\"#dc2626\" font-size=\"14\" font-weight=\"bold\">5 A</text>\n    <line x1=\"210\" y1=\"130\" x2=\"210\" y2=\"170\" stroke=\"#dc2626\" stroke-width=\"2.5\" marker-end=\"url(#arrI)\"/>\n    <text x=\"222\" y=\"155\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"14\" font-weight=\"bold\">Iₓ = ?</text>\n  </svg>"
      },
      "opciones": [
        "0 A",
        "6 A",
        "10 A",
        "16 A"
      ],
      "respuestaTexto": "B) 6 A",
      "correcta": 1,
      "valor": null,
      "unidad": null,
      "tolerancia": null,
      "pista": "Suma lo que entra e iguálalo con lo que sale.",
      "pasos": [
        "LCK: 8 + 3 = 5 + Iₓ.",
        "Iₓ = 11 − 5 = 6 A.",
        "D) 16 A sumaría todo sin respetar los sentidos."
      ]
    },
    {
      "id": "5.2",
      "tipo": "numerico",
      "enunciado": "Un lazo en serie tiene una fuente de 27 V y tres resistores. Se mide I = 45 mA, con R₁ = 100 Ω y R₂ = 200 Ω. Usa LVK para hallar el voltaje V₃ en R₃.",
      "diagrama": {
        "descripcion": "",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 235\" width=\"440\" height=\"235\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"14\" fill=\"#1f2937\">\n    <defs>\n      <marker id=\"arrI\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#dc2626\"/></marker>\n      <marker id=\"arrK\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#1f2937\"/></marker>\n      <marker id=\"arrB\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2563eb\"/></marker>\n    </defs>\n    <rect width=\"440\" height=\"235\" fill=\"#ffffff\"/>\n    <polyline points=\"80,50 340,50 340,190 80,190 80,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <rect x=\"58\" y=\"104\" width=\"44\" height=\"32\" fill=\"#ffffff\"/>\n    <polyline points=\"80,104 80,114\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"80,126 80,136\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <line x1=\"64\" y1=\"114\" x2=\"96\" y2=\"114\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n    <line x1=\"71\" y1=\"126\" x2=\"89\" y2=\"126\" stroke=\"#1f2937\" stroke-width=\"4\"/>\n    <text x=\"100\" y=\"112\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n    <text x=\"100\" y=\"139\" text-anchor=\"start\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n    <text x=\"54\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">27 V</text>\n    <rect x=\"130\" y=\"39\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"130,50 140,50 145,41 155,59 165,41 175,59 180,50 190,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"160\" y=\"32\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₁ = 100 Ω</text>\n    <rect x=\"230\" y=\"39\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"230,50 240,50 245,41 255,59 265,41 275,59 280,50 290,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"260\" y=\"32\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₂ = 200 Ω</text>\n    <rect x=\"329\" y=\"90\" width=\"22\" height=\"60\" fill=\"#ffffff\"/>\n    <polyline points=\"340,90 340,100 331,105 349,115 331,125 349,135 340,140 340,150\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"360\" y=\"125\" text-anchor=\"start\" fill=\"#1f2937\" font-size=\"14\">R₃ = ?</text>\n    <line x1=\"230\" y1=\"190\" x2=\"190\" y2=\"190\" stroke=\"#dc2626\" stroke-width=\"2.5\" marker-end=\"url(#arrI)\"/>\n    <text x=\"210\" y=\"214\" text-anchor=\"middle\" fill=\"#dc2626\" font-size=\"14\" font-weight=\"bold\">I = 45 mA</text>\n    <line x1=\"300\" y1=\"150\" x2=\"300\" y2=\"92\" stroke=\"#2563eb\" stroke-width=\"2\" stroke-dasharray=\"5,3\" marker-end=\"url(#arrB)\"/>\n    <text x=\"300\" y=\"86\" text-anchor=\"middle\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n    <text x=\"300\" y=\"166\" text-anchor=\"middle\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n    <text x=\"290\" y=\"126\" text-anchor=\"end\" fill=\"#2563eb\" font-size=\"14\" font-weight=\"bold\">V₃ = ?</text>\n  </svg>"
      },
      "opciones": [],
      "respuestaTexto": "13.5 V",
      "correcta": null,
      "valor": 13.5,
      "unidad": "V",
      "tolerancia": 0.01,
      "pista": "Calcula V₁ y V₂ con la ley de Ohm y resta de la fuente.",
      "pasos": [
        "V₁ = 0.045 × 100 = 4.5 V; V₂ = 0.045 × 200 = 9 V.",
        "LVK: 27 − V₁ − V₂ − V₃ = 0.",
        "V₃ = 27 − 4.5 − 9 = 13.5 V.",
        "Comprobación: R₃ = 13.5/0.045 = 300 Ω y R_total = 600 Ω → 0.045 × 600 = 27 V ✔."
      ]
    },
    {
      "id": "5.3",
      "tipo": "opcion",
      "enunciado": "En el lazo (corriente horaria), ¿cuál es la magnitud del voltaje en el resistor R₂?",
      "diagrama": {
        "descripcion": "",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 240\" width=\"480\" height=\"240\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"14\" fill=\"#1f2937\">\n    <defs>\n      <marker id=\"arrI\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#dc2626\"/></marker>\n      <marker id=\"arrK\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#1f2937\"/></marker>\n      <marker id=\"arrB\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2563eb\"/></marker>\n    </defs>\n    <rect width=\"480\" height=\"240\" fill=\"#ffffff\"/>\n    <polyline points=\"110,50 370,50 370,190 110,190 110,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <rect x=\"88\" y=\"104\" width=\"44\" height=\"32\" fill=\"#ffffff\"/>\n    <polyline points=\"110,104 110,114\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"110,126 110,136\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <line x1=\"94\" y1=\"114\" x2=\"126\" y2=\"114\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n    <line x1=\"101\" y1=\"126\" x2=\"119\" y2=\"126\" stroke=\"#1f2937\" stroke-width=\"4\"/>\n    <text x=\"130\" y=\"112\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n    <text x=\"130\" y=\"139\" text-anchor=\"start\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n    <text x=\"84\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">V₁ = 30 V</text>\n    <rect x=\"348\" y=\"104\" width=\"44\" height=\"32\" fill=\"#ffffff\"/>\n    <polyline points=\"370,104 370,114\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"370,126 370,136\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <line x1=\"354\" y1=\"114\" x2=\"386\" y2=\"114\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n    <line x1=\"361\" y1=\"126\" x2=\"379\" y2=\"126\" stroke=\"#1f2937\" stroke-width=\"4\"/>\n    <text x=\"390\" y=\"112\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n    <text x=\"390\" y=\"139\" text-anchor=\"start\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n    <text x=\"406\" y=\"125\" text-anchor=\"start\" fill=\"#1f2937\" font-size=\"14\">V₂ = 6 V</text>\n    <rect x=\"210\" y=\"39\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"210,50 220,50 225,41 235,59 245,41 255,59 260,50 270,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"240\" y=\"32\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₁ = 3 Ω</text>\n    <rect x=\"140\" y=\"179\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"140,190 150,190 155,181 165,199 175,181 185,199 190,190 200,190\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"170\" y=\"222\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₂ = 5 Ω</text>\n    <rect x=\"280\" y=\"179\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"280,190 290,190 295,181 305,199 315,181 325,199 330,190 340,190\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"310\" y=\"222\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₃ = 4 Ω</text>\n    <path d=\"M222,120 A18,18 0 1 1 240,138\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\" marker-end=\"url(#arrI)\"/>\n    <text x=\"240\" y=\"125\" text-anchor=\"middle\" fill=\"#dc2626\" font-size=\"13\" font-weight=\"bold\">I</text>\n  </svg>"
      },
      "opciones": [
        "12.5 V",
        "10 V",
        "15 V",
        "30 V"
      ],
      "respuestaTexto": "B) 10 V",
      "correcta": 1,
      "valor": null,
      "unidad": null,
      "tolerancia": null,
      "pista": "Encuentra primero la corriente del lazo.",
      "pasos": [
        "LVK horaria: +30 − 3I − 6 − 4I − 5I = 0 → 24 = 12I → I = 2 A.",
        "V_R2 = 5 × 2 = 10 V.",
        "Errores: A) ignora V₂ (I = 30/12 = 2.5 A); C) usa I = 3 A.",
        "Comprobación: 30 − 6 − 6 − 8 − 10 = 0 ✔."
      ]
    },
    {
      "id": "5.4",
      "tipo": "numerico",
      "enunciado": "Calcula la corriente I₃ que circula por R₃ usando LCK y LVK.",
      "diagrama": {
        "descripcion": "",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 240\" width=\"440\" height=\"240\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"14\" fill=\"#1f2937\">\n    <defs>\n      <marker id=\"arrI\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#dc2626\"/></marker>\n      <marker id=\"arrK\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#1f2937\"/></marker>\n      <marker id=\"arrB\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2563eb\"/></marker>\n    </defs>\n    <rect width=\"440\" height=\"240\" fill=\"#ffffff\"/>\n    <polyline points=\"80,50 340,50 340,190 80,190 80,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"260,50 260,190\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <circle cx=\"260\" cy=\"50\" r=\"4\" fill=\"#1f2937\"/>\n    <circle cx=\"260\" cy=\"190\" r=\"4\" fill=\"#1f2937\"/>\n    <rect x=\"58\" y=\"104\" width=\"44\" height=\"32\" fill=\"#ffffff\"/>\n    <polyline points=\"80,104 80,114\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"80,126 80,136\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <line x1=\"64\" y1=\"114\" x2=\"96\" y2=\"114\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n    <line x1=\"71\" y1=\"126\" x2=\"89\" y2=\"126\" stroke=\"#1f2937\" stroke-width=\"4\"/>\n    <text x=\"100\" y=\"112\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n    <text x=\"100\" y=\"139\" text-anchor=\"start\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n    <text x=\"54\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">20 V</text>\n    <rect x=\"160\" y=\"39\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"160,50 170,50 175,41 185,59 195,41 205,59 210,50 220,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"190\" y=\"32\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₁ = 2 Ω</text>\n    <rect x=\"249\" y=\"90\" width=\"22\" height=\"60\" fill=\"#ffffff\"/>\n    <polyline points=\"260,90 260,100 251,105 269,115 251,125 269,135 260,140 260,150\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"240\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">R₂ = 4 Ω</text>\n    <rect x=\"329\" y=\"90\" width=\"22\" height=\"60\" fill=\"#ffffff\"/>\n    <polyline points=\"340,90 340,100 331,105 349,115 331,125 349,135 340,140 340,150\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"360\" y=\"125\" text-anchor=\"start\" fill=\"#1f2937\" font-size=\"14\">R₃ = 12 Ω</text>\n    <line x1=\"340\" y1=\"58\" x2=\"340\" y2=\"84\" stroke=\"#dc2626\" stroke-width=\"2.5\" marker-end=\"url(#arrI)\"/>\n    <text x=\"352\" y=\"76\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"14\" font-weight=\"bold\">I₃ = ?</text>\n  </svg>"
      },
      "opciones": [],
      "respuestaTexto": "1 A",
      "correcta": null,
      "valor": 1.0,
      "unidad": "A",
      "tolerancia": 0.01,
      "pista": "Llama V_A al voltaje del nodo superior: V_A = 4·I₂ = 12·I₃.",
      "pasos": [
        "LCK en el nodo superior: I₁ = I₂ + I₃.",
        "Ramas en paralelo (mismo voltaje): 4·I₂ = 12·I₃ → I₂ = 3·I₃. Entonces I₁ = 4·I₃.",
        "LVK por la malla exterior: 20 = 2·I₁ + 12·I₃ = 8·I₃ + 12·I₃ = 20·I₃.",
        "I₃ = 1 A.",
        "Comprobación: I₂ = 3 A, I₁ = 4 A; V_A = 12 V; 20 − 2·4 − 12 = 0 ✔."
      ]
    }
  ],
  "6": [
    {
      "id": "6.1",
      "tipo": "opcion",
      "enunciado": "Usa el método nodal para hallar el voltaje V_A del nodo A respecto a la referencia.",
      "diagrama": {
        "descripcion": "",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 240\" width=\"440\" height=\"240\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"14\" fill=\"#1f2937\">\n    <defs>\n      <marker id=\"arrI\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#dc2626\"/></marker>\n      <marker id=\"arrK\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#1f2937\"/></marker>\n      <marker id=\"arrB\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2563eb\"/></marker>\n    </defs>\n    <rect width=\"440\" height=\"240\" fill=\"#ffffff\"/>\n    <polyline points=\"80,50 340,50 340,190 80,190 80,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"260,50 260,190\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <circle cx=\"260\" cy=\"50\" r=\"4\" fill=\"#1f2937\"/>\n    <circle cx=\"260\" cy=\"190\" r=\"4\" fill=\"#1f2937\"/>\n    <rect x=\"58\" y=\"104\" width=\"44\" height=\"32\" fill=\"#ffffff\"/>\n    <polyline points=\"80,104 80,114\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"80,126 80,136\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <line x1=\"64\" y1=\"114\" x2=\"96\" y2=\"114\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n    <line x1=\"71\" y1=\"126\" x2=\"89\" y2=\"126\" stroke=\"#1f2937\" stroke-width=\"4\"/>\n    <text x=\"100\" y=\"112\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n    <text x=\"100\" y=\"139\" text-anchor=\"start\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n    <text x=\"54\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">18 V</text>\n    <rect x=\"160\" y=\"39\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"160,50 170,50 175,41 185,59 195,41 205,59 210,50 220,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"190\" y=\"32\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₁ = 6 Ω</text>\n    <rect x=\"249\" y=\"90\" width=\"22\" height=\"60\" fill=\"#ffffff\"/>\n    <polyline points=\"260,90 260,100 251,105 269,115 251,125 269,135 260,140 260,150\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"240\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">R₂ = 3 Ω</text>\n    <rect x=\"329\" y=\"90\" width=\"22\" height=\"60\" fill=\"#ffffff\"/>\n    <polyline points=\"340,90 340,100 331,105 349,115 331,125 349,135 340,140 340,150\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"360\" y=\"125\" text-anchor=\"start\" fill=\"#1f2937\" font-size=\"14\">R₃ = 2 Ω</text>\n    <text x=\"270\" y=\"40\" text-anchor=\"start\" fill=\"#2563eb\" font-size=\"14\" font-weight=\"bold\">A</text>\n    <polyline points=\"210,190 210,198\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"198,198 222,198\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"202,203 218,203\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"206,208 214,208\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"210\" y=\"228\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"12\">referencia (0 V)</text>\n  </svg>"
      },
      "opciones": [
        "6 V",
        "3 V",
        "9 V",
        "12 V"
      ],
      "respuestaTexto": "B) 3 V",
      "correcta": 1,
      "valor": null,
      "unidad": null,
      "tolerancia": null,
      "pista": "Escribe tres corrientes que salen del nodo A.",
      "pasos": [
        "LCK en A: (V_A − 18)/6 + V_A/3 + V_A/2 = 0.",
        "Multiplicar por 6: V_A − 18 + 2V_A + 3V_A = 0 → 6V_A = 18.",
        "V_A = 3 V.",
        "Comprobación: (3−18)/6 = −2.5 A; 3/3 = 1 A; 3/2 = 1.5 A; suma = 0 ✔."
      ]
    },
    {
      "id": "6.2",
      "tipo": "numerico",
      "enunciado": "Usa el método nodal para hallar V_A cuando una fuente de corriente inyecta 1 A al nodo A.",
      "diagrama": {
        "descripcion": "",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 240\" width=\"440\" height=\"240\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"14\" fill=\"#1f2937\">\n    <defs>\n      <marker id=\"arrI\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#dc2626\"/></marker>\n      <marker id=\"arrK\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#1f2937\"/></marker>\n      <marker id=\"arrB\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2563eb\"/></marker>\n    </defs>\n    <rect width=\"440\" height=\"240\" fill=\"#ffffff\"/>\n    <polyline points=\"80,50 340,50 340,190 80,190 80,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"260,50 260,190\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <circle cx=\"260\" cy=\"50\" r=\"4\" fill=\"#1f2937\"/>\n    <circle cx=\"260\" cy=\"190\" r=\"4\" fill=\"#1f2937\"/>\n    <rect x=\"58\" y=\"104\" width=\"44\" height=\"32\" fill=\"#ffffff\"/>\n    <polyline points=\"80,104 80,114\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"80,126 80,136\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <line x1=\"64\" y1=\"114\" x2=\"96\" y2=\"114\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n    <line x1=\"71\" y1=\"126\" x2=\"89\" y2=\"126\" stroke=\"#1f2937\" stroke-width=\"4\"/>\n    <text x=\"100\" y=\"112\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n    <text x=\"100\" y=\"139\" text-anchor=\"start\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n    <text x=\"54\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">20 V</text>\n    <rect x=\"160\" y=\"39\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"160,50 170,50 175,41 185,59 195,41 205,59 210,50 220,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"190\" y=\"32\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₁ = 10 Ω</text>\n    <rect x=\"249\" y=\"90\" width=\"22\" height=\"60\" fill=\"#ffffff\"/>\n    <polyline points=\"260,90 260,100 251,105 269,115 251,125 269,135 260,140 260,150\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"240\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">R₂ = 5 Ω</text>\n    <circle cx=\"340\" cy=\"120\" r=\"18\" fill=\"#ffffff\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n    <line x1=\"340\" y1=\"130\" x2=\"340\" y2=\"110\" stroke=\"#1f2937\" stroke-width=\"2\" marker-end=\"url(#arrK)\"/>\n    <text x=\"368\" y=\"125\" text-anchor=\"start\" fill=\"#1f2937\" font-size=\"14\">Is = 1 A</text>\n    <text x=\"270\" y=\"40\" text-anchor=\"start\" fill=\"#2563eb\" font-size=\"14\" font-weight=\"bold\">A</text>\n    <polyline points=\"210,190 210,198\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"198,198 222,198\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"202,203 218,203\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"206,208 214,208\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"210\" y=\"228\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"12\">referencia (0 V)</text>\n  </svg>"
      },
      "opciones": [],
      "respuestaTexto": "10 V",
      "correcta": null,
      "valor": 10.0,
      "unidad": "V",
      "tolerancia": 0.01,
      "pista": "Corrientes que salen de A por resistores = 1 A inyectado.",
      "pasos": [
        "LCK: (V_A − 20)/10 + V_A/5 = 1.",
        "Multiplicar por 10: V_A − 20 + 2V_A = 10 → 3V_A = 30.",
        "V_A = 10 V.",
        "Comprobación: (10−20)/10 = −1 A; 10/5 = 2 A; −1 + 2 = 1 A = Is ✔."
      ]
    },
    {
      "id": "6.3",
      "tipo": "opcion",
      "enunciado": "Con las corrientes de malla horarias I₁ e I₂, ¿qué corriente circula por el resistor compartido R₃ (de arriba hacia abajo)?",
      "diagrama": {
        "descripcion": "",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 510 240\" width=\"510\" height=\"240\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"14\" fill=\"#1f2937\">\n    <defs>\n      <marker id=\"arrI\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#dc2626\"/></marker>\n      <marker id=\"arrK\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#1f2937\"/></marker>\n      <marker id=\"arrB\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2563eb\"/></marker>\n    </defs>\n    <rect width=\"510\" height=\"240\" fill=\"#ffffff\"/>\n    <polyline points=\"100,50 400,50 400,190 100,190 100,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"230,50 230,190\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <circle cx=\"230\" cy=\"50\" r=\"4\" fill=\"#1f2937\"/>\n    <circle cx=\"230\" cy=\"190\" r=\"4\" fill=\"#1f2937\"/>\n    <rect x=\"78\" y=\"104\" width=\"44\" height=\"32\" fill=\"#ffffff\"/>\n    <polyline points=\"100,104 100,114\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"100,126 100,136\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <line x1=\"84\" y1=\"114\" x2=\"116\" y2=\"114\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n    <line x1=\"91\" y1=\"126\" x2=\"109\" y2=\"126\" stroke=\"#1f2937\" stroke-width=\"4\"/>\n    <text x=\"120\" y=\"112\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n    <text x=\"120\" y=\"139\" text-anchor=\"start\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n    <text x=\"74\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">V = 16 V</text>\n    <rect x=\"135\" y=\"39\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"135,50 145,50 150,41 160,59 170,41 180,59 185,50 195,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"165\" y=\"32\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₁ = 2 Ω</text>\n    <rect x=\"285\" y=\"39\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"285,50 295,50 300,41 310,59 320,41 330,59 335,50 345,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"315\" y=\"32\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₂ = 1 Ω</text>\n    <rect x=\"219\" y=\"90\" width=\"22\" height=\"60\" fill=\"#ffffff\"/>\n    <polyline points=\"230,90 230,100 221,105 239,115 221,125 239,135 230,140 230,150\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"250\" y=\"125\" text-anchor=\"start\" fill=\"#1f2937\" font-size=\"14\">R₃ = 2 Ω</text>\n    <path d=\"M149,92 A16,16 0 1 1 165,108\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\" marker-end=\"url(#arrI)\"/>\n    <text x=\"165\" y=\"97\" text-anchor=\"middle\" fill=\"#dc2626\" font-size=\"13\" font-weight=\"bold\">I₁</text>\n    <path d=\"M304,92 A16,16 0 1 1 320,108\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\" marker-end=\"url(#arrI)\"/>\n    <text x=\"320\" y=\"97\" text-anchor=\"middle\" fill=\"#dc2626\" font-size=\"13\" font-weight=\"bold\">I₂</text>\n  </svg>"
      },
      "opciones": [
        "4 A",
        "6 A",
        "2 A",
        "10 A"
      ],
      "respuestaTexto": "C) 2 A",
      "correcta": 2,
      "valor": null,
      "unidad": null,
      "tolerancia": null,
      "pista": "La corriente compartida es I₁ − I₂.",
      "pasos": [
        "Malla 1: (2+2)I₁ − 2I₂ = 16 → 4I₁ − 2I₂ = 16.",
        "Malla 2: −2I₁ + (1+2)I₂ = 0 → I₂ = (2/3)I₁.",
        "Sustituir: 4I₁ − (4/3)I₁ = 16 → (8/3)I₁ = 16 → I₁ = 6 A; I₂ = 4 A.",
        "I_R3 = I₁ − I₂ = 2 A.",
        "B) y A) son las corrientes de malla; D) es su suma."
      ]
    },
    {
      "id": "6.4",
      "tipo": "numerico",
      "enunciado": "¿Cuál es el voltaje en R₃ (positivo en la parte superior)? Usa el método de mallas.",
      "diagrama": {
        "descripcion": "",
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 510 240\" width=\"510\" height=\"240\" font-family=\"Arial, Helvetica, sans-serif\" font-size=\"14\" fill=\"#1f2937\">\n    <defs>\n      <marker id=\"arrI\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#dc2626\"/></marker>\n      <marker id=\"arrK\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#1f2937\"/></marker>\n      <marker id=\"arrB\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2563eb\"/></marker>\n    </defs>\n    <rect width=\"510\" height=\"240\" fill=\"#ffffff\"/>\n    <polyline points=\"100,50 400,50 400,190 100,190 100,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"230,50 230,190\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <circle cx=\"230\" cy=\"50\" r=\"4\" fill=\"#1f2937\"/>\n    <circle cx=\"230\" cy=\"190\" r=\"4\" fill=\"#1f2937\"/>\n    <rect x=\"78\" y=\"104\" width=\"44\" height=\"32\" fill=\"#ffffff\"/>\n    <polyline points=\"100,104 100,114\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"100,126 100,136\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <line x1=\"84\" y1=\"114\" x2=\"116\" y2=\"114\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n    <line x1=\"91\" y1=\"126\" x2=\"109\" y2=\"126\" stroke=\"#1f2937\" stroke-width=\"4\"/>\n    <text x=\"120\" y=\"112\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n    <text x=\"120\" y=\"139\" text-anchor=\"start\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n    <text x=\"74\" y=\"125\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"14\">V₁ = 10 V</text>\n    <rect x=\"135\" y=\"39\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"135,50 145,50 150,41 160,59 170,41 180,59 185,50 195,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"165\" y=\"32\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₁ = 1 Ω</text>\n    <rect x=\"285\" y=\"39\" width=\"60\" height=\"22\" fill=\"#ffffff\"/>\n    <polyline points=\"285,50 295,50 300,41 310,59 320,41 330,59 335,50 345,50\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"315\" y=\"32\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\">R₂ = 3 Ω</text>\n    <rect x=\"219\" y=\"90\" width=\"22\" height=\"60\" fill=\"#ffffff\"/>\n    <polyline points=\"230,90 230,100 221,105 239,115 221,125 239,135 230,140 230,150\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <text x=\"250\" y=\"125\" text-anchor=\"start\" fill=\"#1f2937\" font-size=\"14\">R₃ = 2 Ω</text>\n    <rect x=\"378\" y=\"104\" width=\"44\" height=\"32\" fill=\"#ffffff\"/>\n    <polyline points=\"400,104 400,114\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <polyline points=\"400,126 400,136\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n    <line x1=\"384\" y1=\"114\" x2=\"416\" y2=\"114\" stroke=\"#1f2937\" stroke-width=\"2\"/>\n    <line x1=\"391\" y1=\"126\" x2=\"409\" y2=\"126\" stroke=\"#1f2937\" stroke-width=\"4\"/>\n    <text x=\"420\" y=\"112\" text-anchor=\"start\" fill=\"#dc2626\" font-size=\"16\" font-weight=\"bold\">+</text>\n    <text x=\"420\" y=\"139\" text-anchor=\"start\" fill=\"#2563eb\" font-size=\"16\" font-weight=\"bold\">−</text>\n    <text x=\"436\" y=\"125\" text-anchor=\"start\" fill=\"#1f2937\" font-size=\"14\">V₂ = 3 V</text>\n    <path d=\"M149,92 A16,16 0 1 1 165,108\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\" marker-end=\"url(#arrI)\"/>\n    <text x=\"165\" y=\"97\" text-anchor=\"middle\" fill=\"#dc2626\" font-size=\"13\" font-weight=\"bold\">I₁</text>\n    <path d=\"M304,92 A16,16 0 1 1 320,108\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\" marker-end=\"url(#arrI)\"/>\n    <text x=\"320\" y=\"97\" text-anchor=\"middle\" fill=\"#dc2626\" font-size=\"13\" font-weight=\"bold\">I₂</text>\n  </svg>"
      },
      "opciones": [],
      "respuestaTexto": "6 V",
      "correcta": null,
      "valor": 6.0,
      "unidad": "V",
      "tolerancia": 0.01,
      "pista": "En la malla 2, V₂ opone a I₂, por lo que va con signo negativo en el lado derecho de la ecuación.",
      "pasos": [
        "Malla 1: (1+2)I₁ − 2I₂ = 10 → 3I₁ − 2I₂ = 10.",
        "Malla 2: −2I₁ + (3+2)I₂ = −3 → −2I₁ + 5I₂ = −3.",
        "Multiplicar (1) por 5 y (2) por 2: 15I₁ − 10I₂ = 50; −4I₁ + 10I₂ = −6. Sumando: 11I₁ = 44 → I₁ = 4 A.",
        "De (1): I₂ = (3·4 − 10)/2 = 1 A.",
        "I_R3 = 4 − 1 = 3 A hacia abajo → V_R3 = 3 × 2 = 6 V.",
        "Comprobación: V_T = 10 − 1·4 = 6 V; en la derecha 6 − 3·1 − 3 = 0 ✔."
      ]
    }
  ]
};

function buscarNivel(id) {
  return NIVELES.find((nivel) => nivel.id === Number(id));
}

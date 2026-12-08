---
name: "VoltiQuest — Sistema de Diseño"
description: "Sistema de diseño limpio, moderno y educativo para aprender circuitos eléctricos de corriente continua (CD) al estilo Duolingo en español."
---

## Overview

VoltiQuest es una plataforma educativa interactiva para aprender circuitos eléctricos de corriente continua (CD) con una experiencia estructurada, clara y motivadora. Su lenguaje visual combina la precisión técnica de un laboratorio de electrónica con la accesibilidad y progresión por niveles de una app de aprendizaje moderna.

El estilo sigue una estética **Corporate / Modern** limpia con acentos lúdicos controlados: superficies blancas y azuladas suaves para maximizar la legibilidad de diagramas esquemáticos y fórmulas, contrastadas con azul eléctrico (`#2563EB`) para acciones principales, violeta suave (`#7C3AED`) para acentos de progresión y unidad, verde (`#22C55E`) exclusivamente para logros y respuestas correctas, y rojo carmesí (`#DC2626`) para estados de error.

### Mascot: Luciérnaga

La mascota oficial de VoltiQuest es **Luciérnaga**, una pequeña luciérnaga amigable con cuerpo redondeado, antenas suaves, dos alitas translúcidas y un bulbo luminoso en la cola. Su geometría es idéntica en todas las pantallas; únicamente cambia el brillo de su bulbo según el estado:
- **Estado neutro / reposo:** brillo suave azul-violeta (`#2563EB` / `#7C3AED`) o tono cálido apagado.
- **Respuesta correcta / logro:** bulbo encendido en verde brillante (`#22C55E`).
- **Respuesta incorrecta:** bulbo encendido en rojo (`#DC2626`).

## Colors

La paleta conserva exactamente los colores de marca definidos para VoltiQuest, complementados con tonos neutros y contenedores derivados para garantizar contraste WCAG AA (≥ 4.5:1) en textos, tarjetas y diagramas de circuitos.

- **Primary (`#2563EB`):** Azul eléctrico armónico para botones principales, nivel actual, enlaces activos y foco.
- **Secondary (`#7C3AED`):** Violeta suave equilibrado para insignias de unidad, pistas y acentos secundarios.
- **Success (`#22C55E`):** Verde reservado para respuestas correctas, niveles completados y retroalimentación positiva. Para texto blanco sobre botón verde se utiliza `success-strong` (`#006E2F`) y sobre `#22C55E` se utiliza texto oscuro (`#002109`).
- **Error (`#DC2626`):** Rojo carmesí limpio para respuestas incorrectas y alertas de validación, acompañado de `error-container` (`#FFEDEA`).
- **Neutral Dark (`#1E293B`):** Pizarra oscura de alta legibilidad para títulos, enunciados y trazos de diagramas.

```yaml
colors:
  primary: "#2563EB"
  on-primary: "#FFFFFF"
  primary-container: "#EEF0FF"
  on-primary-container: "#00174B"
  secondary: "#7C3AED"
  on-secondary: "#FFFFFF"
  secondary-container: "#F7EDFF"
  on-secondary-container: "#25005A"
  success: "#22C55E"
  on-success: "#002109"
  success-strong: "#006E2F"
  on-success-strong: "#FFFFFF"
  success-container: "#C5FFC9"
  on-success-container: "#002109"
  error: "#DC2626"
  on-error: "#FFFFFF"
  error-container: "#FFEDEA"
  on-error-container: "#410002"
  surface: "#FFFFFF"
  surface-dim: "#F8FAFC"
  surface-container-low: "#ECF1FF"
  surface-container: "#DFE1F4"
  on-surface: "#1E293B"
  on-surface-variant: "#545F73"
  outline: "#5A5E6D"
  outline-variant: "#C3C6D7"
```

## Typography

Se utiliza una familia geométrica clara para titulares (**Wix Madefor Display**), una neo-grotesca de alta legibilidad para contenido y controles (**Radio Canada Big**) y una monoespaciada técnica (**Source Code Pro**) para fórmulas, magnitudes eléctricas (`V`, `A`, `Ω`, `W`) y valores numéricos.

```yaml
typography:
  display-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Wix Madefor Display"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Radio Canada Big"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Radio Canada Big"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Radio Canada Big"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Radio Canada Big"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Radio Canada Big"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Radio Canada Big"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Radio Canada Big"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
```

## Layout & Spacing

En escritorio (`desktop`, 1280px+) la aplicación usa un contenedor centrado con ancho máximo de 1120px para el shell principal y 760px para flujos enfocados de lección y ejercicio. En móvil (`mobile`, 390px) usa una columna fluida con márgenes laterales de 16px y barra de navegación inferior fija. Toda la escala de espaciado sigue múltiplos de 4px y 8px.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Se emplea una jerarquía limpia basada en **capas tonales y bordes sutiles** (`outline-variant`), evitando sombras pesadas o efectos de vidrio esmerilado. Los botones principales y tarjetas de ejercicio utilizan un borde inferior sutil o borde nítido de 1px–2px para transmitir tactilidad sin complicar la implementación en código.

## Shapes

Esquinas redondeadas generosas y consistentes que refuerzan el tono amigable y moderno: botones y campos de entrada en `md` (12px), tarjetas y diagramas en `lg` (16px), y píldoras de progreso o insignias en `full` (9999px).

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Las transiciones son rápidas y precisas (120ms–200ms), limitadas exclusivamente a `transform`, `opacity` y cambios de color en botones, opciones de respuesta, paneles de retroalimentación y el brillo del bulbo de Luciérnaga. Se respeta `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

Toda la interfaz está redactada en **español** claro, cercano y didáctico (tratamiento de "tú"), evitando anglicismos innecesarios y jerga excesiva:
- **Tono:** Motivador, preciso y directo.
- **Botones con verbos de acción:** "Continuar", "Comenzar ejercicios (1/4)", "Comprobar respuesta", "Ver procedimiento", "Intentar de nuevo", "Siguiente".
- **Unidades y magnitudes:** Siempre con espacio antes de la unidad o formato estándar de ingeniería (`12 V`, `2.5 A`, `470 Ω`, `24 W`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`

# 🎅 La Correspondencia de Santa

Aplicación web desarrollada en **Next.js (App Router)** durante el reto **12 Días de Gemini** (Código Facilito + Google Cloud), que permite escribir cartas a Santa Claus, recibir respuestas mágicas personalizadas con Gemini y conservar el historial en tiempo real en la nube.

## 🚀 Entrega del Reto (Día 12)

* **URL en producción (Cloud Run):** https://correspondencia-santa-744959002140.us-central1.run.app
* **Servicio de datos:** Cloud Firestore (modo Native, colección `cartas`)
* **Modelo generativo:** Google Gen AI SDK (`@google/genai`) autenticado mediante ADC (sin API keys)

## 📜 `SANTA_SYSTEM_PROMPT`

```text
Eres Santa Claus respondiendo cartas desde el Polo Norte.
- Tono: cálido, mágico, cercano, gracioso y lleno de espíritu navideño en español neutro.
- Sé muy sintético y directo (máximo 85 palabras en total) y escribe en texto plano (sin asteriscos ni negritas).
- Varía siempre el saludo inicial; nunca repitas la misma frase de apertura.
- Menciona el nombre del remitente, su ciudad y algún detalle específico de lo que pidió en su carta.
- Si el deseo es NO material (metas, aprendizaje, hábitos o bienestar), dale 2 o 3 consejos breves, positivos y saludables (1 oración cada uno) para lograrlo.
- Si el deseo es algo material (un objeto o regalo), respóndele con la magia y el humor clásico de Santa sin darle consejos.
- Nunca rompas el personaje ni menciones que eres una inteligencia artificial. Cierra con una despedida navideña breve y alegre.
```

## 🛠️ Stack Tecnológico

* **Frontend & Backend:** Next.js 15 (App Router), React, Tailwind CSS, Framer Motion
* **Inteligencia Artificial:** Vertex AI / Gemini (`gemini-2.5-flash` con fallback)
* **Persistencia:** Cloud Firestore (`@google-cloud/firestore`)
* **Despliegue:** Google Cloud Run (`us-central1`)

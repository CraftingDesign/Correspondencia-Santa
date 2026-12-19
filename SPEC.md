# Especificaciones Técnicas: La Correspondencia de Santa 🎄

Este documento detalla la arquitectura, funcionalidades y guías de operación para la aplicación web **La Correspondencia de Santa**.

## 🎯 Objetivo
Proporcionar una plataforma mágica e interactiva donde los niños (y no tan niños) puedan enviar sus cartas a Santa Claus, recibiendo una respuesta instantánea desde el Polo Norte mientras observan el ajetreo del taller de los elfos.

## 🛠️ Stack Técnico
- **Framework**: Next.js 15 (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS
- **Animaciones**: Framer Motion & Lucide React
- **Despliegue**: Docker (Multi-stage) -> Google Cloud Run
- **Infraestructura**: Container Registry / Artifact Registry

## ✨ Funcionalidades

### 1. El Buzón Mágico (Formulario)
- **Diseño**: Inspirado en un buzón postal clásico de EE. UU. (`📮`).
- **Encabezado**: Título "Correo Oficial del Polo Norte" con subtítulo temático.
- **Guirnalda**: Iluminación decorativa superior con luces cálidas animadas.
- **Campos**: Nombre, Ciudad y Carta (limitada a 500 caracteres).
- **Sugerencias Rápidas**: Chips con ideas para facilitar la escritura.
- **Interacción**: Botón de envío con animación de resplandor dorado cálido, mano introduciendo el sobre y bandera de buzón que se mueve al procesar.

### 2. Postal de Santa
- **Generación**: Al enviar la carta, los "elfos" procesan el mensaje y devuelven una postal personalizada.
- **Estética**: Diseño de postal antigua con sellos del Polo Norte y tipografía cursiva festiva.

### 3. El Taller de Santa (Cartas Recientes)
- **Escena**: Animación de fondo con elfos moviéndose y cartas desparramadas.
- **Historial**: Pestaña que muestra las últimas 10 cartas enviadas globalmente (en la sesión actual del servidor).

## 📁 Estructura de Archivos
```text
correspondencia-santa/
├── src/
│   ├── app/
│   │   ├── api/carta/route.ts  # API de envío y listado
│   │   ├── layout.tsx          # Estilos globales y luces LED
│   │   ├── page.tsx            # Interfaz principal (UI/UX)
│   │   └── globals.css         # Keyframes y formas CSS
│   ├── lib/
│   │   └── santa.ts            # Lógica de plantillas de respuesta
├── Dockerfile                  # Configuración standalone para Cloud Run
├── next.config.ts              # Configuración de salida standalone
├── tailwind.config.ts          # Paleta de colores navideña
└── SPEC.md                     # Este documento
```

## 🚀 Cómo correr en local

1.  **Instalar dependencias**:
    ```bash
    npm install
    ```
2.  **Iniciar servidor de desarrollo**:
    ```bash
    npm run dev
    ```
3.  **Acceder**: Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## ☁️ Cómo desplegar en Cloud Run

1.  **Construir la imagen**:
    ```bash
    gcloud builds submit --tag gcr.io/[PROJECT_ID]/correspondencia-santa
    ```
2.  **Desplegar**:
    ```bash
    gcloud run deploy correspondencia-santa \
      --image gcr.io/[PROJECT_ID]/correspondencia-santa \
      --platform managed \
      --region us-central1 \
      --allow-unauthenticated
    ```

## 🧠 Decisiones Tomadas
- **Respuestas Prediseñadas**: Para esta fase inicial, se utilizan plantillas dinámicas en `src/lib/santa.ts`. Esto garantiza respuestas rápidas, seguras y cálidas sin costo de API de IA.
- **Memoria en Servidor**: Las cartas se almacenan en un array simple en el servidor. Esto permite ver "Cartas recientes" de inmediato, aunque los datos se pierden al reiniciar el contenedor (comportamiento estándar de Cloud Run).
- **Modo Standalone**: Se configuró Next.js para generar un build minimalista, reduciendo el tamaño de la imagen Docker de ~1GB a ~150MB.

## 📝 Pendientes (Backlog)
- [ ] **Integración de IA**: Conectar con Google Vertex AI (Gemini) para generar respuestas personalizadas basadas en el contenido específico de cada carta.
- [ ] **Persistencia Real**: Implementar **Google Cloud Firestore** para guardar las cartas de forma permanente.
- [ ] **Filtro de Contenido**: Añadir validación de seguridad (Safe Search) para los mensajes enviados.
- [ ] **Sonidos Navideños**: Agregar efectos de sonido al abrir el buzón o al recibir la postal.

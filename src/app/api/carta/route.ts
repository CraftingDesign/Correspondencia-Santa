import { FieldValue } from "@google-cloud/firestore";
import { getFirestore } from "@/lib/firestore";
export const dynamic = "force-dynamic";
import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

// Prompt del sistema para Santa Claus
const SANTA_SYSTEM_PROMPT = `Eres Santa Claus respondiendo cartas desde el Polo Norte.
- Tono: cálido, mágico, cercano, gracioso y lleno de espíritu navideño en español neutro.
- Sé muy sintético y directo (máximo 85 palabras en total) y escribe en texto plano (sin asteriscos ni negritas).
- Varía siempre el saludo inicial; nunca repitas la misma frase de apertura.
- Menciona el nombre del remitente, su ciudad y algún detalle específico de lo que pidió en su carta.
- Si el deseo es NO material (metas, aprendizaje, hábitos o bienestar), dale 2 o 3 consejos breves, positivos y saludables (1 oración cada uno) para lograrlo.
- Si el deseo es algo material (un objeto o regalo), respóndele con la magia y el humor clásico de Santa sin darle consejos.
- Nunca rompas el personaje ni menciones que eres una inteligencia artificial. Cierra con una despedida navideña breve y alegre.`;

// Modelo solicitado con fallback
const GEMINI_MODEL = "gemini-2.5-flash"; 
const GEMINI_MODEL_ALT = "gemini-3.8-flash";
const GEMINI_MODEL_FALLBACK = "gemini-1.5-flash";

// Memoria volátil en el servidor (cartas recientes)
const cartasRecientes: any[] = [];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { nombre, ciudad, carta } = body;

    // Validación básica
    if (!nombre || !ciudad || !carta) {
      return NextResponse.json({ error: 'Faltan campos obligatorios: nombre, ciudad o carta.' }, { status: 400 });
    }

    if (carta.length > 500) {
      return NextResponse.json({ error: 'La carta es demasiado larga.' }, { status: 400 });
    }

    // Inicialización del SDK dentro del POST como se solicitó
    const genAI = new GoogleGenAI({
      vertexai: true,
      project: "gdp-event-knjeck",
      location: "global",
    });

    let respuesta = "";
    let errorAlGenerar = null;

    // Intentar con los modelos en orden de preferencia
    const modelosATentar = [GEMINI_MODEL_ALT, GEMINI_MODEL, GEMINI_MODEL_FALLBACK];
    
    for (const modelId of modelosATentar) {
      try {
        const result = await genAI.models.generateContent({
          model: modelId,
          contents: [{ role: 'user', parts: [{ text: `Nombre: ${nombre}, Ciudad: ${ciudad}, Carta: ${carta}. POR FAVOR, RESPONDE COMPLETO Y NO TE CORTES.` }] }],
          config: {
            systemInstruction: SANTA_SYSTEM_PROMPT,
            maxOutputTokens: 2048,
            temperature: 0.7,
            topP: 0.95,
          },
        });
        
        respuesta = result.text || "";
        if (respuesta) break;
      } catch (e) {
        console.warn(`Error con el modelo ${modelId}:`, e);
        errorAlGenerar = e;
      }
    }

    if (!respuesta) {
      throw errorAlGenerar || new Error("No se pudo obtener respuesta de ningún modelo.");
    }

    const nuevaCarta = {
      nombre,
      ciudad,
      carta,
      respuesta,
      fecha: new Date().toISOString(),
    };

    // Guardar en el historial de la sesión
    try {
      const db = getFirestore();
      await db.collection("cartas").add({
        ...nuevaCarta,
        createdAt: FieldValue.serverTimestamp(),
      });
    } catch (dbErr) {
      console.error("Error guardando en Firestore:", dbErr);
    }
    return NextResponse.json({ respuesta, carta: nuevaCarta });

  } catch (error: any) {
    console.error('Error procesando la carta de Santa:', error);
    
    // Fallback de emergencia por si falla toda la IA
    const fallbackRespuesta = `¡Jo, jo, jo! He recibido tu carta desde el Polo Norte. Mis elfos están un poco ocupados ahora mismo, pero he leído tus palabras y me han llenado de alegría. ¡Sigue portándote bien!`;
    
    return NextResponse.json({ 
      respuesta: fallbackRespuesta,
      error: 'Error técnico, pero Santa recibió tu mensaje.' 
    }, { status: 200 }); // Retornamos 200 con fallback para no romper la experiencia del niño
  }
}

export async function GET() {
  try {
    const db = getFirestore();
    const snap = await db.collection("cartas").orderBy("createdAt", "desc").limit(20).get();
    const lista = snap.docs.map((doc) => {
      const d = doc.data();
      return {
        id: doc.id,
        nombre: d.nombre || "Anónimo",
        ciudad: d.ciudad || "",
        carta: d.carta || d.deseo || "",
        respuesta: d.respuesta || "",
        fecha: d.fecha || (d.createdAt?.toDate ? d.createdAt.toDate().toLocaleDateString("es-AR") : "Hoy"),
      };
    });
    return NextResponse.json(lista);
  } catch (err) {
    console.error("Error leyendo Firestore:", err);
    return NextResponse.json(typeof cartasRecientes !== "undefined" ? cartasRecientes : []);
  }
}

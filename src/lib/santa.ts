export interface CartaInfo {
  nombre: string;
  ciudad: string;
  carta: string;
}

const plantillas = [
  "¡Jo, jo, jo! Querido/a {nombre}, qué alegría recibir noticias desde {ciudad}. Los elfos ya están trabajando duro en el taller después de leer tus palabras. ¡Rodolfo ha encendido su nariz de la emoción! Sigue portándote así de bien.",
  "¡Hola {nombre}! Recibí tu carta aquí en el Polo Norte. Me encanta saber de mis amigos en {ciudad}. He hablado con los elfos y estamos preparando el trineo para que todo esté listo. ¡Gracias por tu mensaje tan festivo!",
  "¡Feliz Navidad, {nombre}! Qué carta tan bonita nos has enviado desde {ciudad}. El taller está lleno de magia hoy gracias a ti. Los elfos envían muchos saludos y yo ya estoy revisando mi lista dos veces. ¡Un gran abrazo navideño!",
];

export function generarRespuesta({ nombre, ciudad }: CartaInfo): string {
  const indice = Math.floor(Math.random() * plantillas.length);
  return plantillas[indice]
    .replace(/{nombre}/g, nombre)
    .replace(/{ciudad}/g, ciudad);
}

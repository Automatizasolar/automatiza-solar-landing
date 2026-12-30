import { site } from "./site";

/**
 * Política de tratamiento de datos (Ley 1581 de 2012 y Decreto 1377 de 2013).
 * Cubre lo que recoge la web: la reserva de la llamada en Calendly. Es un
 * borrador práctico, no asesoría legal: se valida con un profesional antes de
 * lanzar anuncios. Incluye el pixel de Meta, que solo carga con consentimiento, y
 * (desde el 9 dic 2026) la reserva y sus etapas que el agente le pasa a Meta cifradas.
 */
export const privacy = {
  title: "Política de tratamiento de datos personales",
  updated: "29 de diciembre de 2026",
  sections: [
    {
      h: "Quién trata tus datos",
      p: [
        `Alejandro Piedrahita, de ${site.name}, con domicilio en Medellín, Colombia. Para cualquier cuestión sobre tus datos puedes escribirme a ${site.email} o al WhatsApp ${site.whatsappPretty}.`,
      ],
    },
    {
      h: "Qué datos recojo",
      p: [
        "Los que dejas al reservar una llamada: nombre, correo, número de WhatsApp, la web o el Instagram de tu empresa y el día y la hora que eliges.",
      ],
    },
    {
      h: "Para qué los uso",
      p: [
        "Para contactarte sobre tu solicitud, preparar la llamada y enviarte la confirmación y el recordatorio, y para medir qué anuncios traen reservas y clientes (lo explico abajo). No los vendo y no te apunto a ninguna lista sin que lo pidas.",
      ],
    },
    {
      h: "Quién más los toca",
      p: [
        "La agenda funciona con Calendly, que guarda la reserva por encargo mío; la web y mi asistente de WhatsApp están alojados en Vercel, y Meta (Facebook e Instagram) recibe los datos de medición que explico abajo. Todos tienen sus servidores fuera de Colombia. Al reservar autorizas que tus datos se traten ahí con estas finalidades.",
      ],
    },
    {
      h: "El chat de prueba",
      p: [
        "Lo que escribes en el chat de prueba de la página lo contesta Claude, la inteligencia artificial de Anthropic, que tiene sus servidores fuera de Colombia y puede conservarlo por un tiempo limitado según sus condiciones. Yo no lo guardo ni lo uso para contactarte. No hace falta que pongas tu nombre ni datos reales.",
      ],
    },
    {
      h: "Medición de anuncios",
      p: [
        "Cuando reservas, le aviso a Meta que hubo una reserva y, después, si llegaste a la llamada, si te mandé una propuesta y si contrataste, con su valor. Le mando tu correo, tu número y tu nombre cifrados (Meta no los ve escritos: solo los usa para saber si viste uno de mis anuncios), lo que respondiste en el cuestionario y datos técnicos de tu navegador, como la dirección IP y el clic del anuncio. Esto hace parte de la reserva, así que pasa aunque no aceptes las cookies. Si no quieres que siga pasando con tus datos, escríbeme y lo dejo de hacer.",
      ],
    },
    {
      h: "Cookies",
      p: [
        "Si aceptas las cookies, la página además carga el pixel de Meta, que mide las visitas y qué partes de la página miras y tocas. Si no aceptas, el pixel no se carga y la página funciona igual. Puedes cambiar tu decisión cuando quieras en «Preferencias de cookies», al pie de la página. Aparte, Vercel (donde está alojada la página) cuenta las visitas sin cookies y sin guardar datos que te identifiquen: solo cuántas personas entran, desde qué tipo de aparato y de dónde llegan.",
      ],
    },
    {
      h: "Cuánto tiempo los guardo",
      p: [
        "Mientras dure la conversación comercial contigo, o hasta que me pidas borrarlos.",
      ],
    },
    {
      h: "Tus derechos",
      p: [
        "Puedes conocer, actualizar y rectificar tus datos, pedir prueba de tu autorización, saber cómo se han usado, revocar la autorización o pedir que los borre, y presentar una queja ante la Superintendencia de Industria y Comercio.",
        `Para ejercerlos, escríbeme a ${site.email}. Respondo las consultas en un máximo de diez días hábiles y los reclamos en un máximo de quince, y te confirmo por escrito cuando tus datos estén borrados.`,
      ],
    },
  ],
};

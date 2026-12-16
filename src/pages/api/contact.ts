import type { APIRoute } from "astro";
import { sendEmail } from "@services/mailjet";
import { getContactEmailData } from "@services/mailjet/templates/contact";

export const POST: APIRoute = async ({ request }) => {
  const data = await request.formData().catch(() => null);
  const field = (key: string) => String(data?.get(key) ?? "").trim();
  const name = field("name"),
    email = field("email"),
    message = field("message");
  const date = field("date");
  const origins = new Map(
    Object.entries({
      business: "Empresa",
      partner: "Colaborador",
      header: "Cabecera",
      intro: "Inicio",
      services: "Servicios",
      projects: "Proyectos",
      footer: "Navegación",
      contact: "Contacto",
    }),
  );
  const origin = [
    "vcarpio.dev",
    origins.get(field("mode")),
    origins.get(field("source")),
    ["es", "ca", "en"].includes(field("lang")) && field("lang").toUpperCase(),
  ]
    .filter(Boolean)
    .join(" · ");
  if (
    !name ||
    name.length > 100 ||
    /[\r\n]/.test(name) ||
    email.length > 254 ||
    !/^\S+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !message ||
    message.length > 4000 ||
    (date && !/^\d{4}-\d{2}-\d{2}$/.test(date))
  ) {
    return Response.json({ success: false }, { status: 400 });
  }
  const body = [date && "Fecha propuesta: " + date, message]
    .filter(Boolean)
    .join("\n\n");
  const { success } = await sendEmail(
    getContactEmailData({ name, email, subject: origin, message: body }),
  );
  return Response.json({ success }, { status: success ? 200 : 503 });
};

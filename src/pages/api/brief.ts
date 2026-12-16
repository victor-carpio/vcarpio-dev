import type { APIRoute } from "astro";
import { profile } from "../../data/views";

const templates = {
  es: ["Hola, Victor.", "¿Podríamos hablar de cómo abordar este proyecto?"],
  ca: ["Hola, Victor.", "Podríem parlar de com abordar aquest projecte?"],
  en: ["Hi Victor,", "Could we discuss how to approach this project?"],
};

export const POST: APIRoute = async ({ request }) => {
  const data = await request.json().catch(() => null);
  const project = typeof data?.project === "string" ? data.project.trim() : "";
  const lang = data?.lang ?? "es";
  if (
    !project ||
    project.length > 800 ||
    typeof lang !== "string" ||
    !Object.hasOwn(templates, lang)
  ) {
    return Response.json({ error: profile.draft.input }, { status: 400 });
  }
  const [hello, question] = templates[lang as keyof typeof templates];
  const subject = "vcarpio.dev · IA · " + lang.toUpperCase();
  const body = [hello, project, question].join("\r\n\r\n");
  const to = profile.contact;
  const mailto =
    "mailto:" +
    to +
    "?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(body.toWellFormed());
  return Response.json(
    { to, subject, body, mailto },
    { headers: { "Cache-Control": "no-store" } },
  );
};

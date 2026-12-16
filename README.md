---
import type { Locale } from "../data/copy";
import { view, type Mode } from "../data/views";
interface Props {
  lang: Locale;
  mode: Exclude<Mode, "ai">;
}
const { lang, mode } = Astro.props;
const { t, contact } = view(lang, mode);
const booking = import.meta.env.PUBLIC_BOOKING_URL;
const meeting = mode === "business" || mode === "partner";
---

<section id="contact">
  <div class="wrap contact">
    <div class="context">
      <div class="kicker">{t.talk}</div>
      <h2>{contact}</h2>
      <p id="question" aria-live="polite">
        {t.questionsByMode[mode]}
      </p>
      <a
        href={`mailto:hello@vcarpio.dev?subject=vcarpio.dev%20-%20${mode}%20${lang}`}
      >
        hello@vcarpio.dev ↗
      </a>
      {meeting && booking?.startsWith("https://") && (
        <a href={booking}>{t.start} ↗</a>
      )}
      <div class="social">
        <a href="https://www.linkedin.com/in/victorcarpio/">LinkedIn ↗</a>{" "}
      </div>
    </div>
    <form
      action="/api/contact"
      method="post"
      data-ok={t.ok}
      data-error={t.fail}
    >
      <input type="hidden" name="mode" value={mode} />
      <input type="hidden" name="lang" value={lang} />
      <input type="hidden" name="source" value="contact" />
      <label>
        {t.name}
        <input name="name" required autocomplete="name" maxlength="100" />
      </label>
      <label>
        {t.email}
        <input
          type="email"
          name="email"
          required
          autocomplete="email"
          maxlength="254"
        />
      </label>
      <label class="wide">
        {t.msg}
        <textarea name="message" rows="5" maxlength="3700" required></textarea>
      </label>
      {meeting && (
        <>
          <label class="wide check">
            <input type="checkbox" id="call" />
            {t.date}
          </label>
          <label class="wide date">
            {t.hint}
            <input type="date" name="date" disabled required />
          </label>
        </>
      )}
      <div class="wide submit">
        <button class="btn" type="submit">
          {t.send} ↗
        </button>
        <p role="status"></p>
      </div>
    </form>
  </div>
</section>
<script>
  const form = document.querySelector<HTMLFormElement>("#contact form");
  if (form) {
    const question = document.querySelector<HTMLElement>("#question")!;
    const initial = question.textContent!;
    const source = form.querySelector<HTMLInputElement>("[name=source]")!;
    const msg = form.querySelector("textarea")!;
    document
      .querySelectorAll<HTMLAnchorElement>('a[href="#contact"]')
      .forEach((link) => {
        link.addEventListener("click", () => {
          source.value =
            link.closest("section")?.id ||
            (link.closest("header") ? "header" : "footer");
          question.textContent = link.dataset.prompt || initial;
          msg.placeholder = link.dataset.cue || "";
        });
      });
    document.querySelector("main")!.addEventListener("scrollend",()=>{
      if (Math.abs(form.closest("section")!.getBoundingClientRect().left)>1) {
        source.value="contact";
        question.textContent=initial;
        msg.placeholder="";
      }
    });
    const call = form.querySelector<HTMLInputElement>("#call");
    const setDate = () => {
      if (!call) return;
      const date = form.querySelector<HTMLInputElement>("[type=date]")!;
      date.disabled = !call.checked;
      date.min = new Intl.DateTimeFormat("sv-SE", {
        timeZone: "Europe/Madrid",
      }).format(new Date());
    };
    if (call) call.onchange = setDate;
    setDate();
    form.onsubmit = async (e) => {
      e.preventDefault();
      const button = form.querySelector("button")!;
      const status = form.querySelector("p")!;
      button.disabled = true;
      status.textContent = "…";
      try {
        const body = new FormData(form);
        const res = await fetch(form.action, { method: "POST", body });
        if (!res.ok || !(await res.json()).success) throw Error();
        status.textContent = form.dataset.ok!;
        form.reset();
        question.textContent = initial;
        msg.placeholder = "";
        setDate();
      } catch {
        status.textContent = form.dataset.error!;
      } finally {
        button.disabled = false;
      }
    };
  }
</script>

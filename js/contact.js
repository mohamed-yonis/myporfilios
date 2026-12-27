/* ============================================================
   contact.js
   Contact form: client-side validation + submitting / success /
   error states, submitting through Formspree.

   SETUP: replace FORMSPREE_ENDPOINT with your own Formspree form
   URL (https://formspree.io/f/XXXXXXXX). No secret keys live in
   the client — Formspree endpoints are safe to expose.
   Until a real endpoint is set, submission is blocked and the
   user is told the form is not yet configured.
   ============================================================ */

const FORMSPREE_ENDPOINT = "https://formspree.io/f/your-form-id"; // TODO: replace with your Formspree form ID

(function () {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const fields = ["name", "email", "subject", "message"];
  const statusEl = document.getElementById("formStatus");
  const submitBtn = document.getElementById("submitBtn");
  const submitLabel = document.getElementById("submitLabel");
  const spinner = document.getElementById("submitSpinner");

  const isConfigured =
    FORMSPREE_ENDPOINT &&
    !FORMSPREE_ENDPOINT.includes("your-form-id");

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setError(field, message) {
    const input = document.getElementById(field);
    const err = document.getElementById(`err-${field}`);
    if (!input || !err) return;
    if (message) {
      input.classList.add("has-error");
      input.setAttribute("aria-invalid", "true");
      err.textContent = message;
      err.classList.remove("hidden");
    } else {
      input.classList.remove("has-error");
      input.removeAttribute("aria-invalid");
      err.textContent = "";
      err.classList.add("hidden");
    }
  }

  function validateField(field) {
    const value = (document.getElementById(field)?.value || "").trim();
    if (!value) {
      setError(field, "This field is required.");
      return false;
    }
    if (field === "email" && !EMAIL_RE.test(value)) {
      setError(field, "Please enter a valid email address.");
      return false;
    }
    setError(field, "");
    return true;
  }

  function validateAll() {
    // Validate every field; return true only if all pass.
    return fields.map(validateField).every(Boolean);
  }

  function setStatus(message, kind) {
    statusEl.textContent = message;
    statusEl.classList.remove("text-red-400", "text-green-400", "text-ink-muted");
    statusEl.classList.add(
      kind === "error" ? "text-red-400" : kind === "success" ? "text-green-400" : "text-ink-muted"
    );
  }

  function setSubmitting(on) {
    submitBtn.disabled = on;
    spinner.classList.toggle("hidden", !on);
    submitLabel.textContent = on ? "Sending…" : "Send Message";
  }

  // Live validation feedback once a field has been touched.
  fields.forEach((f) => {
    const input = document.getElementById(f);
    if (!input) return;
    input.addEventListener("blur", () => validateField(f));
    input.addEventListener("input", () => {
      if (input.classList.contains("has-error")) validateField(f);
    });
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    setStatus("", "muted");

    if (!validateAll()) {
      setStatus("Please fix the highlighted fields.", "error");
      // Move focus to the first invalid field.
      const firstBad = fields.find((f) =>
        document.getElementById(f)?.classList.contains("has-error")
      );
      if (firstBad) document.getElementById(firstBad).focus();
      return;
    }

    if (!isConfigured) {
      setStatus(
        "The contact form isn't connected yet. Please email zakimoha104@gmail.com directly.",
        "error"
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });

      if (res.ok) {
        form.reset();
        fields.forEach((f) => setError(f, ""));
        setStatus("Thanks! Your message has been sent. I'll reply soon.", "success");
      } else {
        const data = await res.json().catch(() => ({}));
        const msg =
          data?.errors?.map((x) => x.message).join(" ") ||
          "Something went wrong. Please try again or email directly.";
        setStatus(msg, "error");
      }
    } catch (err) {
      setStatus("Network error. Please try again or email directly.", "error");
    } finally {
      setSubmitting(false);
    }
  });
})();

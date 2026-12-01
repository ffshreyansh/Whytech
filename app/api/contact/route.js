const interests = new Set([
  "",
  "SEO",
  "Shopify development",
  "Shopify app",
  "SaaS or MVP",
  "Something else",
]);

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    return Response.json({ error: "Please check your inquiry and try again." }, { status: 400 });
  }

  if (
    !data || typeof data !== "object" ||
    typeof data.name !== "string" ||
    typeof data.email !== "string" ||
    typeof data.interest !== "string" ||
    typeof data.project !== "string" ||
    typeof data.call !== "boolean" ||
    typeof data.website !== "string"
  ) {
    return Response.json({ error: "Please check your inquiry and try again." }, { status: 400 });
  }

  const name = data.name.trim();
  const email = data.email.trim();
  const project = data.project.trim();

  if (
    !name || name.length > 100 || /[\r\n]/.test(name) ||
    email.length > 254 || !emailPattern.test(email) ||
    !interests.has(data.interest) ||
    !project || project.length > 5000 ||
    data.website
  ) {
    return Response.json({ error: "Please check your inquiry and try again." }, { status: 400 });
  }

  const { ZEPTOMAIL_API_URL, ZEPTOMAIL_TOKEN, ZEPTOMAIL_FROM, CONTACT_EMAIL } = process.env;
  const token = ZEPTOMAIL_TOKEN?.trim().replace(/^Zoho-enczapikey(?:\s+|$)/i, "").trim();
  if (!ZEPTOMAIL_API_URL || !token || !ZEPTOMAIL_FROM || !CONTACT_EMAIL) {
    console.error("Contact form is missing ZeptoMail configuration.");
    return Response.json({ error: "The contact form is unavailable. Please try again later." }, { status: 503 });
  }

  let apiUrl;
  try {
    apiUrl = new URL(ZEPTOMAIL_API_URL);
  } catch {
    console.error("Contact form has an invalid ZeptoMail API URL.");
    return Response.json({ error: "The contact form is unavailable. Please try again later." }, { status: 503 });
  }
  if (apiUrl.protocol !== "https:" || apiUrl.pathname !== "/v1.1/email" || apiUrl.username || apiUrl.password ||
      !/^(?:api\.zeptomail\.(?:com|in|eu|com\.au|ca|com\.cn)|zeptomail\.zoho\.(?:com|in|eu|com\.au|ca|com\.cn)|cpaas\.zoho\.(?:com|in|eu|com\.au|ca|com\.cn))$/.test(apiUrl.hostname)) {
    console.error("Contact form has an invalid ZeptoMail API URL.");
    return Response.json({ error: "The contact form is unavailable. Please try again later." }, { status: 503 });
  }

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Zoho-enczapikey ${token}`,
      },
      body: JSON.stringify({
        from: { address: ZEPTOMAIL_FROM },
        to: [{ email_address: { address: CONTACT_EMAIL } }],
        reply_to: [{ address: email, name }],
        subject: "New website inquiry",
        textbody: `Name: ${name}\nEmail: ${email}\nInterest: ${data.interest || "Not specified"}\nCall requested: ${data.call ? "Yes" : "No"}\n\nProject:\n${project}`,
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      console.error(`ZeptoMail rejected the contact inquiry (HTTP ${response.status}).`);
      return Response.json({ error: "We couldn't send your inquiry. Please try again later." }, { status: 502 });
    }

    return Response.json({ message: "Your inquiry was submitted. Thank you!" });
  } catch (error) {
    console.error("ZeptoMail request failed:", error.name);
    return Response.json({ error: "We couldn't confirm your inquiry was sent. Please try again later." }, { status: 502 });
  }
}

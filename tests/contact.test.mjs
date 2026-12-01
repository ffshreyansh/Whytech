import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { POST } from "../app/api/contact/route.js";

const originalFetch = globalThis.fetch;
const envNames = ["ZEPTOMAIL_API_URL", "ZEPTOMAIL_TOKEN", "ZEPTOMAIL_FROM", "CONTACT_EMAIL"];
const originalEnv = Object.fromEntries(envNames.map((name) => [name, process.env[name]]));
const inquiry = {
  name: "Alex",
  email: "alex@example.com",
  interest: "SEO",
  project: "A new website",
  call: true,
  website: "",
};

function request(data) {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

function configure() {
  process.env.ZEPTOMAIL_API_URL = "https://zeptomail.zoho.com/v1.1/email";
  process.env.ZEPTOMAIL_TOKEN = "test-token";
  process.env.ZEPTOMAIL_FROM = "sender@example.com";
  process.env.CONTACT_EMAIL = "recipient@example.com";
}

afterEach(() => {
  globalThis.fetch = originalFetch;
  for (const name of envNames) {
    if (originalEnv[name] === undefined) delete process.env[name];
    else process.env[name] = originalEnv[name];
  }
});

test("sends the inquiry to the configured inbox with the visitor as reply-to", async () => {
  configure();
  globalThis.fetch = async (url, options) => {
    assert.equal(url.href, process.env.ZEPTOMAIL_API_URL);
    assert.equal(options.headers.Authorization, "Zoho-enczapikey test-token");
    const body = JSON.parse(options.body);
    assert.equal(body.from.address, "sender@example.com");
    assert.equal(body.to[0].email_address.address, "recipient@example.com");
    assert.deepEqual(body.reply_to, [{ address: inquiry.email, name: inquiry.name }]);
    assert.match(body.textbody, /Call requested: Yes/);
    assert.match(body.textbody, /A new website/);
    return new Response(null, { status: 200 });
  };
  const response = await POST(request(inquiry));
  assert.equal(response.status, 200);
});

test("accepts a send mail token copied with the authorization prefix", async () => {
  configure();
  process.env.ZEPTOMAIL_API_URL = "https://cpaas.zoho.in/v1.1/email";
  process.env.ZEPTOMAIL_TOKEN = "Zoho-enczapikey test-token";
  globalThis.fetch = async (url, options) => {
    assert.equal(url.href, process.env.ZEPTOMAIL_API_URL);
    assert.equal(options.headers.Authorization, "Zoho-enczapikey test-token");
    return new Response(null, { status: 200 });
  };
  assert.equal((await POST(request(inquiry))).status, 200);
});

test("rejects malformed, oversized and spam submissions without sending", async () => {
  configure();
  globalThis.fetch = () => { throw new Error("Unexpected send"); };
  for (const data of [
    { ...inquiry, email: "invalid" },
    { ...inquiry, name: " \n " },
    { ...inquiry, interest: "Invalid" },
    { ...inquiry, project: "x".repeat(5001) },
    { ...inquiry, website: "https://spam.example" },
  ]) {
    assert.equal((await POST(request(data))).status, 400);
  }
});

test("reports missing configuration and provider failures", async () => {
  configure();
  delete process.env.ZEPTOMAIL_TOKEN;
  assert.equal((await POST(request(inquiry))).status, 503);

  process.env.ZEPTOMAIL_TOKEN = "Zoho-enczapikey ";
  assert.equal((await POST(request(inquiry))).status, 503);

  configure();
  globalThis.fetch = async () => new Response(null, { status: 401 });
  assert.equal((await POST(request(inquiry))).status, 502);

  globalThis.fetch = async () => { throw new Error("Network error"); };
  assert.equal((await POST(request(inquiry))).status, 502);
});

test("does not send credentials to an untrusted API URL", async () => {
  configure();
  process.env.ZEPTOMAIL_API_URL = "https://example.com/v1.1/email";
  globalThis.fetch = () => { throw new Error("Unexpected send"); };
  assert.equal((await POST(request(inquiry))).status, 503);
});

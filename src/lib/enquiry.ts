import { mailtoUrl, whatsappUrl } from "./site";

export type Enquiry = { name: string; phone: string; business: string; message: string };
export type Channel = "whatsapp" | "email";

/**
 * Submission seam for the enquiry form. There is no backend yet, so the enquiry is
 * handed to the visitor's WhatsApp or email app with the text filled in.
 * To receive enquiries silently, replace this with a route handler or a form
 * service (Formspree, Resend) and keep the same signature.
 */
export async function submitEnquiry(d: Enquiry, channel: Channel): Promise<void> {
  const lines = [`Name: ${d.name}`, `Phone: ${d.phone}`, `Business: ${d.business}`];
  if (d.message) lines.push("", d.message);
  const text = lines.join("\n");

  if (channel === "whatsapp") {
    window.open(whatsappUrl(`Hi, I'd like a website.\n\n${text}`), "_blank", "noopener,noreferrer");
  } else {
    window.location.href = `${mailtoUrl(`Website enquiry from ${d.name}`)}&body=${encodeURIComponent(text)}`;
  }
}

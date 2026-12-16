import Mailjet from "node-mailjet";
import type { RequestData } from "node-mailjet/declarations/request/Request";

export const sendEmail = async (data: RequestData) => {
  const apiKey = import.meta.env.MAILJET_API_KEY;
  const apiSecret = import.meta.env.MAILJET_SECRET_KEY;
  if (!apiKey || !apiSecret) return { success: false };
  try {
    const mailjet = new Mailjet({ apiKey, apiSecret });
    const result = await mailjet
      .post("send", { version: "v3.1" })
      .request(data);
    return { success: [200, 201].includes(result.response.status) };
  } catch {
    console.error("Mailjet delivery failed");
    return { success: false };
  }
};

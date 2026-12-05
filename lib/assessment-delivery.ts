export type DeliveryEmail = { from: string; to: string; subject: string; html: string; text: string };
export type DeliveryResponse = { accepted: boolean; status: number };
export type EmailSender = (email: DeliveryEmail, idempotencyKey: string) => Promise<DeliveryResponse>;

export async function deliverAssessmentEmails(sender: EmailSender, input: { internal: DeliveryEmail; prospect: DeliveryEmail; idempotencyKey: string }) {
  const [internalResult, prospectResult] = await Promise.allSettled([
    sender(input.internal, `${input.idempotencyKey}-internal`),
    sender(input.prospect, `${input.idempotencyKey}-prospect`),
  ]);
  return {
    internalAccepted: internalResult.status === "fulfilled" && internalResult.value.accepted,
    prospectAccepted: prospectResult.status === "fulfilled" && prospectResult.value.accepted,
  };
}


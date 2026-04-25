export async function GET() {
  return Response.json({
    ok: true,
    app: "الشيماء Ultra Max Complete",
    version: "10.0.0",
    aiConfigured: Boolean(process.env.REPLICATE_API_TOKEN && (process.env.REPLICATE_MODEL_VERSION || process.env.REPLICATE_MODEL))
  });
}

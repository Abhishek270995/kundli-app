import crypto from "crypto";

/**
 * Vercel Serverless Function: POST /api/verify-razorpay
 * Verifies Razorpay Checkout HMAC-SHA256 payment signature securely server-side.
 * Requires RAZORPAY_KEY_SECRET set in Vercel Environment Variables.
 */
export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) {
    return res.status(503).json({ ok: false, error: "Server secret not configured" });
  }

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body || {};
  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return res.status(400).json({ ok: false, error: "Missing required Razorpay fields" });
  }

  const expected = crypto
    .createHmac("sha256", secret)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest("hex");

  const valid =
    expected.length === razorpay_signature.length &&
    crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(razorpay_signature));

  if (!valid) {
    return res.status(400).json({ ok: false, error: "Invalid payment signature" });
  }

  return res.status(200).json({
    ok: true,
    verified: true,
    paymentId: razorpay_payment_id,
    orderId: razorpay_order_id,
  });
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const { token } = req.body;
  const secretKey = process.env.RECAPTCHA_SECRET_KEY;

  try {
    const verifyRes = await fetch(
      `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${token}`,
      { method: "POST" }
    );

    const data = await verifyRes.json();

    if (data.success && data.score >= 0.5) {
      return res.status(200).json({ success: true });
    } else {
      return res.status(400).json({ success: false, data });
    }
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

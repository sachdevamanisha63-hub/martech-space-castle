// ✅ /pages/api/verify-recaptcha.js OR /app/api/verify-recaptcha/route.js
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, message: "Method not allowed" });
  }

  const { token } = req.body;

  if (!token) {
    return res.status(400).json({ success: false, message: "Missing token" });
  }

  try {
    // 🔑 Your secret key from Google reCAPTCHA
    const secretKey = process.env.RECAPTCHA_SECRET_KEY;

    const response = await fetch(
      `https://www.google.com/recaptcha/api/siteverify`,
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: `secret=${secretKey}&response=${token}`,
      }
    );

    const data = await response.json();

    if (data.success && data.score > 0.5) {
      return res.status(200).json({ success: true });
    } else {
      return res.status(400).json({ success: false, score: data.score });
    }
  } catch (error) {
    console.error("reCAPTCHA verification failed:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

export default async function handler(req, res) {
  const { token } = req.body;

  const response = await fetch(
    `https://www.google.com/recaptcha/api/siteverify?secret=YOUR_SECRET_KEY&response=${token}`,
    { method: "POST" }
  );
  const data = await response.json();

  if (!data.success || data.score < 0.5) {
    return res.status(400).json({ message: "reCAPTCHA failed" });
  }

  // Continue with sending email or processing form
}

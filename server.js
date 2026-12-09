require("dotenv").config();
const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");

const PORT = process.env.PORT || 5000;
const CONTACT_TO = process.env.CONTACT_TO;

const app = express();
const router = express.Router();

app.use(cors());
app.use(express.json());
app.use("/", router);
app.listen(PORT, () => console.log(`Servidor de contacto en puerto ${PORT}`));

const contactEmail = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: Number(process.env.SMTP_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

contactEmail.verify((error) => {
  if (error) {
    console.error("Error configurando SMTP:", error.message);
  } else {
    console.log("SMTP listo para enviar correos");
  }
});

router.post("/contact", (req, res) => {
  const { firstName = "", lastName = "", email = "", phone = "", message = "" } = req.body || {};

  if (!firstName || !email || !message) {
    return res.status(400).json({ code: 400, status: "Faltan campos obligatorios" });
  }

  const name = `${firstName} ${lastName}`.trim();
  const mail = {
    from: process.env.SMTP_USER,
    replyTo: email,
    to: CONTACT_TO || process.env.SMTP_USER,
    subject: "Contacto desde el portafolio",
    html: `
      <p><strong>Nombre:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Teléfono:</strong> ${phone}</p>
      <p><strong>Mensaje:</strong></p>
      <p>${message}</p>
    `,
  };

  contactEmail.sendMail(mail, (error) => {
    if (error) {
      return res.status(500).json({ code: 500, status: error.message });
    }
    res.json({ code: 200, status: "Mensaje enviado" });
  });
});

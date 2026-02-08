const express = require("express");
const cors = require("cors");
const sgMail = require("@sendgrid/mail");

const app = express();
app.use(cors());
app.use(express.json());

// API KEY vem de variável de ambiente no Render
sgMail.setApiKey(process.env.SENDGRID_API_KEY);


// Endpoint para enviar código
app.post("/send-code", async (req, res) => {
  const { email, code } = req.body;

  if (!email || !code) {
    return res.status(400).json({ error: "Email e código são obrigatórios." });
  }

  const msg = {
    to: email,
    from: "far.ramos@sapo.pt",
    subject: "Código de Verificação - App RH",
    text: `O seu código de verificação é: ${code}`,
    html: `<p>O seu código de verificação é:</p><h2>${code}</h2>`,
  };

  try {
    await sgMail.send(msg);
    console.log(`✔ Email enviado para ${email}`);
    res.json({ success: true });
  } catch (error) {
    console.error("❌ Erro ao enviar email:", error.response?.body || error);
    res.status(500).json({ error: "Falha ao enviar email." });
  }
});

// Porta dinâmica para Render, 3000 em local
const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor a correr na porta ${PORT}`);
});

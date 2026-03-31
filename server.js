const express = require("express");
const twilio = require("twilio");

const app = express();
app.use(express.json());

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;

const client = twilio(accountSid, authToken);

const FROM = process.env.FROM_WHATSAPP || "whatsapp:+14155238886";
const TO = process.env.TO_WHATSAPP;

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.post("/webhook", (req, res) => {
  const data = req.body || {};  // 🛡️ prevent crash

  console.log("Incoming data:", data);

  const message =
`📊 TRADE ALERT
━━━━━━━━━━━━━━
📌 Symbol: ${(data.exchange || "N/A")}:${(data.ticker || "N/A")}
📈 Side: ${data.side || "N/A"}
💰 Price: ${data.price || "N/A"}
⏱️ TF: ${data.interval || "N/A"}
━━━━━━━━━━━━━━`;

  // respond immediately (important for TradingView)
  res.status(200).send("OK");

  // send WhatsApp in background
  client.messages.create({
    from: FROM,
    to: TO,
    body: message
  })
  .then(() => {
    console.log("Message sent:", message);
  })
  .catch((err) => {
    console.error("TWILIO ERROR:", err.message);
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

 
     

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

app.post("/webhook", async (req, res) => {
  try {
    const data = req.body;

    const message =
`📊 TRADE ALERT
━━━━━━━━━━━━━━
📌 Symbol: ${data.exchange || "N/A"}:${data.ticker || "N/A"}
📈 Side: ${data.side || "N/A"}
💰 Price: ${data.price || "N/A"}
⏱️ TF: ${data.interval || "N/A"}
━━━━━━━━━━━━━━`;

    await client.messages.create({
      from: FROM,
      to: TO,
      body: message
    });

    console.log("Message sent:", message);
    res.send("Alert sent");
  } catch (err) {
    console.error("Error:", err.message);
    res.status(500).send("Error sending message");
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

 
     

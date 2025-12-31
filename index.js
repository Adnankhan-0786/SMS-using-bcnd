const express = require("express");
const app = express();
const port = 2000;

const Twilio = require("twilio");
const dotenv = require("dotenv");
dotenv.config();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authTokin = process.env.TWILIO_AUTH_TOKEN;

const client = new Twilio(accountSid, authTokin);

app.post("/send-sms", async (req, res) => {
  const { to, message } = req.body;

  try {
    const result = await client.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: to
    });

    res.status(200).json({
      sid: result.sid,
      message: "SMS sent successfully"
    });

  } catch (err) {
    res.status(500).json({
      message: "Failed to send SMS",
      error: err.message
    });
  }
});

app.get("/", (req, res) => {
  res.render("smspage");
});

app.listen(port, () => {
  console.log(`server is working on port no :${port}`);
});

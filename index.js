import express from "express";
import bodyParser from "body-parser";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(bodyParser.json());

const CHANNEL_ACCESS_TOKEN = process.env.CHANNEL_ACCESS_TOKEN;
const CHANNEL_SECRET = process.env.CHANNEL_SECRET;

// Respon sesuai PDF (1–8)
const responses = {
  "1": `PAGI TEKNIK!! 🦁🔵 
 
𝐃𝐚𝐟𝐭𝐚𝐫 𝐊𝐞𝐥𝐨𝐦𝐩𝐨𝐤 𝐌𝐚𝐛𝐢𝐦 𝐅𝐓𝐔𝐈 𝟐𝟎𝟐𝟓 dapat kamu akses pada link berikut: 
👥bit.ly/KelompokMABIMFTUI2025 
 
Kemahasiswaan BEM FTUI 2025 
#KemahasiswaanBEMFTUI 
BEM FTUI 2025 
#EkskalasiRuangBiru`,
  
  "2": `PAGI TEKNIK!! 🦁🔵 
 
Guidebook Mabim FTUI 2025 dapat kamu akses pada link berikut: 
🔗bit.ly/GuidebookMABIMFTUI2025 
 
Kemahasiswaan BEM FTUI 2025 
#KemahasiswaanBEMFTUI 
BEM FTUI 2025 
#EkskalasiRuangBiru`,

  "3": `PAGI TEKNIK!! 🦁🔵 
 
Seluruh penugasan pada pekan pertama (30 Agustus - 5 September ) dapat 
kamu akses pada link berikut 
📚bit.ly/PenugasanPekanPertamaMABIMFTUI2025 
 
Kemahasiswaan BEM FTUI 2025 
#KemahasiswaanBEMFTUI 
BEM FTUI 2025 
#EkskalasiRuangBiru`,

  "4": `PAGI TEKNIK!! 🦁🔵 
 
Saat ini belum ada penugasan untuk pekan kedua. Pastikan kamu telah 
mendapatkan kelompok dan mengerjakan tugas yang telah ada pada pekan 
sebelumnya. Stay tuned! 
 
Kemahasiswaan BEM FTUI 2025 
#KemahasiswaanBEMFTUI 
BEM FTUI 2025 
#EkskalasiRuangBiru`,

  "5": `PAGI TEKNIK!! 🦁🔵 
 
Saat ini belum ada penugasan untuk pekan ketiga. Pastikan kamu telah 
mendapatkan kelompok dan mengerjakan tugas yang telah ada pada pekan 
sebelumnya. Stay tuned! 
 
Kemahasiswaan BEM FTUI 2025 
#KemahasiswaanBEMFTUI 
BEM FTUI 2025 
#EkskalasiRuangBiru`,

  "6": `PAGI TEKNIK!! 🦁🔵 
 
Saat ini belum ada penugasan untuk pekan keempat. Pastikan kamu telah 
mendapatkan kelompok dan mengerjakan tugas yang telah ada pada pekan 
sebelumnya. Stay tuned! 
 
Kemahasiswaan BEM FTUI 2025 
#KemahasiswaanBEMFTUI 
BEM FTUI 2025 
#EkskalasiRuangBiru`,

  "7": `PAGI TEKNIK!! 🦁🔵 
 
Saat ini belum ada penugasan untuk pekan kelima. Pastikan kamu telah 
mendapatkan kelompok dan mengerjakan tugas yang telah ada pada pekan 
sebelumnya. Stay tuned! 
 
Kemahasiswaan BEM FTUI 2025 
#KemahasiswaanBEMFTUI 
BEM FTUI 2025 
#EkskalasiRuangBiru`,

  "8": `PAGI TEKNIK!! 🦁🔵 
 
Saat ini kamu berada dalam antrian. Apabila admin tidak membalas dalam 
waktu yang cukup lama, kamu bisa menghubungi narahubung yang tersedia 
pada masing-masing broadcast yaa!`,
};

let userStates = {};

app.post("/webhook", async (req, res) => {
  const events = req.body.events;

  for (let event of events) {
    if (event.type === "message" && event.message.type === "text") {
      const userId = event.source.userId;
      const userMessage = event.message.text.trim();

      if (userMessage === "9") {
        userStates[userId] = true;
        await replyMessage(event.replyToken, "✅ Kamu kembali ke menu. Silakan ketik angka 1–8.");
      } else if (userStates[userId] && responses[userMessage]) {
        await replyMessage(event.replyToken, responses[userMessage]);
      } else if (!userStates[userId]) {
        await replyMessage(event.replyToken, "ℹ️ Silakan ketik 9 untuk kembali ke menu.");
      }
    }
  }

  res.sendStatus(200);
});

async function replyMessage(replyToken, text) {
  try {
    await axios.post("https://api.line.me/v2/bot/message/reply", {
      replyToken,
      messages: [{ type: "text", text }],
    }, {
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${CHANNEL_ACCESS_TOKEN}`,
      },
    });
  } catch (err) {
    console.error("Error reply:", err.response?.data || err.message);
  }
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Bot jalan di port ${PORT}`));

const express = require("express");
const app = express();

app.use(express.json());

let visits = [];

app.get("/", (req, res) => {
  res.send(`
    <h1>VisitorTrack</h1>
    <p>مرحباً بك في VisitorTrack</p>
    <p>نظام إحصائيات الزيارات</p>
    <button onclick="recordVisit()">موافقة على تسجيل الزيارة</button>
    <script>
      function recordVisit() {
        fetch('/api/visit', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({consent: true})
        }).then(() => alert('تم تسجيل الزيارة'));
      }
    </script>
  `);
});

app.post("/api/visit", (req, res) => {
  if (req.body.consent !== true) {
    return res.status(400).json({error: "Consent required"});
  }

  visits.push({
    time: new Date().toISOString(),
    device: req.headers["user-agent"] || "Unknown"
  });

  res.json({success: true});
});

app.get("/api/stats", (req, res) => {
  res.json({totalVisits: visits.length});
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("VisitorTrack is running");
});

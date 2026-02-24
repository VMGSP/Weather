const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', async (req, res) => {
  try {
    // Fetch weather from wttr.in
    const weatherRes = await fetch('https://wttr.in/Miami?format=j1');
    const weather = await weatherRes.json();
    
    const current = weather.current_condition[0];
    const tempC = current.temp_C;
    const tempF = current.temp_F;
    const humidity = current.humidity;
    const windKph = current.windspeedKmph;
    const desc = current.weatherDesc[0].value;
    const icon = getWeatherIcon(current.weatherCode);
    
    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Miami Weather & News</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
      padding: 40px 20px;
      color: #fff;
    }
    .container { max-width: 800px; margin: 0 auto; }
    h1 { text-align: center; font-size: 2.5rem; margin-bottom: 30px; text-shadow: 2px 2px 4px rgba(0,0,0,0.2); }
    .card {
      background: rgba(255,255,255,0.15);
      backdrop-filter: blur(10px);
      border-radius: 20px;
      padding: 30px;
      margin-bottom: 30px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.1);
    }
    .weather-main {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 20px;
      flex-wrap: wrap;
    }
    .weather-icon { font-size: 5rem; }
    .weather-temp { font-size: 4rem; font-weight: 300; }
    .weather-details {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 20px;
      margin-top: 30px;
    }
    .detail { text-align: center; }
    .detail-label { font-size: 0.9rem; opacity: 0.8; margin-bottom: 5px; }
    .detail-value { font-size: 1.5rem; font-weight: 500; }
    h2 { margin-bottom: 20px; font-size: 1.5rem; }
    .news-item {
      padding: 15px 0;
      border-bottom: 1px solid rgba(255,255,255,0.2);
    }
    .news-item:last-child { border-bottom: none; }
    .news-title { font-weight: 600; margin-bottom: 5px; }
    .news-desc { opacity: 0.9; font-size: 0.95rem; }
    .footer { text-align: center; margin-top: 30px; opacity: 0.7; font-size: 0.9rem; }
  </style>
</head>
<body>
  <div class="container">
    <h1>🌴 Miami Weather & News</h1>
    
    <div class="card">
      <div class="weather-main">
        <span class="weather-icon">${icon}</span>
        <span class="weather-temp">${tempC}°C / ${tempF}°F</span>
      </div>
      <p style="text-align:center; margin-top:10px; font-size:1.2rem;">${desc}</p>
      <div class="weather-details">
        <div class="detail">
          <div class="detail-label">Humidity</div>
          <div class="detail-value">${humidity}%</div>
        </div>
        <div class="detail">
          <div class="detail-label">Wind</div>
          <div class="detail-value">${windKph} km/h</div>
        </div>
        <div class="detail">
          <div class="detail-label">Location</div>
          <div class="detail-value">Miami, FL</div>
        </div>
      </div>
    </div>
    
    <div class="card">
      <h2>📰 Latest Miami News</h2>
      <div class="news-item">
        <div class="news-title">Flight Delays from Northeast Snowstorm</div>
        <div class="news-desc">Severe snowstorm causing cancellations and delays rippling to South Florida.</div>
      </div>
      <div class="news-item">
        <div class="news-title">Miami Beach Spring Break Campaign</div>
        <div class="news-desc">City targeting health-conscious tourists, warning against reckless partying.</div>
      </div>
      <div class="news-item">
        <div class="news-title">$300K Lottery Scratch-Off Theft</div>
        <div class="news-desc">Food store manager in Little Haiti arrested for habitual lottery ticket theft.</div>
      </div>
      <div class="news-item">
        <div class="news-title">US Hockey Team Celebrates in Miami</div>
        <div class="news-desc">Olympic gold medalists celebrated their win before heading to Washington D.C.</div>
      </div>
      <div class="news-item">
        <div class="news-title">Amazon Driver Package Theft</div>
        <div class="news-desc">Miami-Dade deputies arrested delivery driver accused of stealing customer packages.</div>
      </div>
    </div>
    
    <p class="footer">Built with 🖤 by NatashaAI • Weather data from wttr.in</p>
  </div>
</body>
</html>`;
    
    res.send(html);
  } catch (error) {
    res.status(500).send('Error fetching weather data: ' + error.message);
  }
});

function getWeatherIcon(code) {
  const icons = {
    '113': '☀️', '116': '⛅', '119': '☁️', '122': '☁️',
    '143': '🌫️', '176': '🌦️', '179': '🌨️', '182': '🌨️',
    '185': '🌨️', '200': '⛈️', '227': '🌨️', '230': '❄️',
    '248': '🌫️', '260': '🌫️', '263': '🌧️', '266': '🌧️',
    '281': '🌧️', '284': '🌧️', '293': '🌧️', '296': '🌧️',
    '299': '🌧️', '302': '🌧️', '305': '🌧️', '308': '🌧️',
    '311': '🌧️', '314': '🌧️', '317': '🌨️', '320': '🌨️',
    '323': '🌨️', '326': '🌨️', '329': '❄️', '332': '❄️',
    '335': '❄️', '338': '❄️', '350': '🌨️', '353': '🌧️',
    '356': '🌧️', '359': '🌧️', '362': '🌨️', '365': '🌨️',
    '368': '🌨️', '371': '❄️', '374': '🌨️', '377': '🌨️',
    '386': '⛈️', '389': '⛈️', '392': '⛈️', '395': '❄️'
  };
  return icons[code] || '🌤️';
}

app.listen(PORT, () => {
  console.log(`Miami Weather & News app running on port ${PORT}`);
});

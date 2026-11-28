const simbol11 = document.querySelector('.simbol11');
const simbol12 = document.querySelector('.simbol12');

// 1. Binance Crypto (Preț inițial REST + Stream Live WebSocket)
async function loadInitialCrypto() {
  try {
    const [btcRes, ethRes] = await Promise.all([
      fetch('https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT'),
      fetch('https://api.binance.com/api/v3/ticker/price?symbol=ETHUSDT'),
    ]);
    if (btcRes.ok && simbol11) {
      const btc = await btcRes.json();
      const price = parseFloat(btc.price);
      btctrend = price;
      simbol11.textContent = '$' + price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
    if (ethRes.ok && simbol12) {
      const eth = await ethRes.json();
      const price = parseFloat(eth.price);
      ethtrend = price;
      simbol12.textContent = '$' + price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
  } catch (err) {
    console.error('Binance REST error:', err);
  }
}

let btctrend = 100000;
let ethtrend = 4000;
loadInitialCrypto();

const socket = new WebSocket(
  'wss://data-stream.binance.vision/stream?streams=btcusdt@trade/ethusdt@trade'
);

socket.addEventListener('message', (event) => {
  const payload = JSON.parse(event.data);
  const trade = payload.data;
  if (!trade?.s || !trade?.p) return;

  const pp = parseFloat(trade.p);

  if (trade.s === 'BTCUSDT' && simbol11) {
    const formatted = '$' + pp.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    if (pp !== btctrend) {
      const isUp = pp > btctrend;
      const arrow = isUp
        ? '<span style="color:#15803d;">▲</span>'
        : '<span style="color:#dc2626;">▼</span>';
      simbol11.innerHTML = `${formatted} ${arrow}`;
      btctrend = pp;
    }
  } else if (trade.s === 'ETHUSDT' && simbol12) {
    const formatted = '$' + pp.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    if (pp !== ethtrend) {
      const isUp = pp > ethtrend;
      const arrow = isUp
        ? '<span style="color:#15803d;">▲</span>'
        : '<span style="color:#dc2626;">▼</span>';
      simbol12.innerHTML = `${formatted} ${arrow}`;
      ethtrend = pp;
    }
  }
});

// 2. Hero Image Slideshow
const myimage = document.querySelector('#myimage');
const picturemix = [
  './pictures/blog.jpeg',
  './pictures/cafe.jpeg',
  './pictures/food.jpeg',
  './pictures/hotel.jpeg',
  './pictures/interiordesign.jpeg',
  './pictures/nature.jpeg',
  './pictures/catering.jpeg',
];

let run = 0;
function changeimg() {
  if (!myimage) return;
  myimage.src = picturemix[run % picturemix.length];
  run += 1;
}
setInterval(changeimg, 4000);

// 3. Accurate New York Clock (handles EDT/EST automatically)
const timedisplay = document.querySelector('.time');
function localTime() {
  if (!timedisplay) return;
  const nyTime = new Date().toLocaleTimeString('en-US', {
    timeZone: 'America/New_York',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  timedisplay.textContent = `Ora New York: ${nyTime}`;
}
localTime();
setInterval(localTime, 1000);

// 4. Stock Ticker via Netlify Function
const shares = ['AMZN', 'AAPL', 'GOOG', 'META', 'TSLA', 'NVDA', 'MSFT', 'AVGO', 'AMD', 'IBM', 'MU'];
const symbolIds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 13];
const tickerMap = {};

shares.forEach((symbol, i) => {
  tickerMap[symbol] = document.querySelectorAll(`.simbol${symbolIds[i]}`);
});

const marketstatus = document.querySelector('.marketstatus');

async function checkPrices() {
  try {
    const res = await fetch('/.netlify/functions/market-data');
    if (!res.ok) return;
    const payload = await res.json();
    const status = payload.status || payload.marketStatus;
    const quotes = payload.quotes || [];

    if (status && marketstatus) {
      marketstatus.textContent = `Piețe SUA: ${status.isOpen ? 'Deschis' : 'Închis'}`;
    }

    quotes.forEach(({ symbol, data }) => {
      if (!data || typeof data.dp !== 'number') return;
      const labels = tickerMap[symbol];
      if (!labels?.length) return;

      const isUp = data.dp >= 0;
      const arrow = isUp
        ? '<span style="color:#15803d;">▲</span>'
        : '<span style="color:#dc2626;">▼</span>';
      const html = `${symbol}: $${Number(data.c).toFixed(2)} ${arrow}`;

      labels.forEach((label) => {
        label.innerHTML = html;
        label.style.color = '';
      });
    });
  } catch (error) {
    console.error('Market data error:', error);
  }
}

checkPrices();
setInterval(checkPrices, 100000);


// 5. Curs Valutar Live (Frankfurter API — fără cheie API)
async function loadExchangeRates() {
  const fxList = document.getElementById('fxRates');
  const fxDate = document.getElementById('fxDate');
  if (!fxList) return;

  try {
    const [eurRes, usdRes, gbpRes] = await Promise.all([
      fetch('https://api.frankfurter.dev/v1/latest?base=EUR&symbols=RON,GBP'),
      fetch('https://api.frankfurter.dev/v1/latest?base=USD&symbols=RON'),
      fetch('https://api.frankfurter.dev/v1/latest?base=GBP&symbols=RON'),
    ]);

    if (!eurRes.ok || !usdRes.ok || !gbpRes.ok) return;
    const [eurData, usdData, gbpData] = await Promise.all([
      eurRes.json(),
      usdRes.json(),
      gbpRes.json(),
    ]);

    if (fxDate && eurData.date) {
      fxDate.textContent = `Data: ${eurData.date}`;
    }

    fxList.innerHTML = `
      <li><span>1 EUR → RON</span><strong>${eurData.rates.RON.toFixed(4)} lei</strong></li>
      <li><span>1 USD → RON</span><strong>${usdData.rates.RON.toFixed(4)} lei</strong></li>
      <li><span>1 GBP → RON</span><strong>${gbpData.rates.RON.toFixed(4)} lei</strong></li>
      <li><span>1 EUR → GBP</span><strong>£${eurData.rates.GBP.toFixed(4)}</strong></li>
    `;
  } catch (err) {
    console.error('Eroare curs valutar:', err);
  }
}

// 6. Vremea Live (Open-Meteo API — București, Chișinău, Londra)
async function loadWeather() {
  const weatherList = document.getElementById('weatherList');
  if (!weatherList) return;

  const cities = [
    { name: 'București', lat: 44.4268, lon: 26.1025 },
    { name: 'Chișinău', lat: 47.0105, lon: 28.8638 },
    { name: 'Londra', lat: 51.5072, lon: -0.1276 },
  ];

  try {
    const results = await Promise.all(
      cities.map(async (city) => {
        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,wind_speed_10m`
        );
        if (!res.ok) return { name: city.name, temp: '--', wind: '--' };
        const json = await res.json();
        return {
          name: city.name,
          temp: Math.round(json.current.temperature_2m),
          wind: Math.round(json.current.wind_speed_10m),
        };
      })
    );

    weatherList.innerHTML = results
      .map(
        (c) =>
          `<li><span>${c.name}</span><strong>${c.temp}°C • vânt ${c.wind} km/h</strong></li>`
      )
      .join('');
  } catch (err) {
    console.error('Eroare meteo:', err);
  }
}

loadExchangeRates();
loadWeather();
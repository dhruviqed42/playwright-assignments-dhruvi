/**
 * Assignment 10 – Local test server
 * ============================================================================
 * A minimal Express/Node HTTP server that serves the fixture HTML pages used
 * by the API mocking tests. Playwright's webServer block in playwright.config.js
 * starts this automatically when `--project=assignment10` is run.
 *
 * Endpoints:
 *   GET /          → fixture HTML: simple event-listing app with a sandbox banner
 *   GET /booking   → fixture HTML: booking detail page (requires auth header)
 *   GET /health    → {"status":"ok"} – used by Playwright's webServer.url check
 *   GET /api/events → JSON list of events (mocked per-test via page.route())
 *   GET /api/booking/:id → JSON booking (mocked per-test)
 */

const http = require('http');
const path = require('path');

const PORT = 4173;

const MAIN_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Event Booking App</title>
  <style>
    body { font-family: sans-serif; padding: 20px; }
    #sandbox-banner { background:#f5a623; color:#fff; padding:8px 16px; border-radius:4px; display:none; }
    #sandbox-banner.visible { display:block; }
    #events-container .event-card { border:1px solid #ccc; margin:8px 0; padding:12px; border-radius:4px; }
    #error-msg { color:red; display:none; }
    #error-msg.visible { display:block; }
  </style>
</head>
<body>
  <div id="sandbox-banner" role="banner" aria-label="Sandbox mode banner">
    ⚠ SANDBOX MODE – data is not real
  </div>
  <h1>Upcoming Events</h1>
  <div id="events-container">Loading...</div>
  <p id="error-msg">Failed to load events.</p>

  <script>
    (async () => {
      try {
        const res = await fetch('/api/events');
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();

        // Show sandbox banner if API signals sandbox mode
        if (data.sandbox) {
          document.getElementById('sandbox-banner').classList.add('visible');
        }

        const container = document.getElementById('events-container');
        container.innerHTML = '';
        (data.events || []).forEach(ev => {
          const card = document.createElement('div');
          card.className = 'event-card';
          card.dataset.eventId = ev.id;
          card.innerHTML = \`<strong>\${ev.name}</strong><br/><span>\${ev.date}</span>\`;
          container.appendChild(card);
        });
        if ((data.events || []).length === 0) {
          container.textContent = 'No events available.';
        }
      } catch (e) {
        document.getElementById('events-container').textContent = '';
        document.getElementById('error-msg').classList.add('visible');
      }
    })();
  </script>
</body>
</html>`;

const BOOKING_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <title>Booking Detail</title>
  <style>
    body { font-family: sans-serif; padding:20px; }
    #booking-detail { border:1px solid #aaa; padding:16px; border-radius:4px; display:none; }
    #access-denied { color:red; display:none; }
  </style>
</head>
<body>
  <h1>Booking Detail</h1>
  <div id="booking-detail"></div>
  <p id="access-denied">403 – Access Denied. You do not have permission to view this booking.</p>

  <script>
    const bookingId = new URLSearchParams(location.search).get('id') || '1';
    const token = document.cookie.split('; ')
      .find(r => r.startsWith('auth='))?.split('=')[1];

    fetch('/api/booking/' + bookingId, {
      headers: token ? { 'Authorization': 'Bearer ' + token } : {}
    }).then(async res => {
      if (res.status === 403) {
        document.getElementById('access-denied').style.display = 'block';
        return;
      }
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      const el = document.getElementById('booking-detail');
      el.style.display = 'block';
      el.innerHTML =
        '<p>Booking #' + data.id + '</p>' +
        '<p>Guest: ' + data.guestName + '</p>' +
        '<p>Room: ' + data.room + '</p>' +
        '<p>Check-in: ' + data.checkIn + '</p>';
    }).catch(() => {
      document.getElementById('access-denied').style.display = 'block';
    });
  </script>
</body>
</html>`;

const server = http.createServer((req, res) => {
  const url = req.url || '/';

  if (url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok' }));
    return;
  }

  if (url === '/' || url === '/index.html') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(MAIN_HTML);
    return;
  }

  if (url.startsWith('/booking')) {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(BOOKING_HTML);
    return;
  }

  // Default API fallback (tests will intercept these via page.route())
  if (url === '/api/events') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ sandbox: false, events: [] }));
    return;
  }

  if (url.startsWith('/api/booking/')) {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ id: 1, guestName: 'Default Guest', room: 'Single', checkIn: '2025-12-20' }));
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not found');
});

server.listen(PORT, () => {
  console.log(`Assignment 10 fixture server running at http://localhost:${PORT}`);
});

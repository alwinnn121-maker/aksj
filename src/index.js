import http from 'http';

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`);
  
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ 
    message: 'Hello from aksj!',
    timestamp: new Date().toISOString(),
    service: process.env.OTEL_SERVICE_NAME || 'aksj'
  }));
});

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`OpenTelemetry endpoint: ${process.env.OTEL_EXPORTER_OTLP_ENDPOINT || 'https://ingest.kubiks.app'}`);
});

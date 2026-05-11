# AKSJ - OpenTelemetry Instrumented Application

This application is configured with OpenTelemetry to send telemetry data to Kubiks.

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and update with your Kubiks API key:

```bash
cp .env.example .env
```

Edit `.env` and replace `YOUR_API_KEY_HERE` with your actual Kubiks API key:

```env
OTEL_EXPORTER_OTLP_ENDPOINT=https://ingest.kubiks.app
OTEL_EXPORTER_OTLP_PROTOCOL=http/protobuf
OTEL_EXPORTER_OTLP_HEADERS=x-kubiks-key=YOUR_API_KEY_HERE
OTEL_SERVICE_NAME=aksj
```

### 3. Start the Application

```bash
npm start
```

The application will start on `http://localhost:3000` and automatically send telemetry data to Kubiks.

## How It Works

- **instrumentation.js** - Initializes the OpenTelemetry SDK with automatic instrumentation for Node.js
- **src/index.js** - Simple HTTP server with OpenTelemetry tracing enabled
- All HTTP requests are automatically traced and sent to Kubiks

## Verifying Data Flow

Once running, make requests to your application:

```bash
curl http://localhost:3000
```

Then check your Kubiks dashboard to see the telemetry data appear in real-time.

## Framework-Specific Configuration

If you're using a specific framework (Next.js, NestJS, Fastify, etc.), additional configuration may be needed. Check the framework's OpenTelemetry documentation for best practices.

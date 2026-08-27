import { MedusaRequest, MedusaResponse } from "@medusajs/framework";

const spec = {
  openapi: "3.1.0",
  info: {
    title: "Medusa Basic API Docs",
    version: "1.0.0",
    description: "Minimal Scalar UI for testing the local Medusa backend endpoints.",
  },
  servers: [
    {
      url: "http://localhost:5000",
      description: "Local Medusa backend",
    },
  ],
  paths: {
    "/admin/custom": {
      get: {
        summary: "Admin custom health endpoint",
        responses: {
          "200": {
            description: "OK",
          },
        },
      },
    },
    "/store/custom": {
      get: {
        summary: "Store custom health endpoint",
        responses: {
          "200": {
            description: "OK",
          },
        },
      },
    },
    "/docs": {
      get: {
        summary: "Scalar documentation UI",
        responses: {
          "200": {
            description: "HTML docs page",
          },
        },
      },
    },
  },
};

export async function GET(
  req: MedusaRequest,
  res: MedusaResponse
): Promise<void> {
  const html = `<!doctype html>
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Medusa API Docs</title>
      <style>
        html, body, #app {
          margin: 0;
          height: 100%;
          background: #0f172a;
          color: #e2e8f0;
          font-family: Inter, system-ui, sans-serif;
        }
      </style>
      <script src="https://cdn.jsdelivr.net/npm/@scalar/api-reference"></script>
    </head>
    <body>
      <div id="app"></div>
      <script>
        Scalar.createApiReference('#app', {
          layout: 'modern',
          hideDownloadButton: false,
          hideModels: false,
          defaultHttpClient: 'fetch',
          spec: ${JSON.stringify(spec)},
        });
      </script>
    </body>
  </html>`;

  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.send(html);
}

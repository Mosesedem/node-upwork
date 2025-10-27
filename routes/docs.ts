// Documentation endpoint
export default function (
  app: any,
  config: any,
  bucket: any,
  partials: any,
  _: any
) {
  app.get("/docs", async (req: any, res: any) => {
    const documentation = {
      title: "Node.js Website Boilerplate - API Documentation",
      version: "1.0.0",
      description:
        "TypeScript-powered Node.js website with Express and Cosmic CMS integration",
      endpoints: [
        {
          method: "GET",
          path: "/",
          description: "Homepage with carousel items from Cosmic CMS",
        },
        {
          method: "GET",
          path: "/blog",
          description: "List all blog posts from Cosmic CMS",
        },
        {
          method: "GET",
          path: "/blog/:slug",
          description: "View a single blog post by slug",
        },
        {
          method: "GET",
          path: "/contact",
          description: "Display contact form",
        },
        {
          method: "POST",
          path: "/contact",
          description:
            "Submit contact form (sends email via SendGrid and stores in Cosmic)",
          body: {
            full_name: "string",
            email: "string",
            phone: "string (optional)",
            message: "string",
          },
        },
        {
          method: "GET",
          path: "/faqs",
          description: "Frequently asked questions page",
        },
        {
          method: "GET",
          path: "/search",
          description: "Search pages and blog posts",
          queryParams: {
            q: "search query string",
          },
        },
        {
          method: "GET",
          path: "/:slug",
          description:
            "Dynamic page route - renders any page by slug from Cosmic CMS",
        },
        {
          method: "GET",
          path: "/docs",
          description: "This documentation endpoint",
        },
      ],
      environment: {
        NODE_ENV: process.env.NODE_ENV || "development",
        COSMIC_BUCKET: config.COSMIC_BUCKET
          ? "configured"
          : "not set (using stub)",
        COSMIC_READ_KEY: config.COSMIC_READ_KEY ? "configured" : "not set",
        COSMIC_WRITE_KEY: config.COSMIC_WRITE_KEY ? "configured" : "not set",
        SENDGRID_FUNCTION_ENDPOINT: config.SENDGRID_FUNCTION_ENDPOINT
          ? "configured"
          : "not set",
      },
      techStack: {
        runtime: "Node.js with TypeScript",
        transpiler: "ts-node",
        framework: "Express",
        templateEngine: "Hogan (Mustache)",
        cms: "Cosmic CMS",
        email: "SendGrid (via function endpoint)",
      },
      migration: {
        note: "This codebase was migrated from JavaScript to TypeScript while preserving 100% of original logic and design",
        changes: [
          "All source files converted to TypeScript (.ts)",
          "Added TypeScript compiler and ts-node for runtime execution",
          "Preserved all route handlers, helpers, and business logic",
          "Added type annotations (any types for flexibility during migration)",
          "Stub bucket implementation for local development without Cosmic credentials",
        ],
      },
    };

    // If JSON is requested, return JSON
    if (req.headers.accept && req.headers.accept.includes("application/json")) {
      return res.json(documentation);
    }

    // Otherwise return HTML formatted documentation
    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${documentation.title}</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
            line-height: 1.6;
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
            background: #f5f5f5;
        }
        .container {
            background: white;
            padding: 30px;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        h1 {
            color: #333;
            border-bottom: 3px solid #007bff;
            padding-bottom: 10px;
        }
        h2 {
            color: #555;
            margin-top: 30px;
            border-bottom: 2px solid #ddd;
            padding-bottom: 5px;
        }
        .endpoint {
            background: #f8f9fa;
            padding: 15px;
            margin: 10px 0;
            border-left: 4px solid #007bff;
            border-radius: 4px;
        }
        .method {
            display: inline-block;
            padding: 4px 8px;
            border-radius: 3px;
            font-weight: bold;
            font-size: 0.85em;
            margin-right: 10px;
        }
        .method.get { background: #28a745; color: white; }
        .method.post { background: #ffc107; color: #333; }
        .path {
            font-family: 'Courier New', monospace;
            font-weight: bold;
            color: #333;
        }
        .badge {
            display: inline-block;
            padding: 3px 8px;
            background: #6c757d;
            color: white;
            border-radius: 3px;
            font-size: 0.85em;
            margin: 2px;
        }
        .badge.success { background: #28a745; }
        .badge.warning { background: #ffc107; color: #333; }
        pre {
            background: #263238;
            color: #aed581;
            padding: 15px;
            border-radius: 4px;
            overflow-x: auto;
        }
        .tech-stack {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 15px;
            margin: 20px 0;
        }
        .tech-item {
            background: #e3f2fd;
            padding: 15px;
            border-radius: 4px;
            border-left: 4px solid #2196f3;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>📚 ${documentation.title}</h1>
        <p><strong>Version:</strong> ${documentation.version}</p>
        <p>${documentation.description}</p>

        <h2>🚀 API Endpoints</h2>
        ${documentation.endpoints
          .map(
            (endpoint) => `
            <div class="endpoint">
                <div>
                    <span class="method ${endpoint.method.toLowerCase()}">${
              endpoint.method
            }</span>
                    <span class="path">${endpoint.path}</span>
                </div>
                <p>${endpoint.description}</p>
                ${
                  endpoint.queryParams
                    ? `<p><strong>Query Parameters:</strong> <code>${JSON.stringify(
                        endpoint.queryParams
                      )}</code></p>`
                    : ""
                }
                ${
                  endpoint.body
                    ? `<p><strong>Request Body:</strong><pre>${JSON.stringify(
                        endpoint.body,
                        null,
                        2
                      )}</pre></p>`
                    : ""
                }
            </div>
        `
          )
          .join("")}

        <h2>🛠 Tech Stack</h2>
        <div class="tech-stack">
            <div class="tech-item">
                <strong>Runtime:</strong><br>${documentation.techStack.runtime}
            </div>
            <div class="tech-item">
                <strong>Transpiler:</strong><br>${
                  documentation.techStack.transpiler
                }
            </div>
            <div class="tech-item">
                <strong>Framework:</strong><br>${
                  documentation.techStack.framework
                }
            </div>
            <div class="tech-item">
                <strong>Template Engine:</strong><br>${
                  documentation.techStack.templateEngine
                }
            </div>
            <div class="tech-item">
                <strong>CMS:</strong><br>${documentation.techStack.cms}
            </div>
            <div class="tech-item">
                <strong>Email:</strong><br>${documentation.techStack.email}
            </div>
        </div>

        <h2>⚙️ Environment Configuration</h2>
        <div class="endpoint">
            <p><strong>NODE_ENV:</strong> <span class="badge">${
              documentation.environment.NODE_ENV
            }</span></p>
            <p><strong>COSMIC_BUCKET:</strong> <span class="badge ${
              documentation.environment.COSMIC_BUCKET === "configured"
                ? "success"
                : "warning"
            }">${documentation.environment.COSMIC_BUCKET}</span></p>
            <p><strong>COSMIC_READ_KEY:</strong> <span class="badge ${
              documentation.environment.COSMIC_READ_KEY === "configured"
                ? "success"
                : "warning"
            }">${documentation.environment.COSMIC_READ_KEY}</span></p>
            <p><strong>COSMIC_WRITE_KEY:</strong> <span class="badge ${
              documentation.environment.COSMIC_WRITE_KEY === "configured"
                ? "success"
                : "warning"
            }">${documentation.environment.COSMIC_WRITE_KEY}</span></p>
            <p><strong>SENDGRID_FUNCTION_ENDPOINT:</strong> <span class="badge ${
              documentation.environment.SENDGRID_FUNCTION_ENDPOINT ===
              "configured"
                ? "success"
                : "warning"
            }">${
      documentation.environment.SENDGRID_FUNCTION_ENDPOINT
    }</span></p>
        </div>

        <h2>📝 TypeScript Migration Notes</h2>
        <div class="endpoint">
            <p>${documentation.migration.note}</p>
            <ul>
                ${documentation.migration.changes
                  .map((change) => `<li>${change}</li>`)
                  .join("")}
            </ul>
        </div>

        <h2>🔗 API Usage</h2>
        <p>To get JSON format, add the Accept header:</p>
        <pre>curl -H "Accept: application/json" http://localhost:3000/docs</pre>
    </div>
</body>
</html>
    `;

    return res.send(html);
  });
}

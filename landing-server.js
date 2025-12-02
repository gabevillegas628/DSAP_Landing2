const express = require('express');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = 5010;
const CONFIG_FILE = path.join(__dirname, 'landing-config.json');

// Serve static assets if you want (css, images, etc)
app.use(express.static('public'));

app.get('/', async (req, res) => {
  try {
    // Read the configuration file
    const configData = await fs.readFile(CONFIG_FILE, 'utf8');
    const config = JSON.parse(configData);

    // Generate HTML
    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${config.title || 'WSSP DNA Sequence Analysis Platform (DSAP)'}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            background: linear-gradient(135deg, #3b82f6 0%, #1e40af 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            position: relative;
            overflow: hidden;
        }

        /* Digital Square Pattern - Top Left */
        .square-pattern {
            position: absolute;
            top: 24px;
            left: 24px;
            z-index: 1;
            opacity: 0.25;
            width: 50%;
            max-width: 600px;
        }

        .container {
            background: white;
            border-radius: 16px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            max-width: 900px;
            width: 100%;
            padding: 48px;
            position: relative;
            z-index: 10;
        }

        h1 {
            color: #1e3a8a;
            margin-bottom: 12px;
            font-size: 2.5rem;
            font-weight: 700;
        }

        .subtitle {
            color: #64748b;
            margin-bottom: 40px;
            font-size: 1.15rem;
        }

        .instances {
            display: grid;
            gap: 20px;
            margin-bottom: 40px;
        }

        .instance-card {
            border: 2px solid #dbeafe;
            border-radius: 12px;
            padding: 24px;
            transition: all 0.3s;
            text-decoration: none;
            color: inherit;
            display: block;
            background: linear-gradient(to right, #ffffff 0%, #f0f9ff 100%);
        }

        .instance-card:hover {
            border-color: #3b82f6;
            box-shadow: 0 8px 20px rgba(59, 130, 246, 0.2);
            transform: translateY(-4px);
            background: linear-gradient(to right, #f8fafc 0%, #e0f2fe 100%);
        }

        .instance-name {
            font-size: 1.5rem;
            font-weight: 700;
            color: #1e3a8a;
            margin-bottom: 8px;
        }

        .instance-description {
            color: #64748b;
            line-height: 1.6;
            font-size: 1rem;
        }

        .footer {
            margin-top: 40px;
            padding-top: 24px;
            border-top: 2px solid #e0f2fe;
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 20px;
        }

        .footer-text {
            color: #94a3b8;
            font-size: 0.875rem;
        }

        .logos {
            display: flex;
            align-items: center;
            gap: 24px;
        }

        .logo {
            height: 48px;
            width: auto;
            opacity: 0.7;
            transition: opacity 0.2s;
        }

        .logo:hover {
            opacity: 1;
        }

        @media (max-width: 768px) {
            .container {
                padding: 32px 24px;
            }

            h1 {
                font-size: 1.875rem;
            }

            .footer {
                flex-direction: column;
                text-align: center;
            }

            .square-pattern {
                display: none;
            }
        }
    </style>
</head>
<body>
    <!-- Digital Square Pattern - Top Left -->
    <svg class="square-pattern" viewBox="0 0 600 180" preserveAspectRatio="xMinYMin meet">
        <defs>
            <linearGradient id="squareFade" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style="stop-color: white; stop-opacity: 1" />
                <stop offset="70%" style="stop-color: white; stop-opacity: 1" />
                <stop offset="90%" style="stop-color: white; stop-opacity: 0.3" />
                <stop offset="100%" style="stop-color: white; stop-opacity: 0" />
            </linearGradient>
            <mask id="squareMask">
                <rect width="100%" height="100%" fill="url(#squareFade)" />
            </mask>
        </defs>
        <g mask="url(#squareMask)">
            <!-- Large squares -->
            <rect x="20" y="30" width="25" height="25" fill="#1e40af" opacity="0.8" />
            <rect x="120" y="20" width="30" height="30" fill="#3b82f6" opacity="0.6" />
            <rect x="250" y="40" width="20" height="20" fill="#60a5fa" opacity="0.9" />
            <rect x="350" y="25" width="28" height="28" fill="#1e40af" opacity="0.5" />
            <rect x="480" y="35" width="22" height="22" fill="#3b82f6" opacity="0.7" />

            <!-- Medium squares -->
            <rect x="80" y="60" width="15" height="15" fill="#60a5fa" opacity="0.7" />
            <rect x="180" y="70" width="18" height="18" fill="#1e40af" opacity="0.6" />
            <rect x="280" y="80" width="16" height="16" fill="#3b82f6" opacity="0.8" />
            <rect x="380" y="65" width="12" height="12" fill="#60a5fa" opacity="0.5" />
            <rect x="450" y="75" width="14" height="14" fill="#1e40af" opacity="0.7" />

            <!-- Small squares -->
            <rect x="50" y="100" width="8" height="8" fill="#3b82f6" opacity="0.6" />
            <rect x="90" y="110" width="10" height="10" fill="#1e40af" opacity="0.8" />
            <rect x="140" y="95" width="6" height="6" fill="#60a5fa" opacity="0.7" />
            <rect x="200" y="105" width="9" height="9" fill="#3b82f6" opacity="0.5" />
            <rect x="260" y="115" width="7" height="7" fill="#1e40af" opacity="0.9" />
            <rect x="320" y="100" width="11" height="11" fill="#60a5fa" opacity="0.6" />
            <rect x="400" y="110" width="8" height="8" fill="#3b82f6" opacity="0.7" />

            <!-- Outline squares for variety -->
            <rect x="60" y="50" width="12" height="12" fill="none" stroke="#1e40af" stroke-width="2" opacity="0.6" />
            <rect x="220" y="25" width="15" height="15" fill="none" stroke="#3b82f6" stroke-width="2" opacity="0.7" />
            <rect x="420" y="50" width="10" height="10" fill="none" stroke="#60a5fa" stroke-width="1.5" opacity="0.5" />

            <!-- Bottom row -->
            <rect x="30" y="140" width="12" height="12" fill="#60a5fa" opacity="0.6" />
            <rect x="100" y="135" width="20" height="20" fill="#1e40af" opacity="0.7" />
            <rect x="170" y="145" width="14" height="14" fill="#3b82f6" opacity="0.5" />
            <rect x="240" y="130" width="16" height="16" fill="#60a5fa" opacity="0.8" />
            <rect x="310" y="140" width="10" height="10" fill="#1e40af" opacity="0.6" />
        </g>
    </svg>

    <div class="container">
        <h1>${config.title || 'DNA Sequence Analysis Platform'}</h1>
        <p class="subtitle">${config.subtitle || 'Select an instance to access'}</p>

        <div class="instances">
            ${config.instances.map(instance => `
                <a href="${instance.path}" class="instance-card">
                    <div class="instance-name">${instance.name}</div>
                    <div class="instance-description">${instance.description}</div>
                </a>
            `).join('')}
        </div>

        <div class="footer">
            <div class="footer-text">
                ${config.footer || 'Rutgers University - Division of Life Sciences'}
            </div>
            <div class="logos">
                <a href="https://rutgers.edu" target="_blank" rel="noopener">
                    <img src="/images/RNB_H_RED_BLACK_RGB.png" alt="Rutgers University" class="logo">
                </a>
                <a href="https://waksman.rutgers.edu" target="_blank" rel="noopener">
                    <img src="/images/wssp-banner-bldg.png" alt="Waksman Institute" class="logo">
                </a>
            </div>
        </div>
    </div>
</body>
</html>
    `;

    res.send(html);
  } catch (error) {
    console.error('Error reading config:', error);
    res.status(500).send('Error loading landing page configuration');
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Landing page server running on port ${PORT}`);
});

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
    <title>${config.title || 'DNA Sequence Analysis Platform'}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        
        .container {
            background: white;
            border-radius: 12px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            max-width: 800px;
            width: 100%;
            padding: 40px;
        }
        
        h1 {
            color: #2d3748;
            margin-bottom: 12px;
            font-size: 2rem;
        }
        
        .subtitle {
            color: #718096;
            margin-bottom: 32px;
            font-size: 1.1rem;
        }
        
        .instances {
            display: grid;
            gap: 16px;
        }
        
        .instance-card {
            border: 2px solid #e2e8f0;
            border-radius: 8px;
            padding: 20px;
            transition: all 0.2s;
            text-decoration: none;
            color: inherit;
            display: block;
        }
        
        .instance-card:hover {
            border-color: #667eea;
            box-shadow: 0 4px 12px rgba(102, 126, 234, 0.15);
            transform: translateY(-2px);
        }
        
        .instance-name {
            font-size: 1.3rem;
            font-weight: 600;
            color: #2d3748;
            margin-bottom: 8px;
        }
        
        .instance-description {
            color: #718096;
            line-height: 1.5;
        }
        
        .footer {
            margin-top: 32px;
            padding-top: 20px;
            border-top: 1px solid #e2e8f0;
            text-align: center;
            color: #a0aec0;
            font-size: 0.9rem;
        }
        
        @media (max-width: 640px) {
            .container {
                padding: 24px;
            }
            
            h1 {
                font-size: 1.5rem;
            }
        }
    </style>
</head>
<body>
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
            ${config.footer || 'Rutgers University - Division of Life Sciences'}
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

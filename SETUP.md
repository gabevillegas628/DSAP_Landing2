# DSAP Landing Page Setup

## Installation

1. Create a new directory for the landing page:
   ```bash
   mkdir ~/dsap-landing
   cd ~/dsap-landing
   ```

2. Copy the files:
   - landing-server.js
   - landing-config.json
   - package.json

3. Install dependencies:
   ```bash
   npm install
   ```

4. Test it locally:
   ```bash
   node landing-server.js
   ```
   Visit http://localhost:5010 to see the landing page

5. Add to PM2:
   ```bash
   pm2 start landing-server.js --name "dsap-landing"
   pm2 save
   ```

## Configuration

Edit `landing-config.json` to update:
- Instance names and descriptions
- Title and subtitle text
- Footer text
- Add/remove instances

The server will read this file on every request, so changes take effect immediately (no restart needed).

## Apache Configuration

Update your `/etc/httpd/conf.d/dsap.conf` to proxy the root path to this landing server:

```apache
<VirtualHost *:80>
    ServerName your-domain.rutgers.edu
    
    # Root path - landing page
    ProxyPass / http://localhost:5010/
    ProxyPassReverse / http://localhost:5010/
    
    # Dev instance
    ProxyPass /dev http://localhost:5000
    ProxyPassReverse /dev http://localhost:5000
    
    # WSSP instance
    ProxyPass /wssp http://localhost:5001
    ProxyPassReverse /wssp http://localhost:5001
    
    # ... other instances ...
    
    ProxyPreserveHost On
</VirtualHost>
```

**IMPORTANT**: The root path (/) must come FIRST in Apache config, before the specific paths. Otherwise Apache will never match it.

Then restart Apache:
```bash
sudo systemctl restart httpd
```

## Updating Instances

To add/remove instances or update descriptions, just edit `landing-config.json`. The changes will appear immediately on the landing page (no restart needed).

Example: If you want to add a new instance on port 5006:
1. Add it to landing-config.json
2. Add the ProxyPass rules to dsap.conf
3. Restart Apache

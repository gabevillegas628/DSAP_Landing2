# DSAP Landing Page Setup

## Installation

1. Create a new directory for the landing page:
   ```bash
   mkdir ~/dsap-landing
   cd ~/dsap-landing
   ```

2. Copy all files from the zip to this directory

3. Make the manager script executable:
   ```bash
   chmod +x landing-manager.sh
   ```

4. Install dependencies:
   ```bash
   npm install
   ```

5. Connect to your GitHub repo (if you want to use the update feature):
   ```bash
   git init
   git remote add origin https://github.com/gabevillegas628/DSAP_Landing2.git
   git add .
   git commit -m "Initial setup on server"
   git branch -M main
   git push -u origin main
   ```

6. Start the landing page:
   ```bash
   ./landing-manager.sh start
   ```

## Manager Script Usage

The `landing-manager.sh` script handles all operations:

```bash
./landing-manager.sh start       # Start the landing page server
./landing-manager.sh stop        # Stop the landing page server
./landing-manager.sh restart     # Restart the landing page server
./landing-manager.sh update      # Pull changes from GitHub and restart
./landing-manager.sh status      # Show status and recent logs
./landing-manager.sh logs        # Show live logs (Ctrl+C to exit)
```

**The `update` command is especially useful** - it will:
1. Pull the latest changes from GitHub
2. Install any new dependencies
3. Restart the app automatically

So if you update the landing-config.json on GitHub, just run:
```bash
./landing-manager.sh update
```

## Configuration

Edit `landing-config.json` to update:
- Instance names and descriptions
- Title and subtitle text
- Footer text
- Add/remove instances

**Note:** Since the config is read on every request, you can edit it directly on the server and changes appear immediately. Or use `./landing-manager.sh update` to pull changes from GitHub.

## Apache Configuration

Update your `/etc/httpd/conf.d/dsap.conf` with the provided dsap.conf file. Make sure to:
1. Replace `your-domain.rutgers.edu` with your actual domain
2. Put the root path (/) FIRST before other paths
3. Restart Apache: `sudo systemctl restart httpd`

## Checking Status

To see if the landing page is running:
```bash
./landing-manager.sh status
```

Or directly with PM2:
```bash
pm2 status
pm2 logs dsap-landing
```

## Workflow Example

**Making changes:**
1. Edit landing-config.json locally
2. Commit and push to GitHub:
   ```bash
   git add landing-config.json
   git commit -m "Updated instance descriptions"
   git push
   ```
3. On the server, pull changes:
   ```bash
   ./landing-manager.sh update
   ```

**Or edit directly on server:**
```bash
cd ~/dsap-landing
nano landing-config.json
# No restart needed - changes appear immediately!
```

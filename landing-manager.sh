#!/bin/bash

# DSAP Landing Page Manager Script
# Usage: ./landing-manager.sh [start|stop|restart|update|status]

APP_NAME="dsap-landing"
APP_DIR="$HOME/dsap-landing"
SERVER_FILE="landing-server.js"

cd "$APP_DIR" || { echo "Error: Cannot find $APP_DIR"; exit 1; }

case "$1" in
    start)
        echo "Starting $APP_NAME..."
        pm2 start $SERVER_FILE --name $APP_NAME
        pm2 save
        echo "✓ $APP_NAME started"
        ;;
    
    stop)
        echo "Stopping $APP_NAME..."
        pm2 stop $APP_NAME
        echo "✓ $APP_NAME stopped"
        ;;
    
    restart)
        echo "Restarting $APP_NAME..."
        pm2 restart $APP_NAME
        echo "✓ $APP_NAME restarted"
        ;;
    
    update)
        echo "Updating $APP_NAME from GitHub..."
        
        # Check if there are uncommitted changes
        if [[ -n $(git status -s) ]]; then
            echo "⚠ Warning: You have uncommitted local changes"
            read -p "Stash changes and continue? (y/n) " -n 1 -r
            echo
            if [[ $REPLY =~ ^[Yy]$ ]]; then
                git stash
            else
                echo "Update cancelled"
                exit 1
            fi
        fi
        
        # Pull latest changes
        echo "Pulling latest changes..."
        git pull origin main
        
        # Install/update dependencies
        echo "Installing dependencies..."
        npm install
        
        # Restart the app
        echo "Restarting app..."
        pm2 restart $APP_NAME
        
        echo "✓ $APP_NAME updated and restarted"
        ;;
    
    status)
        pm2 status $APP_NAME
        echo ""
        echo "Logs:"
        pm2 logs $APP_NAME --lines 10 --nostream
        ;;
    
    logs)
        pm2 logs $APP_NAME
        ;;
    
    *)
        echo "DSAP Landing Page Manager"
        echo ""
        echo "Usage: $0 {start|stop|restart|update|status|logs}"
        echo ""
        echo "Commands:"
        echo "  start   - Start the landing page server"
        echo "  stop    - Stop the landing page server"
        echo "  restart - Restart the landing page server"
        echo "  update  - Pull latest changes from GitHub and restart"
        echo "  status  - Show current status and recent logs"
        echo "  logs    - Show live logs"
        exit 1
        ;;
esac

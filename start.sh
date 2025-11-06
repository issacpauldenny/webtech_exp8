echo "Building and starting the application..."

# Install dependencies for backend
cd backend
npm install

# Install dependencies for frontend
cd ../frontend
npm install

# Build frontend
npm run build

# Start backend
cd ../backend
node server.js
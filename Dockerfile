# ----- Stage 1: The "Build" Workshop -----
# Use an official Node.js image. 'alpine' is a lightweight version.
FROM node:20-alpine AS builder

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json to leverage Docker cache
COPY package*.json ./

# Install all project dependencies
RUN npm install

# Copy the rest of your source code
COPY . .

# Build the app for production. This creates a static 'dist' folder.
RUN npm run build


# ----- Stage 2: The "Serve" Showroom -----
# Use a lightweight Nginx image to serve the static files
FROM nginx:stable-alpine

# Copy the built files from the 'builder' stage's /app/dist folder
# into the Nginx server's public HTML directory.
COPY --from=builder /app/dist /usr/share/nginx/html

# Tell Docker that the container will listen on port 80
EXPOSE 80

# The default command to start the Nginx server when the container starts
CMD ["nginx", "-g", "daemon off;"]

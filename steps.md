# Dev → Docker → Compose (Compact Guide)

## 1. Setup
git clone https://github.com/Prthmsh7/test-project.git
cd test-project
npm install

## 2. Run Node App
node server.js
NAME=Prathmesh node app.js
PORT=5000 node app.js

## Fix errors
ls                          # check files
lsof -i :3000               # check port
kill -9 <PID>               # kill process

## 3. Docker (Single Container)

open -a Docker              # start Docker if not running

docker build -t my-app .    # build image

docker run -p 3000:3000 my-app   # run container

docker ps                   # list running containers

docker stop $(docker ps -q) # stop all containers

## 4. Cleanup

docker stop $(docker ps -q)
docker rm $(docker ps -aq)
docker rmi -f $(docker images -q)

docker system prune -a      # full cleanup

# if image in use
docker stop <id>
docker rm <id>
docker rmi -f <image>

## 5. Docker Compose

docker compose up           # start services

docker compose down         # stop services

## 6. Common Errors

# Docker daemon not running
open -a Docker

# YAML error: use # not //

# Empty compose file
ensure docker-compose.yml has services

# Port already in use
lsof -i :PORT
kill -9 <PID>

## 7. Flow

Node app → Dockerfile → Image → Container → Port mapping → Compose
# test-project

🧪 Your Task (Do This Before Next Phase)

Task 1:

Create a simple server:
	•	Runs on port 3000
	•	Returns:
	•	/ → “Hello”
	•	/about → “About page”

Task 2:

Use an environment variable:
	•	Print:
    Hello <NAME>
    Run:
    NAME=Prathmesh node app.js

    
Task 3:

Change port using env:
const port = process.env.PORT || 3000;

Run:
PORT=5000 node app.js
///////
/////

to build 
docker build -t my-app .

to run 
docker run -p 3000:3000 my-app

to check all the currently runnning containers
docker run -p 3000:3000 my-app


Now we have a `docker-compose.yml` so you can run the app and Postgres together.

```bash
docker compose up --build
```


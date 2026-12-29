# Campus Lost & Found

**[Open the live Campus Lost & Found portal](https://fsd3-mt2-chaurasia.onrender.com/)**

Free demo. Use fictional details only. Reports may reset after inactivity or a restart.

Reference copy for Amit Kumar Chaurasia (2500320100173), based on [the original project](https://github.com/jonsnow0623/fsd3-mt2).
React + Vite, Express 5 and Mongoose. Dashboard counts come from CampusLostFoundDB.items. Reports start Open and can be claimed, returned, reopened, edited or deleted. Browse combines name, type and category filters.


## Run locally
Use Node 24 and npm. Start MongoDB on localhost port 27017 or put your connection string in backend/.env as MONGODB_URI. For Atlas, allow the server's IP and use a database account with read/write access to CampusLostFoundDB. Keep credentials out of Git.


From the project root run these commands, or double-click start.cmd on Windows.


    npm --prefix backend install
    npm --prefix frontend install
    npm --prefix frontend run build
    npm --prefix backend start


Open http://localhost:5000. For hot reload also run npm --prefix frontend run dev in another terminal. Vite proxies /api to port 5000. The production server serves the built frontend directly.


## Check the project
Run node check.mjs to verify required paths. Run node --test controllers.test.mjs for isolated tests using a substitute model. For a real database test, use an isolated empty database and fictitious data. Create one Lost and one Found report, refresh and confirm two open reports. Check the name search and both filters. Open a report, edit its location, mark it Claimed and then Returned. Verify one open and one returned on the dashboard. Delete the other report and verify the count after restart.


## API
- POST /api/items takes itemName, description, reportType, category, location, reportDate (YYYY-MM-DD), studentName, rollNumber and contactEmail. Returns 201.
- GET /api/items lists newest first. GET /api/items/:id reads a report.
- PUT /api/items/:id accepts partial fields including status. DELETE /api/items/:id removes a report.
- GET /api/dashboard returns total, lost, found, open and returned.
- Invalid data returns 400 and missing reports return 404.


## Hosting
Use a Node web service on Render with the repository root as working directory. Build command npm --prefix backend install && npm --prefix frontend install && npm --prefix frontend run build
Start command npm --prefix backend start
Set MONGODB_URI privately on the service. Use Node 24. Verify /api/dashboard and refresh the site after creating a test report.


This classroom demo has no login or access restrictions. Use fictional contact data. Add authentication, authorization and privacy controls before real campus use. Review the footer in frontend/src/App.jsx before sharing. Follow your course's independent-work rules.


## Free Docker demo
Choose Docker on Render. Without MONGODB_URI the container runs a loopback-only temporary MongoDB. All reports can disappear after sleep, restart or redeployment. Set MONGODB_URI for persistent storage. Use fictional data only.




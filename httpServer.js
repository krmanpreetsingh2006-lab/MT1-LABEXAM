// Part A: Vehicle Management System using Node.js built-in http and fs modules
const http = require('http');
const fs = require('fs');

const PORT = 3000;

// In-memory array to store vehicle records
const vehicles = [
  {
    id: 1,
    vehicleName: 'Honda City',
    vehicleNumber: 'PB10AB1234',
    type: 'Sedan',
    price: 1200000
  },
  {
    id: 2,
    vehicleName: 'Royal Enfield Classic 350',
    vehicleNumber: 'PB10CD5678',
    type: 'Motorcycle',
    price: 210000
  }
];

// Required fields for adding a new vehicle
const REQUIRED_FIELDS = ['id', 'vehicleName', 'vehicleNumber', 'type', 'price'];

// Helper function to send a JSON response
const sendJson = (res, statusCode, data) => {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data, null, 2));
};

// Create the HTTP server
const server = http.createServer((req, res) => {
  const { method, url } = req;
  const pathname = url.split('?')[0];

  // 1. GET / : Return an HTML welcome page
  if (method === 'GET' && pathname === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>Vehicle Management System</title>
      </head>
      <body>
        <h1>Welcome to the Vehicle Management System</h1>
        <p>Part A: Built using Node.js core <code>http</code> and <code>fs</code> modules.</p>
        <ul>
          <li><a href="/vehicles">GET /vehicles</a> - View all vehicles (JSON)</li>
          <li><a href="/about">GET /about</a> - Application information</li>
          <li><a href="/info">GET /info</a> - System info page (HTML)</li>
        </ul>
      </body>
      </html>
    `);
    return;
  }

  // 2. GET /vehicles : Return all vehicle records in JSON
  if (method === 'GET' && pathname === '/vehicles') {
    sendJson(res, 200, vehicles);
    return;
  }

  // 3. GET /about : Return application information
  if (method === 'GET' && pathname === '/about') {
    sendJson(res, 200, {
      application: 'Vehicle Management System',
      part: 'Part A - Core Node.js HTTP & FS Server',
      version: '1.0.0',
      description: 'Manages vehicle records using Node.js built-in http and fs modules.'
    });
    return;
  }

  // 4. GET /info : Serve public/info.html using fs.readFile()
  if (method === 'GET' && pathname === '/info') {
    fs.readFile(`${__dirname}/public/info.html`, 'utf8', (err, data) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Internal Server Error: Unable to read info.html' }));
        return;
      }

      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    });
    return;
  }

  // 5. POST /add-vehicle : Accept JSON vehicle details and store in vehicles array
  if (method === 'POST' && pathname === '/add-vehicle') {
    let body = '';

    req.on('data', (chunk) => {
      body += chunk.toString();
    });

    req.on('end', () => {
      // Parse incoming JSON body
      let newVehicle;
      try {
        newVehicle = JSON.parse(body);
      } catch (err) {
        sendJson(res, 400, { error: 'Invalid JSON format' });
        return;
      }

      // Ensure parsed body is a plain object
      if (!newVehicle || typeof newVehicle !== 'object' || Array.isArray(newVehicle)) {
        sendJson(res, 400, { error: 'Request body must be a JSON object' });
        return;
      }

      // Check for missing required fields
      const missingFields = REQUIRED_FIELDS.filter(
        (field) =>
          newVehicle[field] === undefined ||
          newVehicle[field] === null ||
          newVehicle[field] === ''
      );

      if (missingFields.length > 0) {
        sendJson(res, 400, {
          error: 'Missing required vehicle fields',
          missingFields
        });
        return;
      }

      // Store the valid vehicle record in the array
      const vehicleRecord = {
        id: newVehicle.id,
        vehicleName: newVehicle.vehicleName,
        vehicleNumber: newVehicle.vehicleNumber,
        type: newVehicle.type,
        price: newVehicle.price
      };

      vehicles.push(vehicleRecord);

      sendJson(res, 201, {
        message: 'Vehicle added successfully',
        vehicle: vehicleRecord
      });
    });
    return;
  }

  // Handle all other routes with HTTP 404
  sendJson(res, 404, { error: 'Route not found' });
});

// Start listening on port 3000
server.listen(PORT, () => {
  console.log(`HTTP Server running at http://localhost:${PORT}`);
});

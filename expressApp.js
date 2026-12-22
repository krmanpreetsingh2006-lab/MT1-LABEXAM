// Part B: Vehicle Management REST API using Express.js
const express = require('express');

const app = express();
const PORT = 4000;

// Middleware to parse incoming JSON request bodies
app.use(express.json());

// In-memory array initialized with three sample vehicle records
const vehicles = [
  {
    id: 1,
    vehicleName: 'Hyundai Creta',
    vehicleNumber: 'HR26AB1234',
    type: 'SUV',
    price: 1500000
  },
  {
    id: 2,
    vehicleName: 'Maruti Suzuki Swift',
    vehicleNumber: 'DL04CD5678',
    type: 'Hatchback',
    price: 750000
  },
  {
    id: 3,
    vehicleName: 'Honda City',
    vehicleNumber: 'MH12EF9012',
    type: 'Sedan',
    price: 1300000
  }
];

// Helper function to parse and validate a positive integer ID
const parseVehicleId = (rawId) => {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }
  return id;
};

// Helper function to validate vehicle fields and positive price
const validateVehicleData = (data, requireId = true) => {
  const requiredFields = requireId
    ? ['id', 'vehicleName', 'vehicleNumber', 'type', 'price']
    : ['vehicleName', 'vehicleNumber', 'type', 'price'];

  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return { valid: false, message: 'Request body must be a JSON object' };
  }

  const missingFields = requiredFields.filter(
    (field) => data[field] === undefined || data[field] === null || data[field] === ''
  );

  if (missingFields.length > 0) {
    return {
      valid: false,
      message: 'Missing required vehicle fields',
      missingFields
    };
  }

  if (requireId && parseVehicleId(data.id) === null) {
    return {
      valid: false,
      message: 'Invalid vehicle ID. ID must be a positive integer'
    };
  }

  if (typeof data.price !== 'number' || Number.isNaN(data.price) || data.price <= 0) {
    return {
      valid: false,
      message: 'Invalid price. Price must be a positive number'
    };
  }

  return { valid: true };
};

// 1. GET /vehicles - Return all vehicle records
app.get('/vehicles', (req, res) => {
  res.status(200).json(vehicles);
});

// 2. GET /vehicles/:id - Find and return a vehicle by ID
app.get('/vehicles/:id', (req, res) => {
  const id = parseVehicleId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: 'Invalid vehicle ID' });
  }

  const vehicle = vehicles.find((v) => v.id === id);
  if (!vehicle) {
    return res.status(404).json({ error: 'Vehicle not found' });
  }

  return res.status(200).json(vehicle);
});

// 3. POST /vehicles - Add a new vehicle record
app.post('/vehicles', (req, res) => {
  const validation = validateVehicleData(req.body, true);
  if (!validation.valid) {
    return res.status(400).json({
      error: validation.message,
      ...(validation.missingFields ? { missingFields: validation.missingFields } : {})
    });
  }

  const parsedId = parseVehicleId(req.body.id);
  const existingVehicle = vehicles.find((v) => v.id === parsedId);
  if (existingVehicle) {
    return res.status(400).json({ error: `Vehicle with ID ${parsedId} already exists` });
  }

  const newVehicle = {
    id: parsedId,
    vehicleName: req.body.vehicleName,
    vehicleNumber: req.body.vehicleNumber,
    type: req.body.type,
    price: req.body.price
  };

  vehicles.push(newVehicle);

  return res.status(201).json({
    message: 'Vehicle added successfully',
    vehicle: newVehicle
  });
});

// 4. PUT /vehicles/:id - Update an existing vehicle record
app.put('/vehicles/:id', (req, res) => {
  const id = parseVehicleId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: 'Invalid vehicle ID' });
  }

  const vehicleIndex = vehicles.findIndex((v) => v.id === id);
  if (vehicleIndex === -1) {
    return res.status(404).json({ error: 'Vehicle not found' });
  }

  const validation = validateVehicleData(req.body, false);
  if (!validation.valid) {
    return res.status(400).json({
      error: validation.message,
      ...(validation.missingFields ? { missingFields: validation.missingFields } : {})
    });
  }

  vehicles[vehicleIndex] = {
    id,
    vehicleName: req.body.vehicleName,
    vehicleNumber: req.body.vehicleNumber,
    type: req.body.type,
    price: req.body.price
  };

  return res.status(200).json({
    message: 'Vehicle updated successfully',
    vehicle: vehicles[vehicleIndex]
  });
});

// 5. DELETE /vehicles/:id - Delete a vehicle record by ID
app.delete('/vehicles/:id', (req, res) => {
  const id = parseVehicleId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: 'Invalid vehicle ID' });
  }

  const vehicleIndex = vehicles.findIndex((v) => v.id === id);
  if (vehicleIndex === -1) {
    return res.status(404).json({ error: 'Vehicle not found' });
  }

  const [deletedVehicle] = vehicles.splice(vehicleIndex, 1);

  return res.status(200).json({
    message: 'Vehicle deleted successfully',
    vehicle: deletedVehicle
  });
});

// Error-handling middleware for invalid JSON syntax errors
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Invalid JSON format' });
  }
  return next(err);
});

// Fallback handler for undefined routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start Express server on port 4000
app.listen(PORT, () => {
  console.log(`Express server running at http://localhost:${PORT}`);
});

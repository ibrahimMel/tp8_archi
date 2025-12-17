const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 8080;

// Middleware
app.use(cors());
app.use(express.json());

// Database file path
const dbPath = path.join(__dirname, 'db.json');

// Helper function to read database
function readDB() {
  const data = fs.readFileSync(dbPath, 'utf8');
  return JSON.parse(data);
}

// Helper function to write database
function writeDB(data) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf8');
}

// GET /api/rest/customer/all
app.get('/api/rest/customer/all', (req, res) => {
  try {
    const db = readDB();
    res.json(db.customers);
  } catch (error) {
    res.status(500).json({ message: 'Error reading database', error: error.message });
  }
});

// POST /api/rest/customer/create
app.post('/api/rest/customer/create', (req, res) => {
  try {
    const db = readDB();
    const newCustomer = req.body;

    // Generate a new ID
    const maxId = db.customers.length > 0
      ? Math.max(...db.customers.map(c => c.id))
      : 0;
    newCustomer.id = maxId + 1;

    db.customers.push(newCustomer);
    writeDB(db);

    res.status(201).json(newCustomer);
  } catch (error) {
    res.status(500).json({ message: 'Error creating customer', error: error.message });
  }
});

// PUT /api/rest/customer/update/:identityRef
app.put('/api/rest/customer/update/:identityRef', (req, res) => {
  try {
    const db = readDB();
    const identityRef = req.params.identityRef;
    const updatedCustomer = req.body;

    const index = db.customers.findIndex(c => c.identityRef === identityRef);

    if (index !== -1) {
      db.customers[index] = { ...db.customers[index], ...updatedCustomer };
      writeDB(db);
      res.json(db.customers[index]);
    } else {
      res.status(404).json({ message: 'Customer not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error updating customer', error: error.message });
  }
});

// DELETE /api/rest/customer/delete/:identityRef
app.delete('/api/rest/customer/delete/:identityRef', (req, res) => {
  try {
    const db = readDB();
    const identityRef = req.params.identityRef;

    const index = db.customers.findIndex(c => c.identityRef === identityRef);

    if (index !== -1) {
      db.customers.splice(index, 1);
      writeDB(db);
      res.json({ message: 'Customer deleted successfully' });
    } else {
      res.status(404).json({ message: 'Customer not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error deleting customer', error: error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 Mock API Server is running on http://localhost:${PORT}`);
  console.log(`\n📋 Endpoints available:`);
  console.log(`   GET    http://localhost:${PORT}/api/rest/customer/all`);
  console.log(`   POST   http://localhost:${PORT}/api/rest/customer/create`);
  console.log(`   PUT    http://localhost:${PORT}/api/rest/customer/update/:identityRef`);
  console.log(`   DELETE http://localhost:${PORT}/api/rest/customer/delete/:identityRef`);
  console.log(`\n✅ Ready to receive requests!\n`);
});

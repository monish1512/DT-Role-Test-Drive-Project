const express = require('express');
const cors = require('cors');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(express.json());

let data = JSON.parse(fs.readFileSync('data.json', 'utf-8'));

app.get('/items', (req, res) => res.json(data));

app.get('/items/search', (req, res) => {
  const q = (req.query.q || '').toLowerCase();
  const filtered = data.filter(item =>
    Object.values(item).some(val => String(val).toLowerCase().includes(q))
  );
  res.json(filtered);
});

app.get('/items/:id', (req, res) => {
  const id = req.params.id;
  const found = data.find(i => String(i.id) === id);
  if(!found) return res.status(404).json({error:"Not found"});
  res.json(found);
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

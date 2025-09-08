const express = require('express');
const Item = require('../models/Item');
const auth = require('../middleware/authMiddleware');


const router = express.Router();


// Create item
router.post('/', auth, async (req,res)=>{
try {
const item = await Item.create(req.body);
res.json(item);
} catch (err) { res.status(500).json({ message: 'Error creating item' }) }
});


// Read with filters
router.get('/', async (req,res)=>{
const { category, price_lte, q } = req.query;
let filter = {};
if (category) filter.category = category;
if (price_lte) filter.price = { $lte: price_lte };
if (q) filter.name = { $regex: q, $options: 'i' };


const items = await Item.find(filter);
res.json(items);
});


// Update
router.put('/:id', auth, async (req,res)=>{
try {
const item = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true });
res.json(item);
} catch (err) { res.status(500).json({ message: 'Error updating item' }) }
});


// Delete
router.delete('/:id', auth, async (req,res)=>{
try {
await Item.findByIdAndDelete(req.params.id);
res.json({ message: 'Deleted' });
} catch (err) { res.status(500).json({ message: 'Error deleting item' }) }
});


module.exports = router;
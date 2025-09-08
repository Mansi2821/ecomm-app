const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Item = require('./models/Item');


dotenv.config();
connectDB();


async function seed(){
await Item.deleteMany();
await Item.insertMany([
{ name: 'Shoes', description: 'Running shoes', price: 1200, category: 'Sports' },
{ name: 'Watch', description: 'Smart watch', price: 2500, category: 'Electronics' },
{ name: 'Bag', description: 'Leather bag', price: 1500, category: 'Fashion' }
]);
console.log('Seeded items');
process.exit();
}


seed();
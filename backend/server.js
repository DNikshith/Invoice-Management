require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const invoiceRoutes = require('./routes/invoices');
const authRoutes = require('./routes/auth');
const auth = require('./middleware/auth'); 

const app = express();
app.use(cors());
app.use(express.json());
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/invoiceDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log(' MongoDB connected'))
.catch(err => console.error(' MongoDB connection error:', err));
app.get('/', (req, res) => res.send(' Invoice Management Backend is running!'));

app.use('/api/invoices', auth, invoiceRoutes);


app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(` Server running on http://localhost:${PORT}`));

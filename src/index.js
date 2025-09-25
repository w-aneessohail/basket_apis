import express from 'express';
import dotenv from 'dotenv';
import basketRouter from './routes/basketRouter.js';
import createBasketTable from './data/createBasketTable.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

createBasketTable();

// Routes
app.use('/api', basketRouter);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});


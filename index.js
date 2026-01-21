const express = require('express');
const app = express();
const port = 3000;
const foodRouter = require('./food/food.router');

app.use(express.json());// Middleware to parse JSON request bodies


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
  console.log(`http://localhost:${port}`);
});

app.use('/', foodRouter);

// Import and use the food router



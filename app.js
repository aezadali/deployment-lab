const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('<h1>Deployment Successful</h1><p>The application is now running.</p>');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
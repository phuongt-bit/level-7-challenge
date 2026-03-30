const express = require('express');
const app = express();
const port = 3000;

app.use(express.static('public'));

app.get('/', (req, res) => {
  res.send('Hello, World! This is my first server.');
});

app.get('/about', (req, res) => {
  res.send('This is the about page. Its my level-7-challenge app.');
});
 
app.get('/contact', (req, res) => {
  res.send('Contact me at: phuongt@mysite.com');
});

app.get('/api/time', (req, res) => {
  res.json({
    time: new Date().toLocaleTimeString(),
    date: new Date().toLocaleDateString(),
name:"ANH"
  });
});

app.listen(port, () => {
  console.log();
});

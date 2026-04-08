const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const PORT = 5000;

// Static data (S3 image URLs)
const images = [
  { name: "mahesh babu 1", url: "https://image-search-123.s3.amazonaws.com/mahesh+babu1.jpg" },
  { name: "mahesh babu 2", url: "https://image-search-123.s3.amazonaws.com/mahesh+babu2.jpg" },
  { name: "mahesh babu 3", url: "https://image-search-123.s3.amazonaws.com/mahesh+babu3.jpg" },
  { name: "mahesh babu 4", url: "https://image-search-123.s3.amazonaws.com/mahesh+babu4.jpg" },
  { name: "mahesh babu 5", url: "https://image-search-123.s3.amazonaws.com/mahesh+babu5.jpg" },
  { name: "mahesh babu 6", url: "https://image-search-123.s3.amazonaws.com/mahesh+babu6.jpg" },
  { name: "mahesh babu 7", url: "https://image-search-123.s3.amazonaws.com/mahesh+babu7.jpg" },
  { name: "mahesh babu 8", url: "https://image-search-123.s3.amazonaws.com/mahesh+babu8.jpg" },
  { name: "prabhas 1", url: "https://image-search-123.s3.amazonaws.com/prabhas1.jpg" },
  { name: "prabhas 2", url: "https://image-search-123.s3.amazonaws.com/prabhas2.jpg" },
  { name: "prabhas 3", url: "https://image-search-123.s3.amazonaws.com/prabhas3.jpg" },
  { name: "prabhas 4", url: "https://image-search-123.s3.amazonaws.com/prabhas4.jpg" },
  { name: "prabhas 5", url: "https://image-search-123.s3.amazonaws.com/prabhas5.jpg" },
  { name: "prabhas 6", url: "https://image-search-123.s3.amazonaws.com/prabhas6.jpg" },
  { name: "prabhas 7", url: "https://image-search-123.s3.amazonaws.com/prabhas7.jpg" },
  { name: "prabhas 8", url: "https://image-search-123.s3.amazonaws.com/prabhas8.jpg" },
  { name: "samantha 1", url: "https://image-search-123.s3.amazonaws.com/samantha1.jpg" },
  { name: "samantha 2", url: "https://image-search-123.s3.amazonaws.com/samantha2.jpg" },
  { name: "samantha 3", url: "https://image-search-123.s3.amazonaws.com/samantha3.jpg" },
  { name: "samantha 4", url: "https://image-search-123.s3.amazonaws.com/samantha4.jpg" },
    { name: "samantha 5", url: "https://image-search-123.s3.amazonaws.com/samantha5.jpg" },
    { name: "samantha 6", url: "https://image-search-123.s3.amazonaws.com/samantha6.jpg" },
    { name: "kajal 1", url: "https://image-search-123.s3.amazonaws.com/kajal1.jpg" },
    { name: "kajal 2", url: "https://image-search-123.s3.amazonaws.com/kajal2.jpg" },
    { name: "kajal 3", url: "https://image-search-123.s3.amazonaws.com/kajal3.jpg" },
    { name: "kajal 4", url: "https://image-search-123.s3.amazonaws.com/kajal4.jpg" },
    { name: "kajal 5", url: "https://image-search-123.s3.amazonaws.com/kajal5.jpg" },
    { name: "kajal 6", url: "https://image-search-123.s3.amazonaws.com/kajal6.jpg" },
    { name: "nani 1", url: "https://image-search-123.s3.amazonaws.com/nani1.jpg" },
    { name: "nani 2", url: "https://image-search-123.s3.amazonaws.com/nani2.jpg" },
    { name: "nani 3", url: "https://image-search-123.s3.amazonaws.com/nani3.jpg" },
    { name: "nani 4", url: "https://image-search-123.s3.amazonaws.com/nani4.jpg" },
    { name: "nani 5", url: "https://image-search-123.s3.amazonaws.com/nani5.jpg" },
    { name: "nani 6", url: "https://image-search-123.s3.amazonaws.com/nani6.jpg" },
    { name: "ram charan 1", url: "https://image-search-123.s3.amazonaws.com/ram+charan1.jpg" },
    { name: "ram charan 2", url: "https://image-search-123.s3.amazonaws.com/ram+charan2.jpg" },
    { name: "ram charan 3", url: "https://image-search-123.s3.amazonaws.com/ram+charan3.jpg" },
    { name: "ram charan 4", url: "https://image-search-123.s3.amazonaws.com/ram+charan4.jpg" },
    { name: "ram charan 5", url: "https://image-search-123.s3.amazonaws.com/ram+charan5.jpg" },
    { name: "ram charan 6", url: "https://image-search-123.s3.amazonaws.com/ram+charan6.jpg" },
{ name: "ram 1", url: "https://image-search-123.s3.amazonaws.com/ram1.jpg" },
{ name: "ram 2", url: "https://image-search-123.s3.amazonaws.com/ram2.jpg" },
{ name: "ram 3", url: "https://image-search-123.s3.amazonaws.com/ram3.jpg" },
{ name: "ram 4", url: "https://image-search-123.s3.amazonaws.com/ram4.jpg" },
 
];

// API
app.get("/search", (req, res) => {
  const query = req.query.q?.toLowerCase() || "";

  const filtered = images.filter(img =>
    img.name.startsWith(query)
  );

  res.json(filtered);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
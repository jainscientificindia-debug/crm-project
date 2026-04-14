
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'crm_db'
});

app.get('/', (req,res)=> res.send("CRM Backend Running"));

app.listen(5000, ()=> console.log("Server running on port 5000"));

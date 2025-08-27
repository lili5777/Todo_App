const express =require('express');
const mongoose =require('mongoose');

const port =8000;

// init app
const app = express();

// view engine
app.set('view engine', 'ejs');

// server
app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`);
})

const express = require ('express');
const mongoose = require('mongoose');
const path = require('path');
const port = 3099 
 const app = express();

 app.use(express.static(__dirname));
    app.use(express.urlencoded({extended:true}));
    


  const express =  require('express');
const mongoose = require('mongoose');
const path = require('path');
const port = 3019

const app = express();


app.use(express.static(__dirname))
app.use(express.urlencoded({extended:true}));
//mongoose.connect('mongodb://localhost:27017/student')
mongoose.connect('mongodb+srv://AMDB_1011:AMDB_1011@arman.mlwyoj4.mongodb.net/')
const db = mongoose.connection;
db.once('open', ()=>{
    console.log('Database connected 100%');
})

const userSchema = new mongoose.Schema({


  regd_no : Number,
    name: String,
    email: String,
    branch : String, 
    

})
const Users = mongoose.model("data", userSchema);


app.get('/', (req, res)=>{
    res.sendFile(path.join(__dirname, 'login_form.html'));

})

app.post('/post',async (req, res)=>{
  const {regd_no, name , email, branch} = req.body;
  const User = new Users({
    
    regd_no,
    name , 
    email,
    branch
  })
  await User.save();
  console.log(User); 
  res.send(path.join("DATA SAVED SUCCESSFULLY "));

})

app.listen(port, ()=>{
    console.log(`Server is running on port ${port}`);
} )


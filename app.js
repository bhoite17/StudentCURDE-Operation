const express=require("express");
const app=express();
const cors=require("cors");
app.use(cors());
app.use(express.json());


const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/newDB")
.then(() => {
    console.log("MongoDB Connected Successfully");
})
.catch((err) => {
    console.log("Connection Error:", err);
});

//schema

const StudentSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true
  },

  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },


  addrs: {
    type: String,
    required: true,
    unique: true
  },

  
});

const Student = mongoose.model("newStudent", StudentSchema);


//post

app.post("/post", async (req, res) => {
  try {
    const student = new Student({
      id: req.body.id,
      name: req.body.name,
      email: req.body.email,
      addrs: req.body.addrs
    });

    const result = await student.save();

    res.status(201).json(result);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
})


// get all data

app.get("/students", async (req, res) => {
  try {

    const students = await Student.find();

    res.status(200).json(students);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// update

app.put("/students/:id", async (req, res) => {
  try {

    console.log("Updating ID:", req.params.id);
    console.log(req.body);

    const updatedStudent = await Student.findOneAndUpdate(
      { id: req.params.id },
      {
        name: req.body.name,
        email: req.body.email,
        addrs: req.body.addrs
      },
      { new: true }
    );

    console.log(updatedStudent);

    res.json(updatedStudent);

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: error.message
    });
  }
});


// delete

app.delete("/students/:id", async (req, res) => {
  try {

    const deletedStudent = await Student.findOneAndDelete({
      id: req.params.id
    });

    if (!deletedStudent) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.json({
      message: "Student deleted successfully",
      student: deletedStudent
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});





app.listen(5000,()=>{
    console.log("on port 5000")

})
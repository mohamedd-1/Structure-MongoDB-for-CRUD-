const {validationResult } = require ('express-validator');

const Course =require ('../models/course.model'); 

const getAllCourses =async (req,res)=>{
   const courses =await Course.find();
  res.json(courses);
}


const getCourse =async (req,res)=>{

  try{
  const course = await Course.findById(req.params.courseId);
    if (!course) {
      return res.status(404).json({msg : 'Course not found'});
    
}
    res.json(course);
    
  }
  catch(err){
          return res.status(400).json({msg : 'invalid OBJ Id'});

  }

}


const addCourse = async (req ,res ) => {
const errors = validationResult(req); 
if (!errors.isEmpty()) {
  return res.status(400).json({ errors: errors.array() });
}
  const newCourse = new Course (req.body);
  await newCourse.save();
  
res.status(201).json({msg : 'Course created successfully',Course});
}

const updateCourse =async (req,res) => {
 const courseId = req.params.courseId;
try{
 const ubdatedCourse= await Course.findByIdAndUpdate(courseId,{$set: {...req.body}});
res.status(200).json (ubdatedCourse)
} catch (err){
  return res.status(400).json({error: err});
}
}

const deleteCourse =async (req,res) => {
const courseId =req.params.courseId;
try{
const deleteCourse= await Course.deleteOne({_id :req.params.courseId})
  res.status(200).json({msg : "course deleted successfully",deleteCourse })
}
catch(err){
  res.status(400).json({msg : 'didnot deleted , fooooooucs'})
}
}
module.exports ={
  getAllCourses,
  getCourse,
  addCourse,
  updateCourse,
  deleteCourse
}

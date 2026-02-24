const express = require('express');
const app =express ();



app.use(express.json());
const courses = [
  {
    id: 1,
    name: 'Course 1',
    price : 100
  },
  {
    id: 2,
    name: 'Course 2',
    price : 200
  }

]

//CRUD  - Create, Read, Update, Delete

//GET all courses
app.get ('/api/courses' ,(req,res)=>{
    res.json(courses);
});
//GET a specific course by ID
app.get ('/api/courses/:courseId' ,(req,res)=>{
    const courseId = +req.params.courseId;
    const course =courses.find((course) => course.id === courseId);
    if (!course) {
      return res.status(404).json({msg : 'Course not found'});
    
}
    res.json(course);
    
  });
//create a new course
app.post ('/api/courses' ,(req ,res ) => {
courses.push ({id: courses.length +1 ,...req.body}) ;   
 if (!req.body.name)
 {
  return res.status(400).json({msg : 'Name is required'});
 }

 if (!req.body.price)
 {
  return res.status(400).json({msg : 'Price is required'});

 }

res.status(201).json({msg : 'Course created successfully'});
})

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});

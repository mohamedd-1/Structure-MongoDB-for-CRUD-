const express = require('express');
const app =express ();
const mongoose =require ('mongoose');
const url ="mongodb+srv://************************************************";
mongoose.connect(url).then(() => {
    console.log('✅ Mongodb connected successfully!')
  });

app.use(express.json());

const coursesRouter = require ('./routes/courses.route');
app.use('/api/courses',coursesRouter)

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});

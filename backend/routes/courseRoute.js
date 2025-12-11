const express = require('express');
const { sendCourse, enrolledCourse } = require('../controllers/CourseController');

const courseRoute = express.Router();

//get - sending all the courses
courseRoute.get('/',sendCourse );

//post - for enrolling user
courseRoute.post('/:id/enroll', enrolledCourse)

module.exports = courseRoute;
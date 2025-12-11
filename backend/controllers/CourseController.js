const fs = require('fs');
const path = require('path');

const sendCourse = (req, res) => {
  fs.readFile(path.join(__dirname, '../courses.json'), 'utf-8', (err, data) => {
    if (err) {
      return res.status(500).json({ success: false, message: "server side error" })
    } else {
      return res.status(200).json({ success: true, message: "data fetched successfully.", courses: JSON.parse(data) })

    }
  })
}


const enrolledCourse = (req, res) => {
  const courseid = req.params.id;
  const courses = JSON.parse(fs.readFileSync(path.join(__dirname, '../courses.json'), 'utf-8'));
  let findCourse = courses.find((c) => c.id == courseid);
  findCourse.isEnrolled = !findCourse.isEnrolled
  fs.writeFileSync(path.join(__dirname, '../courses.json'), JSON.stringify(courses))

  return res.status(200).json({ success: true, updatedCourse: courses })
}

module.exports = { sendCourse, enrolledCourse }
import { useEffect, useState } from "react";
import CourseItem from "../../components/CourseItem/CourseItem";

function HomePage() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/courses")
      .then((res) => res.json())
      .then((data) => setCourses(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      {courses.map((course) => (
        <CourseItem key={course.id} {...course} />
      ))}
    </div>
  );
}

export default HomePage;
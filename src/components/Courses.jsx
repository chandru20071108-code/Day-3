function Courses() {
  const courses = [
    "Artificial Intelligence",
    "Machine Learning",
    "Web Development",
    "Data Science",
  ];

  return (
    <section id="courses">
      <h2>Our Courses</h2>

      {courses.map((course, index) => (
        <div key={index}>
          <h3>{course}</h3>
          <p>Learn new skills with practical training.</p>
          <button>Explore Course</button>
        </div>
      ))}
    </section>
  );
}

export default Courses;
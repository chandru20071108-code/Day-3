function Hero() {
  return (
    <section id="home">
      <h1>Welcome to EduLearn</h1>
      <p>Discover your potential with our professional courses.</p>
      <button onClick={() => {
        document.getElementById("courses").scrollIntoView({
          behavior: "smooth",
        });
      }}>
        Explore Courses
      </button>
    </section>
  );
}

export default Hero;
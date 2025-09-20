type AboutProps = {
  name: string;
  course: string;
};

const About: React.FC<AboutProps> = ({ name, course }) => {
  return (
    <div className="card">
      <h1>About Page</h1>
      <p>
        Hello, my name is <b>{name}</b>. I am enrolled in <b>{course}</b>.
      </p>
    </div>
  );
};

export default About;
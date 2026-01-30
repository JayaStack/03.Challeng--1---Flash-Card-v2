import "./style.css";

const Skills = [
  {
    skill: "HTML",
    level: "Advance",
    color: "Red",
  },
  {
    skill: "CSS",
    level: "Intermedite",
    color: "Blue",
  },
  {
    skill: "JavaScript",
    level: "Beginer",
    color: "rgba(232, 220, 0, 1)",
  },
  {
    skill: "React",
    level: "Advance",
    color: "rgba(0, 112, 232, 1)",
  },
  {
    skill: "Node",
    level: "Beginer",
    color: "rgba(66, 232, 0, 1)",
  },
];

function App() {
  return (
    <div className="card">
      <Avatar />
      <div className="data">
        <Intro />
        {/* Should contain one Skill component
        for each web dev skill that you have,
        customized with props */}
        <SkillList />
      </div>
    </div>
  );
}

function Avatar() {
  return <img className="avatar" src="Jaya.jpg" alt="Jaya" />;
}
function Intro() {
  return (
    <div>
      <h1>Jaya Sarathy</h1>;
      <p>
        Full-stack web developer and teacher at Udemy. When not coding or
        preparing a course, I like to play board games, to cook (and eat), or to
        just enjoy the Portuguese sun at the beach.
      </p>
    </div>
  );
}
function SkillList() {
  return (
    <div className="skill-list">
      {Skills.map((skilllist) => (
        <Skill
          Skillobj={skilllist.skill}
          color={skilllist.color}
          level={skilllist.level}
        />
      ))}
    </div>
  );
}

function Skill({ Skillobj, color, level }) {
  return (
    <div className="skill" style={{ backgroundColor: color }}>
      <span>{Skillobj}</span>
      <span>
        {level === "Beginer" && "👶"}
        {level === "Intermedite" && "👍"}
        {level === "Advance" && "💪"}
      </span>
    </div>
  );
}

export default App;

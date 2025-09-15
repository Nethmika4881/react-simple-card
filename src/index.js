import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  return (
    <div className="card">
      <Avatar />
      <div className="data">
        <Intro
          text="Currently Computer Science and Engineering Student at University of Moratuwa in Sri Lanka.Full-stack web developer.Love to web design & development and 
        curious to learn then Mobile App development also"
        />
        <SkillList />
      </div>
    </div>
  );
}

function Avatar() {
  return (
    <div>
      <img className="avatar" src="me.jpg" alt="my" />
    </div>
  );
}

function Intro(prop) {
  return (
    <div className="intro">
      <p>{prop.text}</p>
    </div>
  );
}

function Skill(prop) {
  return (
    <div className="skill" style={{ backgroundColor: prop.backgroundColor }}>
      <span>{prop.skill}</span>
      <span>{prop.emoji}</span>
    </div>
  );
}
function SkillList() {
  return (
    <div className="skill-list">
      <Skill skill="HTML+css" emoji="😌" backgroundColor="blue" />
      <Skill skill="Javascript" emoji="👌" backgroundColor="red" />
      <Skill skill="React" emoji="🐦‍🔥" backgroundColor="green" />
      <Skill skill="MongoDB" emoji="⚙️" backgroundColor="yellow" />
      <Skill skill="NodeJs" emoji="🫡" backgroundColor="yellow" />
    </div>
  );
}
const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);

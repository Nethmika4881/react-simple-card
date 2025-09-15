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
        {/* Should contain one Skill component
        for each web dev skill that you have,
        customized with props */}
        <div className="skill-list">
          <SkillList skill="HTML+css" emoji="😌" backgroundColor="blue" />
          <SkillList skill="Javascript" emoji="👌" backgroundColor="red" />
          <SkillList skill="React" emoji="🐦‍🔥" backgroundColor="green" />
          <SkillList skill="MongoDB" emoji="⚙️" backgroundColor="yellow" />
          <SkillList skill="NodeJs" emoji="🫡" backgroundColor="yellow" />
        </div>
      </div>
    </div>
  );
}

function Avatar() {
  return (
    <div className="avatar">
      <img src="me.jpg" alt="my" style={{ width: "100%" }} />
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

function SkillList(prop) {
  return (
    <div className="skill" style={{ backgroundColor: prop.backgroundColor }}>
      <span>{prop.skill}</span>
      <span>{prop.emoji}</span>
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

import { useEffect, useState } from "react";


function App() {
  const [skills, setSkills] = useState([]);
  const [logs, setLogs] = useState([])

  const [skillname, setSkillname] = useState("");
  const [content, setContent] = useState("");
  const [skillid, setSkillid] = useState("");

  const fetchskills = async () => {
    const res = await fetch("http://localhost:5000/skills");
    const data = await res.json();
    setSkills(data);
  }

  const fetchlogs = async () => {
    const res = await fetch("http://localhost:5000/logs");
    const data = await res.json();
    setLogs(data)
  }

  useEffect(() => {
    fetchskills();
    fetchlogs();
  }, [])


  const addSkill = async () => {


    if (!skillname.trim()) {
      alert("Enter a skill name LIL BRO!!");
    }

    await fetch("http://localhost:5000/skills", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ skill_name: skillname })
    })
    setSkillname("");
    fetchskills();
  }

  const addLogs = async () => {
    if (!skillid) {
      alert("Enter a valid skill ID!!!");
      return;
    }

    if (!content.trim()) {
      alert("Enter log contents LIL BRO!!!");
    }

    await fetch("http://localhost:5000/logs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        skill_id: Number(skillid),
        content
      })
    })
    setContent("");
    fetchlogs();
  }

  return (
    <div>
      <h2>Add skill</h2>
      <input value={skillname} onChange={e => setSkillname(e.target.value)} />
      <button onClick={addSkill}>Add Skill</button>

      <hr />

      <h2>Add Log</h2>

      {
        skills.length === 0 ? (<p>Add a Skill before Logging lil bro</p>) : (
          <>
            <select onChange={e => setSkillid(e.target.value)}>
              <option value="">Select Skill</option>
              {skills.map(skill => ( <option key={skill.id} value={skill.id}>{skill.skill_name}</option> ))}
            </select>
            <br />
            <input value={content} onChange={e => setContent(e.target.value)} placeholder="Log what you did" />
            <button onClick={addLogs}>Log Content</button>
          </>
        )}
      <hr />

        <h2>Logs</h2>
        {logs.length === 0 && <p>No logs yet</p>}

        {logs.map(log =>(
          <p key={log.id}><b>{log.skill}</b>:{log.content}</p>
        ))}

    </div>
  )






}


export default App;
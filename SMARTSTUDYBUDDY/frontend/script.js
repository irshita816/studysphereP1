document.getElementById("getStartedBtn").addEventListener("click", () => {
  alert("Welcome to StudySphere! Get ready to explore your AI-powered study partner 🚀");
});
// 1️ Get Started button (from index.html)
const getStartedBtn = document.getElementById("getStartedBtn");
if(getStartedBtn){
  getStartedBtn.addEventListener("click", () => {
    alert("Welcome to StudySphere! Get ready to explore your AI-powered study partner 🚀");
  });
}

// 2️ PersonaPrep quiz submission (persona.html)
const personaForm = document.getElementById('personaForm');
if(personaForm){
  personaForm.addEventListener('submit', async (e) => {
    e.preventDefault(); // prevent page reload
    const q1 = document.getElementById('q1').value;
    const q2 = document.getElementById('q2').value;

    // Send data to Java backend which forwards to Python AI
    const res = await fetch("http://localhost:8080/api/ai/persona", {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({answers:{q1,q2}})
    });

    const data = await res.json();
    document.getElementById('personaResult').innerText = JSON.stringify(data,null,2);
  });
}

// 3️ ClassCatcher text summary (classcatcher.html)
const summarizeBtn = document.getElementById('summarizeBtn');
if(summarizeBtn){
  summarizeBtn.addEventListener('click', async () => {
    const text = document.getElementById('topicText').value;

    const res = await fetch("http://localhost:8080/api/ai/summarize", {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({text})
    });

    const data = await res.json();
    document.getElementById('summaryResult').innerText = JSON.stringify(data,null,2);
  });
}

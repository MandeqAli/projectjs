document.addEventListener("DOMContentLoaded", () => {
  
  let queue = JSON.parse(localStorage.getItem("queue")) || [];
  let counter = JSON.parse(localStorage.getItem("counter")) || 1;
  let priority = "normal";

  const dashboard = document.getElementById("dashboardPage");
  const addPage = document.getElementById("addPatientPage");
  const nameInput = document.getElementById("patientName");
  const queueList = document.getElementById("queueList");

  function saveData() {
    localStorage.setItem("queue", JSON.stringify(queue));
    localStorage.setItem("counter", JSON.stringify(counter));
  }

  document.getElementById("showAddPatient").onclick = () => {
    dashboard.style.display = "none";
    addPage.style.display = "block";
  };

  document.getElementById("cancelBtnBottom").onclick = () => {
    nameInput.value = "";
    priority = "normal";
    addPage.style.display = "none";
    dashboard.style.display = "block";
    document.querySelectorAll(".priority button").forEach(b => b.classList.remove("active"));
    document.querySelector(".priority .normal").classList.add("active");
  };

  document.querySelectorAll(".priority button").forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll(".priority button").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      priority = btn.textContent.toLowerCase();
    };
  });

  document.getElementById("savePatient").onclick = () => {
    const name = nameInput.value.trim();
    if (!name) return alert("Enter patient name");

    if (queue.some(p => p.name.toLowerCase() === name.toLowerCase())) {
      alert("This patient already exists in the queue");
      return;
    }

    queue.push({ id: counter++, name, priority });
    saveData();

    nameInput.value = "";
    addPage.style.display = "none";
    dashboard.style.display = "block";
    updateUI();
    updateTopCards();
  };

  document.getElementById("nextBtn").onclick = () => {
    if (!queue.length) return;

    queue.sort((a,b) =>
      ["emergency","elderly","normal"].indexOf(a.priority) -
      ["emergency","elderly","normal"].indexOf(b.priority)
    );

    const p = queue.shift();
    saveData();

    document.getElementById("nowNumber").textContent = p.id;
    document.getElementById("nowName").textContent = p.name;
    const tag = document.getElementById("nowTag");
    tag.style.display = "inline-block";
    tag.className = `tag ${p.priority}`;
    tag.textContent = p.priority;

    updateUI();
    updateTopCards(p);
  };

  document.getElementById("resetBtn").onclick = () => {
    queue = [];
    counter = 1;
    localStorage.clear();
    updateUI();
    updateTopCards();
    document.getElementById("nowNumber").textContent = "–";
    document.getElementById("nowName").textContent = "";
    document.getElementById("nowTag").style.display = "none";
  };

function updateUI() {
  const emgCount = queue.filter(p => p.priority === "emergency").length;
  const eldCount = queue.filter(p => p.priority === "elderly").length;
  const normCount = queue.filter(p => p.priority === "normal").length;
  const total = queue.length;

  document.getElementById("total").textContent = total;
  document.getElementById("emg").textContent = emgCount;
  document.getElementById("emgCount").textContent = emgCount;
  document.getElementById("eldCount").textContent = eldCount;
  document.getElementById("normCount").textContent = normCount;

  document.getElementById("totalAdd").textContent = total;
  document.getElementById("emgAdd").textContent = emgCount;
  document.getElementById("emgCountAdd").textContent = emgCount;
  document.getElementById("eldCountAdd").textContent = eldCount;
  document.getElementById("normCountAdd").textContent = normCount;

  document.getElementById("emgBarAdd").style.width = total ? (emgCount / total) * 100 + "%" : "0%";
  document.getElementById("eldBarAdd").style.width = total ? (eldCount / total) * 100 + "%" : "0%";

  queueList.innerHTML = "";
  queue.forEach(p => {
    queueList.innerHTML += `
      <div class="queue-item">
        <strong>#${p.id} ${p.name}</strong>
        <span class="tag ${p.priority}">${p.priority}</span>
      </div>`;
  });
}


function updateTopCards(current = null) {
  const emgCount = queue.filter(p => p.priority === "emergency").length;
  const eldCount = queue.filter(p => p.priority === "elderly").length;
  const normCount = queue.filter(p => p.priority === "normal").length;
  const total = queue.length || 1;


  if (current) {
    document.getElementById("nowNumberTop").textContent = current.id;
    document.getElementById("nowNameTop").textContent = current.name;
    const tagTop = document.getElementById("nowTagTop");
    tagTop.style.display = "inline-block";
    tagTop.className = `tag ${current.priority}`;
    tagTop.textContent = current.priority;

  
    document.getElementById("nowNumberAdd").textContent = current.id;
    document.getElementById("nowNameAdd").textContent = current.name;
    const tagAdd = document.getElementById("nowTagAdd");
    tagAdd.style.display = "inline-block";
    tagAdd.className = `tag ${current.priority}`;
    tagAdd.textContent = current.priority;
  }


  document.getElementById("totalTop").textContent = queue.length;
  document.getElementById("emgTop").textContent = emgCount;
  document.getElementById("emgCountTop").textContent = emgCount;
  document.getElementById("eldCountTop").textContent = eldCount;
  document.getElementById("normCountTop").textContent = normCount;
  document.getElementById("emgBarTop").style.width = (emgCount / total) * 100 + "%";
  document.getElementById("eldBarTop").style.width = (eldCount / total) * 100 + "%";

 
  document.getElementById("emgBarAdd").style.width = (emgCount / total) * 100 + "%";
  document.getElementById("eldBarAdd").style.width = (eldCount / total) * 100 + "%";
}

  updateUI();
  updateTopCards();
});

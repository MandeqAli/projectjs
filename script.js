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

    document.querySelectorAll(".priority button")
      .forEach(b => b.classList.remove("active"));
    document.querySelector(".priority .normal").classList.add("active");
  };

  document.querySelectorAll(".priority button").forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll(".priority button")
        .forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      priority = btn.textContent.toLowerCase();
    };
  });

  document.getElementById("savePatient").onclick = () => {
  const name = nameInput.value.trim();

  if (!name) return alert("Enter patient name");

  // CHECK DUPLICATE NAME
  const exists = queue.some(
    p => p.name.toLowerCase() === name.toLowerCase()
  );

  if (exists) {
    alert("This patient already exists in the queue");
    return;
  }

  queue.push({ id: counter++, name, priority });
  saveData();

  nameInput.value = "";
  addPage.style.display = "none";
  dashboard.style.display = "block";
  updateUI();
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
  };

  document.getElementById("resetBtn").onclick = () => {
    queue = [];
    counter = 1;
    localStorage.clear();
    updateUI();
  };

  function updateUI() {
  const emgCount = queue.filter(p => p.priority === "emergency").length;
  const eldCount = queue.filter(p => p.priority === "elderly").length;
  const normCount = queue.filter(p => p.priority === "normal").length;

  // Top stats
  document.getElementById("total").textContent = queue.length;
  document.getElementById("emg").textContent = emgCount;

  // Detailed queue status
  document.getElementById("emgCount").textContent = emgCount;
  document.getElementById("eldCount").textContent = eldCount;
  document.getElementById("normCount").textContent = normCount;

  // Queue list
  queueList.innerHTML = "";
  queue.forEach(p => {
    queueList.innerHTML += `
      <div class="queue-item">
        <strong>#${p.id} ${p.name}</strong>
        <span class="tag ${p.priority}">${p.priority}</span>
      </div>`;
  });
}

  updateUI();
});

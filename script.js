document.addEventListener("DOMContentLoaded", () => {

  let queue = [];
  let counter = 1;
  let priority = "normal";

  const dashboard = document.getElementById("dashboardPage");
  const addPage = document.getElementById("addPatientPage");

  const nameInput = document.getElementById("patientName");
  const queueList = document.getElementById("queueList");

  // Show Add Patient page
  document.getElementById("showAddPatient").onclick = () => {
    dashboard.style.display = "none";
    addPage.style.display = "block";
  };

  // Cancel button
  document.getElementById("cancelBtnBottom").onclick = () => {
    nameInput.value = "";
    priority = "normal";
    addPage.style.display = "none";
    dashboard.style.display = "block";
    document.querySelectorAll(".priority button")
      .forEach(b => b.classList.remove("active"));
    document.querySelector(".priority .active").classList.add("active");
  };

  // Select priority
  document.querySelectorAll(".priority button").forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll(".priority button")
        .forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      priority = btn.textContent.toLowerCase();
    };
  });

  // Save patient
  document.getElementById("savePatient").onclick = () => {
    if (!nameInput.value.trim()) return alert("Enter patient name");

    queue.push({ id: counter++, name: nameInput.value, priority });
    nameInput.value = "";
    addPage.style.display = "none";
    dashboard.style.display = "block";
    updateUI();
  };

  // Next patient
  document.getElementById("nextBtn").onclick = () => {
    if (!queue.length) return;

    queue.sort((a,b) =>
      ["emergency","elderly","normal"].indexOf(a.priority) -
      ["emergency","elderly","normal"].indexOf(b.priority)
    );

    const p = queue.shift();
    document.getElementById("nowNumber").textContent = p.id;
    document.getElementById("nowName").textContent = p.name;

    const tag = document.getElementById("nowTag");
    tag.style.display = "inline-block";
    tag.className = `tag ${p.priority}`;
    tag.textContent = p.priority;

    updateUI();
  };

  // Reset day
  document.getElementById("resetBtn").onclick = () => {
    queue = [];
    counter = 1;
    document.getElementById("nowNumber").textContent = "–";
    document.getElementById("nowName").textContent = "";
    document.getElementById("nowTag").style.display = "none";
    updateUI();
  };

  function updateUI() {
    const emgCount = queue.filter(p => p.priority === "emergency").length;
    const eldCount = queue.filter(p => p.priority === "elderly").length;
    const normCount = queue.filter(p => p.priority === "normal").length;

    // ===== Dashboard Stats =====
    document.getElementById("emgCount").textContent = emgCount;
    document.getElementById("eldCount").textContent = eldCount;
    document.getElementById("normCount").textContent = normCount;
    document.getElementById("total").textContent = queue.length;
    document.getElementById("emg").textContent = emgCount;

    // Add Patient Page Stats
    if(document.getElementById("nowNumberAdd")) {
      document.getElementById("nowNumberAdd").textContent = document.getElementById("nowNumber").textContent;
      document.getElementById("nowNameAdd").textContent = document.getElementById("nowName").textContent;

      const tagAdd = document.getElementById("nowTagAdd");
      const tagMain = document.getElementById("nowTag");
      tagAdd.style.display = tagMain.style.display;
      tagAdd.className = tagMain.className;
      tagAdd.textContent = tagMain.textContent;

      document.getElementById("emgCountAdd").textContent = emgCount;
      document.getElementById("eldCountAdd").textContent = eldCount;
      document.getElementById("normCountAdd").textContent = normCount;
      document.getElementById("totalAdd").textContent = queue.length;
      document.getElementById("emgAdd").textContent = emgCount;

      const total = queue.length || 1;
      document.getElementById("emgBarAdd").style.width = ((emgCount / total) * 100) + "%";
      document.getElementById("eldBarAdd").style.width = ((eldCount / total) * 100) + "%";
    }

    // Queue list
 queueList.innerHTML = "";
queue.forEach((p, index) => {
  queueList.innerHTML += `
    <div class="queue-item">
      <div>
        <strong><span class="queue-number">#${p.id}</span> ${p.name}</strong><br>
        <small>${p.priority.charAt(0).toUpperCase() + p.priority.slice(1)}</small>
      </div>
      <span class="tag ${p.priority}">${p.priority}</span>
    </div>`;
});

    // Main progress bars
    const total = queue.length || 1;
    document.getElementById("emgBar").style.width = ((emgCount / total) * 100) + "%";
    document.getElementById("eldBar").style.width = ((eldCount / total) * 100) + "%";
  }

});

document.addEventListener("DOMContentLoaded", () => {
  // LOAD FROM LOCALSTORAGE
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

  // SHOW ADD PATIENT PAGE
  document.getElementById("showAddPatient").onclick = () => {
    dashboard.style.display = "none";
    addPage.style.display = "block";
  };

  // CANCEL BUTTON
  document.getElementById("cancelBtnBottom").onclick = () => {
    nameInput.value = "";
    priority = "normal";
    addPage.style.display = "none";
    dashboard.style.display = "block";

    document
      .querySelectorAll(".priority button")
      .forEach((b) => b.classList.remove("active"));
    document.querySelector(".priority .normal").classList.add("active");
  };

  // SELECT PRIORITY
  document.querySelectorAll(".priority button").forEach((btn) => {
    btn.onclick = () => {
      document
        .querySelectorAll(".priority button")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      if (btn.classList.contains("emergency")) priority = "emergency";
      else if (btn.classList.contains("elderly")) priority = "elderly";
      else priority = "normal";
    };
  });

  // SAVE PATIENT
  document.getElementById("savePatient").onclick = () => {
    const name = nameInput.value.trim();
    if (!name) return alert("Enter patient name");

    // CHECK DUPLICATE NAME
    const exists = queue.some(
      (p) => p.name.toLowerCase() === name.toLowerCase()
    );
    if (exists) return alert("This patient already exists in the queue");

    queue.push({ id: counter++, name, priority });
    saveData();

    nameInput.value = "";
    addPage.style.display = "none";
    dashboard.style.display = "block";
    updateUI();
  };

  // NEXT PATIENT
  document.getElementById("nextBtn").onclick = () => {
    nextPatient();
  };

  document.getElementById("nextBtnAdd").onclick = () => {
    nextPatient();
  };

  function nextPatient() {
    if (!queue.length) return;

    // SORT BY PRIORITY
    queue.sort(
      (a, b) =>
        ["emergency", "elderly", "normal"].indexOf(a.priority) -
        ["emergency", "elderly", "normal"].indexOf(b.priority)
    );

    const p = queue.shift();
    saveData();

    // UPDATE DASHBOARD NOW SERVING
    document.getElementById("nowNumber").textContent = p.id;
    document.getElementById("nowName").textContent = p.name;
    const tag = document.getElementById("nowTag");
    tag.style.display = "inline-block";
    tag.className = `tag ${p.priority}`;
    tag.textContent = p.priority;

    // UPDATE ADD PATIENT NOW SERVING
    document.getElementById("nowNumberAdd").textContent = p.id;
    document.getElementById("nowNameAdd").textContent = p.name;
    const tagAdd = document.getElementById("nowTagAdd");
    tagAdd.style.display = "inline-block";
    tagAdd.className = `tag ${p.priority}`;
    tagAdd.textContent = p.priority;

    updateUI();
  }

  // RESET DAY
  document.getElementById("resetBtn").onclick = () => {
    queue = [];
    counter = 1;
    localStorage.clear();

    document.getElementById("nowNumber").textContent = "–";
    document.getElementById("nowName").textContent = "";
    document.getElementById("nowTag").style.display = "none";

    document.getElementById("nowNumberAdd").textContent = "–";
    document.getElementById("nowNameAdd").textContent = "";
    document.getElementById("nowTagAdd").style.display = "none";

    updateUI();
  };

  function updateUI() {
    const emgCount = queue.filter((p) => p.priority === "emergency").length;
    const eldCount = queue.filter((p) => p.priority === "elderly").length;
    const normCount = queue.filter((p) => p.priority === "normal").length;

    // DASHBOARD STATS
    document.getElementById("total").textContent = queue.length;
    document.getElementById("emg").textContent = emgCount;
    document.getElementById("emgCount").textContent = emgCount;
    document.getElementById("eldCount").textContent = eldCount;
    document.getElementById("normCount").textContent = normCount;

    // QUEUE LIST
    queueList.innerHTML = "";
    queue.forEach((p) => {
      queueList.innerHTML += `
        <div class="queue-item">
          <strong>#${p.id} ${p.name}</strong>
          <span class="tag ${p.priority}">${p.priority}</span>
        </div>`;
    });

    document.getElementById("totalAdd").textContent = queue.length;
    document.getElementById("emgAdd").textContent = emgCount;
    document.getElementById("emgCountAdd").textContent = emgCount;
    document.getElementById("eldCountAdd").textContent = eldCount;
    document.getElementById("normCountAdd").textContent = normCount;

    document.getElementById("nextBtn").disabled = queue.length === 0;
    document.getElementById("nextBtnAdd").disabled = queue.length === 0;
  }

  updateUI();
});

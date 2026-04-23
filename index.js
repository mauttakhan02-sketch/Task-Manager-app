let tasks = [];
      let editingIndex = null;
      let activeFilter = "All";
      let taskName = document.getElementById("taskName");
      let priority = document.getElementById("priority");
      let status = document.getElementById("status");
      const addBtn = document.getElementById("addBtn");
      const updateBtn = document.getElementById("updateBtn");
      let addBody = document.getElementById("addBody");

      // Add function
      function addTask() {
        const taskInput = taskName.value.trim();
        const taskPriority = priority.value;
        const taskStatus = status.value;
        if (!taskInput) return;
        tasks.push({ taskInput, taskPriority, taskStatus });
        taskName.value = "";
        renderTable();
        updateStatus();
      }

      //  Render function
      function renderTable() {
        let filtered = [];

  for (let i = 0; i < tasks.length; i++) {
    if (activeFilter === "All" || tasks[i].taskPriority === activeFilter) {
      filtered.push(tasks[i]);
    }
  }

  if (filtered.length === 0) {
    addBody.innerHTML = `<tr><td colspan="5" class="empty">No tasks found.</td></tr>`;
    return;
  }
        addBody.innerHTML = filtered.map((task, index) => `
            <tr>
              <td>${index + 1}</td>
              <td>${task.taskInput}</td>
              <td>${task.taskPriority}</td>
              <td>${task.taskStatus}</td>
              <td>
                <button onclick="deleteTask(${tasks.indexOf(task)})">Delete</button>
                <button onclick="editTask(${tasks.indexOf(task)})">Edit</button>
              </td>
            </tr>`,
          )
          .join("");
      }

      // Delete function
      function deleteTask(index) {
        tasks.splice(index, 1);
        renderTable();
        updateStatus();
      }

      // Edit function
      function editTask(index) {
        editingIndex = index;
        taskName.value = tasks[index].taskInput;
        priority.value = tasks[index].taskPriority;
        status.value = tasks[index].taskStatus;
        addBtn.style.display = "none";
        updateBtn.style.display = "inline-block";
        taskName.focus();
      }
      // update function
      function updateTask() {
        const taskInput = taskName.value.trim();
        const taskPriority = priority.value;
        const taskStatus = status.value;
        tasks[editingIndex] = { taskInput, taskPriority, taskStatus };
        editingIndex = null;
        updateBtn.style.display = "none";
        addBtn.style.display = "inline-block";
        renderTable();
        updateStatus();
      }
      // update status function
      function updateStatus() {
        let total = tasks.length;
        let pending = tasks.filter((t) => t.taskStatus === "Pending").length;
        let completed = tasks.filter(
          (t) => t.taskStatus === "Completed",
        ).length;
        document.getElementById("totalCount").textContent = total;
        document.getElementById("pendingCount").textContent = pending;
        document.getElementById("completedCount").textContent = completed;
      }
      // reset all button
      function resetAll() {
        tasks = [];
        activeFilter = "All";
        addBody.innerHTML = "";
        updateStatus();
      }
      // radio button
      function applyFilter() {
        const selectedRadio = document.querySelector(
          'input[name="priority"]:checked',
        );
        if (!selectedRadio) {
          alert("Please select a priority");
          return;
        }
        activeFilter = selectedRadio.value;
        renderTable();
      }
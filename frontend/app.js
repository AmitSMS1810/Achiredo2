const API = "http://localhost:8000";

async function addTask(){
  const input=document.getElementById("taskInput");
  const task=input.value.trim();

  if(!task){
    alert("Task cannot be empty");
    return;
  }

  const res = await fetch(`${API}/add_task.php`,{
    method:"POST",
    headers:{ "Content-Type":"application/json"},
    body:JSON.stringify({task_name:task})
  });

  const data = await res.json();
  if(data.error){
    alert("Error: " + data.error);
    return;
  }

  input.value="";
  loadTasks();
}

async function loadTasks(){
  const res=await fetch(`${API}/get_tasks.php`);
  const data=await res.json();

  if(data.error){
    alert("Error loading tasks: " + data.error);
    return;
  }

  const tasks = Array.isArray(data) ? data : [];
  const list=document.getElementById("taskList");
  list.innerHTML="";

  if(tasks.length === 0){
    list.innerHTML='<div class="empty-state">No tasks yet. Create one to get started!</div>';
    return;
  }

  tasks.forEach(t=>{
    const div=document.createElement("div");
    div.className="task";
    
    const statusClass = `status-${t.status.toLowerCase().replace(/ /g, '-')}`;
    const formattedDate = new Date(t.created_at).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    div.innerHTML=`
      <div class="task-info">
        <b>${escapeHtml(t.task_name)}</b>
        <div class="task-meta">
          <span class="status-badge ${statusClass}">${t.status}</span>
          <span>${formattedDate}</span>
        </div>
      </div>
      <button class="change-btn" onclick="changeStatus(${t.id},'${t.status}')">
        → ${nextStatus(t.status)}
      </button>
    `;

    list.appendChild(div);
  });
}

function escapeHtml(text){
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}

function nextStatus(current){
  if(current==="Created") return "WIP";
  if(current==="WIP") return "Completed";
  return "Completed";
}

async function changeStatus(id,status){

  const res = await fetch(`${API}/update_status.php`,{
    method:"POST",
    headers:{ "Content-Type":"application/json"},
    body:JSON.stringify({
      id:id,
      status:nextStatus(status)
    })
  });

  const data = await res.json();
  if(data.error){
    alert("Error: " + data.error);
    return;
  }

  loadTasks();
}

loadTasks();
const TEACHER_CODE = "789456";
const STUDENT_CODE = "123456";

// LOGIN
function login(role) {
  const email = getVal("email");
  const pass = getVal("password");
  const mentor = document.getElementById("mentorGroup").value;
  const msg = document.getElementById("loginMsg");

  msg.textContent = "";

  if (!email.endsWith("@ntare-louisenlund.org")) {
    msg.textContent = "Only @ntare-louisenlund.org emails allowed";
    return;
  }

  if (role === "teacher" && pass !== TEACHER_CODE) {
    msg.textContent = "Invalid teacher code";
    return;
  }

  if (role === "student") {
    if (pass !== STUDENT_CODE) {
      msg.textContent = "Invalid student code";
      return;
    }
    if (!mentor) {
      msg.textContent = "Please select your mentor group";
      return;
    }
    localStorage.setItem("mentor", mentor);
  }

  localStorage.setItem("role", role);
  showDashboard(role);
}

// SHOW DASHBOARD
function showDashboard(role) {
  document.getElementById("loginPage").classList.add("hidden");
  document.getElementById("studentDashboard").classList.toggle("hidden", role !== "student");
  document.getElementById("teacherDashboard").classList.toggle("hidden", role !== "teacher");
  loadData();
}

// LOGOUT
function logout() {
  localStorage.clear();
  location.reload();
}

// TEACHER ACTIONS
function addAdvice() {
  saveItem("advice", {
    mentor: getVal("teacherMentor"),
    name: getVal("teacherName"),
    text: getVal("teacherAdvice")
  });
  alert("Advice sent");
}

function addNotification() {
  saveItem("notifications", {
    mentor: getVal("teacherMentorNotif"),
    text: getVal("teacherNotif")
  });
  alert("Notification sent");
}

function addDeadline() {
  saveItem("deadlines", {
    mentor: getVal("teacherMentorDeadline"),
    text: getVal("teacherDeadline")
  });
  alert("Deadline added");
}

// LOAD FOR STUDENTS
function loadData() {
  const mentor = localStorage.getItem("mentor");

  loadList("advice", "adviceList", i => i.mentor === mentor && `<b>${i.name}:</b> ${i.text}`);
  loadList("notifications", "notificationList", i => i.mentor === mentor && i.text);
  loadList("deadlines", "deadlineList", i => i.mentor === mentor && i.text);
}

// STORAGE HELPERS
function saveItem(key, obj) {
  const data = JSON.parse(localStorage.getItem(key)) || [];
  data.push(obj);
  localStorage.setItem(key, JSON.stringify(data));
}

function loadList(key, id, formatter) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = "";
  (JSON.parse(localStorage.getItem(key)) || []).forEach(item => {
    const html = formatter(item);
    if (!html) return;
    const div = document.createElement("div");
    div.innerHTML = html;
    el.appendChild(div);
  });
}

// UTILS
function getVal(id) {
  return document.getElementById(id).value.trim();
}

// AUTO LOGIN
const role = localStorage.getItem("role");
if (role) showDashboard(role);
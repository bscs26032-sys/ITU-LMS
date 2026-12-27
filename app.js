let currentUser = null;
let authMode = "login";

let courses = [
  {
    id: "c1",
    name: "Applications of ICT & AI",
    code: "CS150",
    instructor: "Sarfraz Raza",
    desc: "Introduction to web technologies, cloud databases, Git/GitHub, and AI tools."
  },
  {
    id: "c2",
    name: "Programming Fundamentals",
    code: "CS101",
    instructor: "Dr. Ayesha Khan",
    desc: "Core programming concepts, problem solving, and logic building."
  }
];

let assignments = [
  {
    id: "a1",
    courseId: "c1",
    title: "Lab 14: ITU LMS Development",
    desc: "Build and deploy a functional LMS using Firebase and GitHub Pages.",
    deadline: "2026-12-28",
    completed: false
  }
];


const authSection = document.getElementById("auth-section");
const appSection = document.getElementById("app-section");
const tabLogin = document.getElementById("tab-login");
const tabRegister = document.getElementById("tab-register");
const nameGroup = document.getElementById("name-group");
const authSubmitBtn = document.getElementById("auth-submit-btn");
const authForm = document.getElementById("auth-form");
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const sidebar = document.querySelector(".sidebar");


tabLogin.addEventListener("click", () => {
  authMode = "login";
  tabLogin.classList.add("active");
  tabRegister.classList.remove("active");
  nameGroup.classList.add("hidden");
  authSubmitBtn.textContent = "Login";
});

tabRegister.addEventListener("click", () => {
  authMode = "register";
  tabRegister.classList.add("active");
  tabLogin.classList.remove("active");
  nameGroup.classList.remove("hidden");
  authSubmitBtn.textContent = "Register";
});


authForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("auth-email").value.trim();
  const nameInput = document.getElementById("auth-name").value.trim();

  currentUser = {
    name: authMode === "register" && nameInput ? nameInput : email.split("@")[0],
    email
  };

  document.getElementById("user-display-name").textContent = currentUser.name;
  document.getElementById("user-display-email").textContent = currentUser.email;

  authSection.classList.add("hidden");
  appSection.classList.remove("hidden");
  renderAll();
});


document.getElementById("logout-btn").addEventListener("click", () => {
  currentUser = null;
  appSection.classList.add("hidden");
  authSection.classList.remove("hidden");
  authForm.reset();
});


mobileMenuBtn.addEventListener("click", () => {
  sidebar.classList.toggle("open");
});


document.querySelectorAll(".nav-item").forEach((btn) => {
  btn.addEventListener("click", () => {
    switchView(btn.dataset.view);
    sidebar.classList.remove("open");
  });
});

function switchView(viewName) {
  document.querySelectorAll(".view-section").forEach((sec) => sec.classList.add("hidden"));
  document.querySelectorAll(".nav-item").forEach((item) => item.classList.remove("active"));

  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.remove("hidden");

  const activeNav = document.querySelector(`.nav-item[data-view="${viewName}"]`);
  if (activeNav) activeNav.classList.add("active");

  const titles = {
    dashboard: "Dashboard",
    courses: "Courses",
    assignments: "Assignments",
    "course-details": "Course Details"
  };
  document.getElementById("page-title").textContent = titles[viewName] || "ITU LMS";
}

document.getElementById("course-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const newCourse = {
    id: "c" + Date.now(),
    name: document.getElementById("course-name").value.trim(),
    code: document.getElementById("course-code").value.trim(),
    instructor: document.getElementById("course-instructor").value.trim(),
    desc: document.getElementById("course-desc").value.trim()
  };
  courses.push(newCourse);
  e.target.reset();
  renderAll();
});


document.getElementById("assignment-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const newAssignment = {
    id: "a" + Date.now(),
    courseId: document.getElementById("assign-course").value,
    title: document.getElementById("assign-title").value.trim(),
    deadline: document.getElementById("assign-deadline").value,
    desc: document.getElementById("assign-desc").value.trim(),
    completed: false
  };
  assignments.push(newAssignment);
  e.target.reset();
  renderAll();
});


function toggleComplete(id) {
  const item = assignments.find((a) => a.id === id);
  if (item) {
    item.completed = !item.completed;
    renderAll();
  }
}


function openCourseDetails(courseId) {
  const course = courses.find((c) => c.id === courseId);
  if (!course) return;

  document.getElementById("detail-course-code").textContent = course.code;
  document.getElementById("detail-course-name").textContent = course.name;
  document.getElementById("detail-course-instructor").textContent = course.instructor;
  document.getElementById("detail-course-desc").textContent = course.desc;

  const list = document.getElementById("detail-assignments-list");
  const courseAssignments = assignments.filter((a) => a.courseId === courseId);

  if (courseAssignments.length === 0) {
    list.innerHTML = `<p class="muted-text">No assignments added for this course yet.</p>`;
  } else {
    list.innerHTML = courseAssignments.map((a) => renderAssignmentItem(a)).join("");
  }

  switchView("course-details");
}

function renderAssignmentItem(a) {
  const course = courses.find((c) => c.id === a.courseId);
  const courseLabel = course ? `${course.code} - ${course.name}` : "Unknown Course";

  return `
    <div class="list-item ${a.completed ? "completed" : ""}">
      <div>
        <span class="badge ${a.completed ? "done" : ""}">${a.completed ? "Completed" : "Pending"}</span>
        <strong>${a.title}</strong>
        <p class="muted-text">${courseLabel} • Due: ${a.deadline}</p>
        <p class="muted-text">${a.desc}</p>
      </div>
      <button class="btn-outline" onclick="toggleComplete('${a.id}')">
        ${a.completed ? "Undo" : "Mark Complete"}
      </button>
    </div>
  `;
}

function renderAll() {
  
  document.getElementById("stat-courses").textContent = courses.length;
  document.getElementById("stat-pending").textContent = assignments.filter((a) => !a.completed).length;
  document.getElementById("stat-completed").textContent = assignments.filter((a) => a.completed).length;

  
  const dashCourses = document.getElementById("dashboard-courses-list");
  dashCourses.innerHTML = courses.length
    ? courses.map((c) => `
        <div class="list-item">
          <div>
            <span class="badge">${c.code}</span>
            <strong>${c.name}</strong>
            <p class="muted-text">Instructor: ${c.instructor}</p>
          </div>
          <button class="btn-link" onclick="openCourseDetails('${c.id}')">Details</button>
        </div>
      `).join("")
    : `<p class="muted-text">No courses yet.</p>`;

  const dashAssignments = document.getElementById("dashboard-assignments-list");
  const upcoming = assignments.slice(0, 4);
  dashAssignments.innerHTML = upcoming.length
    ? upcoming.map((a) => renderAssignmentItem(a)).join("")
    : `<p class="muted-text">No assignments yet.</p>`;

  
  const coursesGrid = document.getElementById("courses-grid");
  coursesGrid.innerHTML = courses.map((c) => `
    <div class="course-card">
      <div>
        <span class="badge">${c.code}</span>
        <h3>${c.name}</h3>
        <p class="muted-text">Instructor: ${c.instructor}</p>
        <p class="muted-text" style="margin-top:0.4rem;">${c.desc}</p>
      </div>
      <button class="btn-outline full-width" onclick="openCourseDetails('${c.id}')">View Course Details</button>
    </div>
  `).join("");

  
  const select = document.getElementById("assign-course");
  select.innerHTML = `<option value="">Select Course</option>` +
    courses.map((c) => `<option value="${c.id}">${c.code} - ${c.name}</option>`).join("");

  const assignList = document.getElementById("assignments-list");
  assignList.innerHTML = assignments.length
    ? assignments.map((a) => renderAssignmentItem(a)).join("")
    : `<p class="muted-text">No assignments created yet.</p>`;
}
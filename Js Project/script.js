// ===== Simple Demo Data =====

// Default student (will be stored in localStorage)
const DEFAULT_USERNAME = "student01";
const DEFAULT_PASSWORD = "12345";

// Demo courses & attendance (static arrays)
const demoCourses = [
    { code: "CS101", name: "Programming Basics", credits: 4, grade: "A" },
    { code: "CS102", name: "Database Management", credits: 3, grade: "B+" },
    { code: "CS103", name: "Web Technologies", credits: 3, grade: "A-" },
    { code: "CS104", name: "Operating Systems", credits: 4, grade: "B" }
];

const demoAttendance = [
    { month: "January", held: 22, attended: 20 },
    { month: "February", held: 20, attended: 18 },
    { month: "March", held: 23, attended: 22 },
    { month: "April", held: 21, attended: 19 }
];

// ===== DOM ELEMENTS =====

const loginPage = document.getElementById("login-page");
const dashboard = document.getElementById("dashboard");

const loginForm = document.getElementById("login-form");
const logoutBtn = document.getElementById("logout-btn");

const topbarName = document.getElementById("topbar-name");

// Profile summary
const summaryName = document.getElementById("summary-name");
const summaryUsername = document.getElementById("summary-username");
const summaryEmail = document.getElementById("summary-email");
const summaryCourse = document.getElementById("summary-course");
const summaryYear = document.getElementById("summary-year");
const summaryPhone = document.getElementById("summary-phone");
const summaryAddress = document.getElementById("summary-address");

// Profile form
const profileForm = document.getElementById("profile-form");
const fullNameInput = document.getElementById("fullName");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const courseInput = document.getElementById("course");
const yearInput = document.getElementById("year");
const addressInput = document.getElementById("address");
const profileSaveMsg = document.getElementById("profile-save-msg");

// Courses & attendance tables
const coursesBody = document.getElementById("courses-body");
const attendanceBody = document.getElementById("attendance-body");

// Settings: password change
const passwordForm = document.getElementById("password-form");
const oldPasswordInput = document.getElementById("oldPassword");
const newPasswordInput = document.getElementById("newPassword");
const confirmPasswordInput = document.getElementById("confirmPassword");
const passwordMsg = document.getElementById("password-msg");

// Navigation
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".section");

// ===== HELPER FUNCTIONS =====

// Initialize default data in localStorage (only first time)
function initializeDefaults() {
    if (!localStorage.getItem("studentUsername")) {
        localStorage.setItem("studentUsername", DEFAULT_USERNAME);
    }
    if (!localStorage.getItem("studentPassword")) {
        localStorage.setItem("studentPassword", DEFAULT_PASSWORD);
    }
    if (!localStorage.getItem("studentProfile")) {
        const defaultProfile = {
            fullName: "Demo Student",
            email: "student@example.com",
            phone: "9999999999",
            course: "MCA",
            year: "2nd Year / Sem 4",
            address: "City, State"
        };
        localStorage.setItem("studentProfile", JSON.stringify(defaultProfile));
    }
}

// Show dashboard & hide login
function showDashboard() {
    loginPage.classList.add("hidden");
    dashboard.classList.remove("hidden");
    loadProfile();
    renderCourses();
    renderAttendance();
}

// Show login page & hide dashboard
function showLogin() {
    dashboard.classList.add("hidden");
    loginPage.classList.remove("hidden");
}

// Load profile from localStorage and display
function loadProfile() {
    const profileData = JSON.parse(localStorage.getItem("studentProfile") || "{}");
    const username = localStorage.getItem("studentUsername") || DEFAULT_USERNAME;

    // Fill summary
    summaryName.textContent = profileData.fullName || "Demo Student";
    summaryUsername.textContent = username;
    summaryEmail.textContent = profileData.email || "-";
    summaryCourse.textContent = profileData.course || "-";
    summaryYear.textContent = profileData.year || "-";
    summaryPhone.textContent = profileData.phone || "-";
    summaryAddress.textContent = profileData.address || "-";

    // Fill form
    fullNameInput.value = profileData.fullName || "";
    emailInput.value = profileData.email || "";
    phoneInput.value = profileData.phone || "";
    courseInput.value = profileData.course || "";
    yearInput.value = profileData.year || "";
    addressInput.value = profileData.address || "";

    // Topbar name
    topbarName.textContent = profileData.fullName || username;
}

// Render demo courses into table
function renderCourses() {
    coursesBody.innerHTML = "";
    demoCourses.forEach(function(course) {
        var tr = document.createElement("tr");
        tr.innerHTML = "<td>" + course.code + "</td>" +
                       "<td>" + course.name + "</td>" +
                       "<td>" + course.credits + "</td>" +
                       "<td>" + course.grade + "</td>";
        coursesBody.appendChild(tr);
    });
}

// Render demo attendance into table
function renderAttendance() {
    attendanceBody.innerHTML = "";
    demoAttendance.forEach(function(row) {
        var percent = row.held === 0 ? 0 : ((row.attended / row.held) * 100).toFixed(1);
        var tr = document.createElement("tr");
        tr.innerHTML =
            "<td>" + row.month + "</td>" +
            "<td>" + row.held + "</td>" +
            "<td>" + row.attended + "</td>" +
            "<td>" + percent + "%</td>";
        attendanceBody.appendChild(tr);
    });
}

// Switch visible section on sidebar click
function switchSection(sectionId) {
    sections.forEach(function(sec) {
        if (sec.id === sectionId) {
            sec.classList.remove("hidden");
        } else {
            sec.classList.add("hidden");
        }
    });
}

// ===== EVENT LISTENERS =====

// On page load
window.addEventListener("DOMContentLoaded", function () {
    initializeDefaults();

    var isLoggedIn = localStorage.getItem("isLoggedIn");
    if (isLoggedIn === "true") {
        showDashboard();
    } else {
        showLogin();
    }
});

// Login form submit
loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    var username = document.getElementById("login-username").value.trim();
    var password = document.getElementById("login-password").value.trim();

    var savedUsername = localStorage.getItem("studentUsername");
    var savedPassword = localStorage.getItem("studentPassword");

    if (username === savedUsername && password === savedPassword) {
        localStorage.setItem("isLoggedIn", "true");
        showDashboard();
    } else {
        alert("Invalid username or password!");
    }
});

// Logout
logoutBtn.addEventListener("click", function () {
    localStorage.setItem("isLoggedIn", "false");
    showLogin();
});

// Save profile
profileForm.addEventListener("submit", function (e) {
    e.preventDefault();

    var profileData = {
        fullName: fullNameInput.value.trim(),
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim(),
        course: courseInput.value.trim(),
        year: yearInput.value.trim(),
        address: addressInput.value.trim()
    };

    localStorage.setItem("studentProfile", JSON.stringify(profileData));
    loadProfile();

    profileSaveMsg.textContent = "Profile updated successfully!";
    setTimeout(function () {
        profileSaveMsg.textContent = "";
    }, 2000);
});

// Sidebar navigation
navLinks.forEach(function (btn) {
    btn.addEventListener("click", function () {
        // Active button style
        navLinks.forEach(function (b) {
            b.classList.remove("active");
        });
        btn.classList.add("active");

        // Show selected section
        var sectionId = btn.getAttribute("data-section");
        switchSection(sectionId);
    });
});

// Change password
passwordForm.addEventListener("submit", function (e) {
    e.preventDefault();

    var oldPwd = oldPasswordInput.value.trim();
    var newPwd = newPasswordInput.value.trim();
    var confirmPwd = confirmPasswordInput.value.trim();

    var savedPassword = localStorage.getItem("studentPassword");

    passwordMsg.classList.remove("error-msg");
    passwordMsg.classList.remove("success-msg");

    if (oldPwd !== savedPassword) {
        passwordMsg.textContent = "Old password is incorrect.";
        passwordMsg.classList.add("error-msg");
        return;
    }

    if (newPwd.length < 4) {
        passwordMsg.textContent = "New password should be at least 4 characters.";
        passwordMsg.classList.add("error-msg");
        return;
    }

    if (newPwd !== confirmPwd) {
        passwordMsg.textContent = "New password and confirm password do not match.";
        passwordMsg.classList.add("error-msg");
        return;
    }

    localStorage.setItem("studentPassword", newPwd);
    passwordMsg.textContent = "Password updated successfully!";
    passwordMsg.classList.add("success-msg");

    // Clear inputs
    oldPasswordInput.value = "";
    newPasswordInput.value = "";
    confirmPasswordInput.value = "";
});

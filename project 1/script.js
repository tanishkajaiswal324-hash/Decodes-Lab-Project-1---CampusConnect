
/* =====================================
   CAMPUSCONNECT - JAVASCRIPT
===================================== */


/* =====================================
   1. PASSWORD SHOW AND HIDE
===================================== */

const passwordInput = document.getElementById("student-password");
const passwordButton = document.getElementById("toggle-password");
const eyeSlash = document.getElementById("eye-slash");

if (passwordInput && passwordButton) {

    passwordButton.addEventListener("click", function () {

        if (passwordInput.type === "password") {

            passwordInput.type = "text";

            passwordButton.setAttribute("aria-label", "Hide password");
            passwordButton.setAttribute("aria-pressed", "true");

            if (eyeSlash) {
                eyeSlash.style.display = "inline";
            }

        } else {

            passwordInput.type = "password";

            passwordButton.setAttribute("aria-label", "Show password");
            passwordButton.setAttribute("aria-pressed", "false");

            if (eyeSlash) {
                eyeSlash.style.display = "none";
            }

        }

    });

}


/* =====================================
   2. STUDENT LOGIN
===================================== */

const loginForm = document.getElementById("login-form");

const studentNameInput = document.getElementById("student-name-input");

const studentEmailInput = document.getElementById("student-email");

const loginMessage = document.getElementById("login-message");


if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const studentName = studentNameInput.value.trim();

        const studentEmail = studentEmailInput.value.trim().toLowerCase();

        const studentPassword = passwordInput.value;


        // Check Student Name

        if (studentName.length < 2) {

            loginMessage.textContent = "Please enter your full name.";

            return;

        }


        // Check Gmail ID

        if (!studentEmail.endsWith("@gmail.com")) {

            loginMessage.textContent = "Please enter a valid Gmail ID.";

            return;

        }


        // Check Strong Password

        const strongPassword =
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9]).{8,}$/;

        if (!strongPassword.test(studentPassword)) {

            loginMessage.textContent =
                "Password must contain 8 characters, uppercase, lowercase, number and special character.";

            return;

        }


        // Create Student Information

        const student = {

            name: studentName,

            email: studentEmail,

            studentId: "CC" + Date.now().toString().slice(-6)

        };


        // Save Login Session

        try {

            sessionStorage.setItem(
                "campusconnectStudent",
                JSON.stringify(student)
            );

            loginMessage.textContent = "Login successful! Opening Dashboard...";

            // Open Student Dashboard

            window.location.href = "dashboard.html";

        } catch (error) {

            loginMessage.textContent =
                "Unable to save your login session. Please try again.";

        }

    });

}


/* =====================================
   3. STUDENT DASHBOARD
===================================== */

const dashboardPage = document.querySelector(".dashboard-layout");

if (dashboardPage) {

    let student = null;

    try {

        student = JSON.parse(
            sessionStorage.getItem("campusconnectStudent")
        );

    } catch (error) {

        student = null;

    }


    // Prevent Dashboard Access Without Login

    if (!student || !student.name || !student.email) {

        window.location.href = "login.html";

    } else {


        // Display Student Name

        const welcomeName = document.getElementById("welcome-name");

        const studentName = document.getElementById("student-name");

        const profileName = document.getElementById("profile-name");


        if (welcomeName) {
            welcomeName.textContent = student.name;
        }

        if (studentName) {
            studentName.textContent = student.name;
        }

        if (profileName) {
            profileName.textContent = student.name;
        }


        // Display Student Gmail

        const studentEmail = document.getElementById("student-email");

        const profileEmail = document.getElementById("profile-email");


        if (studentEmail) {
            studentEmail.textContent = student.email;
        }

        if (profileEmail) {
            profileEmail.textContent = student.email;
        }


        // Display First Letter of Student Name

        const profileInitial = document.getElementById("profile-initial");

        if (profileInitial) {

            profileInitial.textContent =
                student.name.charAt(0).toUpperCase();

        }


        // Display Student ID

        const studentId = document.getElementById("student-id");

        const profileStudentId =
            document.getElementById("profile-student-id");


        if (studentId) {
            studentId.textContent = student.studentId;
        }

        if (profileStudentId) {
            profileStudentId.textContent = student.studentId;
        }

    }

}


/* =====================================
   4. STUDENT LOGOUT
===================================== */

const logoutButton = document.getElementById("logout-btn");

if (logoutButton) {

    logoutButton.addEventListener("click", function (event) {

        event.preventDefault();

        // Remove Student Login Session

        sessionStorage.removeItem("campusconnectStudent");

        // Return to Login Page

        window.location.href = "login.html";

    });

}


/* =====================================
   5. HOME PAGE SEARCH
===================================== */

const searchForm = document.getElementById("search-form");

const searchInput = document.getElementById("search-input");

const searchResults = document.getElementById("search-results");


// Website Pages and Keywords

const searchPages = [

    {
        title: "Home",
        keywords: "home welcome campusconnect college",
        link: "index.html"
    },

    {
        title: "About Us",
        keywords: "about college campus students information",
        link: "about.html"
    },

    {
        title: "Academics",
        keywords: "academics courses subjects classroom education departments",
        link: "academics.html"
    },

    {
        title: "Examination",
        keywords: "examination exams exam timetable hall ticket results marks",
        link: "examination.html"
    },

    {
        title: "Learning Resources",
        keywords: "resources library books notes study materials pdf learning",
        link: "resources.html"
    },

    {
        title: "Announcements",
        keywords: "announcements college notices events workshops updates",
        link: "announcements.html"
    },

    {
        title: "Student Dashboard",
        keywords: "dashboard student profile attendance cgpa subjects timetable",
        link: "login.html"
    },

    {
        title: "Contact Us",
        keywords: "contact help support questions suggestions email",
        link: "contact.html"
    }

];


// Search Function

function searchWebsite() {

    if (!searchInput || !searchResults) {
        return;
    }

    const searchText = searchInput.value.toLowerCase().trim();

    searchResults.innerHTML = "";

    if (searchText === "") {
        return;
    }


    // Find Matching Pages

    const matchingPages = searchPages.filter(function (page) {

        return (
            page.title.toLowerCase().includes(searchText) ||
            page.keywords.toLowerCase().includes(searchText)
        );

    });


    // Display Search Results

    if (matchingPages.length > 0) {

        matchingPages.forEach(function (page) {

            const resultLink = document.createElement("a");

            resultLink.href = page.link;

            resultLink.textContent = page.title;

            searchResults.appendChild(resultLink);

        });

    } else {

        const noResult = document.createElement("p");

        noResult.textContent = "No results found.";

        noResult.style.padding = "12px";

        searchResults.appendChild(noResult);

    }

}


// Search While Typing

if (searchInput) {

    searchInput.addEventListener("input", function () {

        searchWebsite();

    });

}


// Search Form Submit

if (searchForm) {

    searchForm.addEventListener("submit", function (event) {

        event.preventDefault();

        searchWebsite();

    });

}


/* =====================================
   6. MOBILE NAVIGATION MENU
===================================== */

const menuButton = document.getElementById("menu-btn");

const navigationLinks = document.getElementById("nav-links");


if (menuButton && navigationLinks) {

    menuButton.addEventListener("click", function () {

        navigationLinks.classList.toggle("show");

        const menuOpen = navigationLinks.classList.contains("show");

        menuButton.setAttribute("aria-expanded", menuOpen);

    });


    // Close Menu After Selecting a Link

    const navItems = navigationLinks.querySelectorAll("a");

    navItems.forEach(function (link) {

        link.addEventListener("click", function () {

            navigationLinks.classList.remove("show");

            menuButton.setAttribute("aria-expanded", "false");

        });

    });

}


/* =====================================
   7. CONTACT FORM
===================================== */

const contactForm = document.getElementById("contact-form");

const contactStatus = document.getElementById("contact-status");


if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Show Success Message

        contactStatus.textContent =
            "Thank you! Your message has been recorded in this demo.";

        contactStatus.style.color = "#3B7651";

        // Clear Contact Form

        contactForm.reset();

    });

}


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

        if (studentName.length < 2) {

            loginMessage.textContent = "Please enter your full name.";

            return;

        }


        if (!studentEmail.endsWith("@gmail.com")) {

            loginMessage.textContent = "Please enter a valid Gmail ID.";

            return;

        }


        const strongPassword =
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9]).{8,}$/;

        if (!strongPassword.test(studentPassword)) {

            loginMessage.textContent =
                "Password must contain 8 characters, uppercase, lowercase, number and special character.";

            return;

        }


        const student = {

            name: studentName,

            email: studentEmail,

            studentId: "CC" + Date.now().toString().slice(-6)

        };


        try {

            sessionStorage.setItem(
                "campusconnectStudent",
                JSON.stringify(student)
            );

            loginMessage.textContent = "Login successful! Opening Dashboard...";

           
            window.location.href = "dashboard.html";

        } catch (error) {

            loginMessage.textContent =
                "Unable to save your login session. Please try again.";

        }

    });

}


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

    if (!student || !student.name || !student.email) {

        window.location.href = "login.html";

    } else {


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


        const studentEmail = document.getElementById("student-email");

        const profileEmail = document.getElementById("profile-email");


        if (studentEmail) {
            studentEmail.textContent = student.email;
        }

        if (profileEmail) {
            profileEmail.textContent = student.email;
        }


        const profileInitial = document.getElementById("profile-initial");

        if (profileInitial) {

            profileInitial.textContent =
                student.name.charAt(0).toUpperCase();

        }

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

const logoutButton = document.getElementById("logout-btn");

if (logoutButton) {

    logoutButton.addEventListener("click", function (event) {

        event.preventDefault();

        sessionStorage.removeItem("campusconnectStudent");

        window.location.href = "login.html";

    });

}

const searchForm = document.getElementById("search-form");

const searchInput = document.getElementById("search-input");

const searchResults = document.getElementById("search-results");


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


function searchWebsite() {

    if (!searchInput || !searchResults) {
        return;
    }

    const searchText = searchInput.value.toLowerCase().trim();

    searchResults.innerHTML = "";

    if (searchText === "") {
        return;
    }


    const matchingPages = searchPages.filter(function (page) {

        return (
            page.title.toLowerCase().includes(searchText) ||
            page.keywords.toLowerCase().includes(searchText)
        );

    });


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

if (searchInput) {

    searchInput.addEventListener("input", function () {

        searchWebsite();

    });

}


if (searchForm) {

    searchForm.addEventListener("submit", function (event) {

        event.preventDefault();

        searchWebsite();

    });

}


const menuButton = document.getElementById("menu-btn");

const navigationLinks = document.getElementById("nav-links");


if (menuButton && navigationLinks) {

    menuButton.addEventListener("click", function () {

        navigationLinks.classList.toggle("show");

        const menuOpen = navigationLinks.classList.contains("show");

        menuButton.setAttribute("aria-expanded", menuOpen);

    });


    const navItems = navigationLinks.querySelectorAll("a");

    navItems.forEach(function (link) {

        link.addEventListener("click", function () {

            navigationLinks.classList.remove("show");

            menuButton.setAttribute("aria-expanded", "false");

        });

    });

}


const contactForm = document.getElementById("contact-form");

const contactStatus = document.getElementById("contact-status");


if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        contactStatus.textContent =
            "Thank you! Your message has been recorded in this demo.";

        contactStatus.style.color = "#3B7651";

        contactForm.reset();

    });

}

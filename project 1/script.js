const API_URL = "https://decodelabs-project-2-campusconnect.onrender.com";

async function loadResources() {
    const table = document.getElementById("resources-data");

    if (!table) return;

    try {
        const response = await fetch(API_URL + "/api/resources");
        const result = await response.json();

        if (!response.ok || !result.success || !Array.isArray(result.data)) {
            throw new Error("Unable to load resources");
        }

        table.innerHTML = "";

        result.data.forEach(function (item) {
            const row = document.createElement("tr");

            const subject = document.createElement("td");
            const type = document.createElement("td");
            const description = document.createElement("td");

            subject.textContent = item.subject;
            type.textContent = item.type;
            description.textContent =
                "Learning material for " + item.subject;

            row.appendChild(subject);
            row.appendChild(type);
            row.appendChild(description);

            table.appendChild(row);
        });

        if (result.data.length === 0) {
            table.innerHTML =
                '<tr><td colspan="3">No resources available.</td></tr>';
        }
    } catch (error) {
        table.innerHTML =
            '<tr><td colspan="3">Unable to load resources.</td></tr>';

        console.error("Resources error:", error);
    }
}

async function loadAnnouncements() {
    const table = document.getElementById("announcements-data");

    if (!table) return;

    try {
        const response = await fetch(API_URL + "/api/announcements");
        const result = await response.json();

        if (!response.ok || !result.success || !Array.isArray(result.data)) {
            throw new Error("Unable to load announcements");
        }

        table.innerHTML = "";

        result.data.forEach(function (item) {
            const row = document.createElement("tr");

            const title = document.createElement("td");
            const category = document.createElement("td");
            const message = document.createElement("td");

            title.textContent = item.title;
            message.textContent = item.message;

            if (item.title.toLowerCase().includes("examination")) {
                category.textContent = "Examination";
            } else if (item.title.toLowerCase().includes("academic")) {
                category.textContent = "Academics";
            } else {
                category.textContent = "General";
            }

            row.appendChild(title);
            row.appendChild(category);
            row.appendChild(message);

            table.appendChild(row);
        });
    } catch (error) {
        table.innerHTML =
            '<tr><td colspan="3">Unable to load announcements.</td></tr>';

        console.error("Announcements error:", error);
    }
}

async function loadDashboardData() {
    const firstAnnouncement = document.getElementById(
        "dashboard-announcement-1"
    );

    const firstResource = document.getElementById(
        "dashboard-resource-1"
    );

    if (!firstAnnouncement && !firstResource) return;

    if (firstAnnouncement) {
        try {
            const response = await fetch(API_URL + "/api/announcements");
            const result = await response.json();

            if (response.ok && Array.isArray(result.data)) {
                result.data.slice(0, 3).forEach(function (item, index) {
                    const article = document.getElementById(
                        "dashboard-announcement-" + (index + 1)
                    );

                    if (article) {
                        const heading = article.querySelector("h3");
                        const paragraph = article.querySelector("p");

                        if (heading) heading.textContent = item.title;
                        if (paragraph) paragraph.textContent = item.message;
                    }
                });
            }
        } catch (error) {
            console.error("Dashboard announcements error:", error);
        }
    }

    if (firstResource) {
        try {
            const response = await fetch(API_URL + "/api/resources");
            const result = await response.json();

            if (response.ok && Array.isArray(result.data)) {
                result.data.slice(0, 3).forEach(function (item, index) {
                    const article = document.getElementById(
                        "dashboard-resource-" + (index + 1)
                    );

                    if (article) {
                        const heading = article.querySelector("h3");
                        const paragraph = article.querySelector("p");

                        if (heading) heading.textContent = item.subject;
                        if (paragraph) paragraph.textContent = item.type;
                    }
                });
            }
        } catch (error) {
            console.error("Dashboard resources error:", error);
        }
    }
}

function displayStudentDetails(student) {
    const welcomeName = document.getElementById("welcome-name");
    const studentName = document.getElementById("student-name");
    const profileName = document.getElementById("profile-name");
    const studentEmail = document.getElementById("student-email");
    const profileEmail = document.getElementById("profile-email");
    const profileInitial = document.getElementById("profile-initial");
    const studentId = document.getElementById("student-id");
    const profileStudentId = document.getElementById("profile-student-id");

    if (welcomeName) welcomeName.textContent = student.name;
    if (studentName) studentName.textContent = student.name;
    if (profileName) profileName.textContent = student.name;
    if (studentEmail) studentEmail.textContent = student.email;
    if (profileEmail) profileEmail.textContent = student.email;

    if (profileInitial) {
        profileInitial.textContent = student.name.charAt(0).toUpperCase();
    }

    if (studentId) {
        studentId.textContent = student.studentId || "";
    }

    if (profileStudentId) {
        profileStudentId.textContent = student.studentId || "";
    }
}

async function loadStudentDetails(student) {
    displayStudentDetails(student);

    if (!student.id) return;

    try {
        const response = await fetch(
            API_URL + "/api/student/" + encodeURIComponent(student.id)
        );

        const result = await response.json();

        if (response.ok && result.success && result.data) {
            student = {
                ...student,
                ...result.data
            };

            sessionStorage.setItem(
                "campusconnectStudent",
                JSON.stringify(student)
            );

            displayStudentDetails(student);
        }
    } catch (error) {
        console.error("Student details error:", error);
    }
}

function initializePage() {
    loadResources();
    loadAnnouncements();

    const passwordInput = document.getElementById("student-password");
    const passwordButton = document.getElementById("toggle-password");
    const eyeSlash = document.getElementById("eye-slash");

    if (passwordInput && passwordButton) {
        passwordButton.addEventListener("click", function () {
            const hidden = passwordInput.type === "password";

            passwordInput.type = hidden ? "text" : "password";

            passwordButton.setAttribute(
                "aria-label",
                hidden ? "Hide password" : "Show password"
            );

            passwordButton.setAttribute(
                "aria-pressed",
                String(hidden)
            );

            if (eyeSlash) {
                eyeSlash.style.display = hidden ? "inline" : "none";
            }
        });
    }

    const loginForm = document.getElementById("login-form");
    const studentNameInput = document.getElementById("student-name-input");
    const studentEmailInput = document.getElementById("student-email");
    const loginMessage = document.getElementById("login-message");

    if (loginForm && studentNameInput && studentEmailInput &&
        passwordInput && loginMessage) {

        loginForm.addEventListener("submit", async function (event) {
            event.preventDefault();

            const studentName = studentNameInput.value.trim();
            const studentEmail = studentEmailInput.value.trim().toLowerCase();
            const studentPassword = passwordInput.value;

            const emailPattern = /^[^\s@]+@gmail\.com$/i;

            const passwordPattern =
                /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9]).{8,}$/;

            if (studentName.length < 2) {
                loginMessage.textContent = "Please enter your full name.";
                return;
            }

            if (!emailPattern.test(studentEmail)) {
                loginMessage.textContent = "Please enter a valid Gmail ID.";
                return;
            }

            if (!passwordPattern.test(studentPassword)) {
                loginMessage.textContent =
                    "Password must contain 8 characters, uppercase, lowercase, number and special character.";
                return;
            }

            loginMessage.textContent = "Checking login details...";

            try {
                const response = await fetch(API_URL + "/api/login", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name: studentName,
                        email: studentEmail,
                        password: studentPassword
                    })
                });

                const result = await response.json();

                if (!response.ok || !result.success) {
                    loginMessage.textContent =
                        result.message || "Login failed.";
                    return;
                }

                const data = result.data;

                const student = {
                    id: data.id,
                    name: data.name,
                    email: data.email,
                    studentId: data.studentId,
                    course: data.course,
                    attendance: data.attendance,
                    cgpa: data.cgpa
                };

                sessionStorage.setItem(
                    "campusconnectStudent",
                    JSON.stringify(student)
                );

                loginMessage.textContent =
                    "Login successful! Opening Dashboard...";

                window.location.href = "dashboard.html";
            } catch (error) {
                loginMessage.textContent =
                    "Unable to connect to the server.";

                console.error("Login error:", error);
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
            loadStudentDetails(student);
            loadDashboardData();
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
        if (!searchInput || !searchResults) return;

        const searchText = searchInput.value.toLowerCase().trim();

        searchResults.innerHTML = "";

        if (!searchText) return;

        const matchingPages = searchPages.filter(function (page) {
            return (
                page.title.toLowerCase().includes(searchText) ||
                page.keywords.toLowerCase().includes(searchText)
            );
        });

        if (matchingPages.length > 0) {
            matchingPages.forEach(function (page) {
                const link = document.createElement("a");

                link.href = page.link;
                link.textContent = page.title;

                searchResults.appendChild(link);
            });
        } else {
            const noResult = document.createElement("p");

            noResult.textContent = "No results found.";
            noResult.style.padding = "12px";

            searchResults.appendChild(noResult);
        }
    }

    if (searchInput) {
        searchInput.addEventListener("input", searchWebsite);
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

            menuButton.setAttribute("aria-expanded", String(menuOpen));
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

    if (contactForm && contactStatus) {
        contactForm.addEventListener("submit", async function (event) {
            event.preventDefault();

            const nameInput =
                document.getElementById("contact-name") ||
                contactForm.querySelector('input[type="text"]');

            const emailInput =
                document.getElementById("contact-email") ||
                contactForm.querySelector('input[type="email"]');

            const subjectInput =
                document.getElementById("contact-subject");

            const messageInput =
                document.getElementById("contact-message-input") ||
                contactForm.querySelector("textarea");

            if (!nameInput || !emailInput || !subjectInput || !messageInput) {
                contactStatus.textContent =
                    "Unable to find the contact form fields.";

                contactStatus.style.color = "#C0392B";
                return;
            }

            const name = nameInput.value.trim();
            const email = emailInput.value.trim();
            const subject = subjectInput.value.trim();
            const message = messageInput.value.trim();

            if (!name || !email || !subject || !message) {
                contactStatus.textContent = "Please fill in all the fields.";
                contactStatus.style.color = "#C0392B";
                return;
            }

            contactStatus.textContent = "Sending your message...";
            contactStatus.style.color = "#555555";

            try {
                const response = await fetch(API_URL + "/api/contact", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name: name,
                        email: email,
                        subject: subject,
                        message: message
                    })
                });

                const result = await response.json();

                if (!response.ok || !result.success) {
                    contactStatus.textContent =
                        result.message || "Unable to send your message.";

                    contactStatus.style.color = "#C0392B";
                    return;
                }

                contactStatus.textContent = result.message;
                contactStatus.style.color = "#3B7651";

                contactForm.reset();
            } catch (error) {
                contactStatus.textContent =
                    "Unable to connect to the server. Please try again.";

                contactStatus.style.color = "#C0392B";

                console.error("Contact error:", error);
            }
        });
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializePage);
} else {
    initializePage();
}

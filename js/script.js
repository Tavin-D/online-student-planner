

// Wait until the page is fully loaded before running JavaScript.
document.addEventListener("DOMContentLoaded", function () {

    // -------------------------------
    // DASHBOARD: Load a daily quote
    // -------------------------------

    const studyTip = document.getElementById("study-tip");
    const refreshTip = document.getElementById("refresh-tip");

    // Get a random quote from an external API.
    async function loadStudyTip() {
        if (!studyTip) return;

        studyTip.textContent = "Loading a new daily quote...";

        try {
            const response = await fetch("https://dummyjson.com/quotes/random");

            if (!response.ok) {
                throw new Error("Could not load a daily quote.");
            }

            const data = await response.json();

            // Display the quote and its author.
            studyTip.textContent =
                '"' + data.quote + '" — ' + data.author;

        } catch (error) {
            studyTip.textContent =
                "Try studying in short sessions and taking regular breaks.";

            console.error("API error:", error);
        }
    }

    if (studyTip) {
        loadStudyTip();
    }

    if (refreshTip) {
        refreshTip.addEventListener("click", loadStudyTip);
    }


    // -------------------------------
    // ASSIGNMENTS: Search and filter
    // -------------------------------

    const searchInput = document.getElementById("assignment-search");
    const statusFilter = document.getElementById("status-filter");
    const assignmentList = document.getElementById("assignment-list");
    const noResults = document.getElementById("no-results");

    const completedStorageKey = "studentPlannerCompleted";

    // Get a consistent identifier for each assignment.
    function getAssignmentId(row) {
        return Array.from(row.cells)
            .map(function (cell) {
                return cell.textContent.trim();
            })
            .join("|");
    }

    // Save completed assignments in localStorage.
    function saveCompletedAssignments() {
        if (!assignmentList) return;

        const completedIds = [];

        assignmentList.querySelectorAll("tr").forEach(function (row) {
            if (row.dataset.status === "Completed") {
                completedIds.push(getAssignmentId(row));
            }
        });

        localStorage.setItem(
            completedStorageKey,
            JSON.stringify(completedIds)
        );
    }

    // Restore completed assignments when the page loads.
    function loadCompletedAssignments() {
        if (!assignmentList) return;

        try {
            const savedIds = JSON.parse(
                localStorage.getItem(completedStorageKey) || "[]"
            );

            assignmentList.querySelectorAll("tr").forEach(function (row) {
                if (savedIds.includes(getAssignmentId(row))) {
                    markAssignmentCompleted(row);
                }
            });
        } catch (error) {
            console.error("Could not load saved assignments:", error);
        }
    }

    // Update an assignment to completed.
    function markAssignmentCompleted(row) {
        row.dataset.status = "Completed";

        const badge = row.querySelector(".status-badge");

        if (badge) {
            badge.textContent = "Completed";
            badge.classList.remove("progress");
            badge.classList.add("completed");
        }

        const button = row.querySelector(".complete-btn");

        if (button) {
            button.textContent = "Completed";
            button.disabled = true;
        }
    }

    // Search assignments and filter by their status.
    function filterAssignments() {
        if (!assignmentList || !searchInput || !statusFilter) return;

        const searchText = searchInput.value.toLowerCase();
        const selectedStatus = statusFilter.value;
        const rows = assignmentList.querySelectorAll("tr");

        let visibleCount = 0;

        rows.forEach(function (row) {
            const text = row.textContent.toLowerCase();
            const status = row.dataset.status;

            const matchesSearch = text.includes(searchText);
            const matchesStatus =
                selectedStatus === "all" || status === selectedStatus;

            if (matchesSearch && matchesStatus) {
                row.style.display = "";
                visibleCount++;
            } else {
                row.style.display = "none";
            }
        });

        if (noResults) {
            noResults.hidden = visibleCount > 0;
        }
    }

    if (assignmentList) {
        loadCompletedAssignments();
    }

    if (searchInput && statusFilter) {
        searchInput.addEventListener("input", filterAssignments);
        statusFilter.addEventListener("change", filterAssignments);
    }

    // Use one click listener to handle completion buttons.
    if (assignmentList) {
        assignmentList.addEventListener("click", function (event) {
            if (event.target.classList.contains("complete-btn")) {
                const row = event.target.closest("tr");

                if (!row) return;

                markAssignmentCompleted(row);
                saveCompletedAssignments();
                filterAssignments();
            }
        });
    }


    // -------------------------------
    // STUDY PLANNER: Add study sessions
    // -------------------------------

    const studyForm = document.getElementById("study-form");
    const sessionList = document.getElementById("study-session-list");

    const sessionStorageKey = "studentPlannerSessions";

    if (studyForm && sessionList) {

        // Create an error message area under the form.
        let formError = document.getElementById("study-form-error");

        if (!formError) {
            formError = document.createElement("p");
            formError.id = "study-form-error";
            formError.setAttribute("role", "alert");
            formError.setAttribute("aria-live", "polite");
            studyForm.appendChild(formError);
        }

        // Display saved study sessions.
        function loadStudySessions() {
            try {
                const savedSessions = JSON.parse(
                    localStorage.getItem(sessionStorageKey) || "[]"
                );

                savedSessions.forEach(function (session) {
                    displayStudySession(session);
                });

            } catch (error) {
                console.error("Could not load saved study sessions:", error);
            }
        }

        // Add a study session to the page.
        function displayStudySession(session) {
            const newSession = document.createElement("li");

            newSession.textContent =
                session.date + " - " +
                session.subject + " - " +
                session.time;

            sessionList.appendChild(newSession);
        }

        // Save a new study session in localStorage.
        function saveStudySession(session) {
            try {
                const savedSessions = JSON.parse(
                    localStorage.getItem(sessionStorageKey) || "[]"
                );

                savedSessions.push(session);

                localStorage.setItem(
                    sessionStorageKey,
                    JSON.stringify(savedSessions)
                );

                return true;

            } catch (error) {
                console.error("Could not save study session:", error);
                return false;
            }
        }

        // Load previously saved sessions when the page opens.
        loadStudySessions();

        // Handle the study session form.
        studyForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const subject =
                document.getElementById("study-subject").value.trim();

            const date =
                document.getElementById("study-date").value;

            const time =
                document.getElementById("study-time").value;

            // Check that all required information is entered.
            if (!subject || !date || !time) {
                formError.textContent =
                    "Please enter a subject, date, and time before adding your study session.";
                return;
            }

            formError.textContent = "";

            const newSession = {
                subject: subject,
                date: date,
                time: time
            };

            // Save and display the new session.
            if (saveStudySession(newSession)) {
                displayStudySession(newSession);
                studyForm.reset();
            } else {
                formError.textContent =
                    "Your study session could not be saved. Please try again.";
            }
        });
    }

});

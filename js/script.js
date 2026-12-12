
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

    function getAssignmentId(row) {
        return Array.from(row.cells)
            .map(function (cell) {
                return cell.textContent.trim();
            })
            .join("|");
    }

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
    // STUDY PLANNER: Manage study sessions
    // -------------------------------

    const studyForm = document.getElementById("study-form");
    const sessionList = document.getElementById("study-session-list");
    const sessionStorageKey = "studentPlannerSessions";

    const progressBar = document.getElementById("weekly-progress-bar");
    const progressContainer = document.getElementById("weekly-progress");
    const progressText = document.getElementById("weekly-progress-text");

    const weeklyGoal = 8;

    if (studyForm && sessionList) {

        // Create an accessible error message area.
        let formError = document.getElementById("study-form-error");

        if (!formError) {
            formError = document.createElement("p");
            formError.id = "study-form-error";
            formError.setAttribute("role", "alert");
            formError.setAttribute("aria-live", "polite");
            studyForm.appendChild(formError);
        }

        // Check whether a session date falls within the current week.
        function isThisWeek(dateString) {
            const parts = dateString.split("-").map(Number);
            const sessionDate = new Date(parts[0], parts[1] - 1, parts[2]);

            const today = new Date();
            today.setHours(0, 0, 0, 0);

            const startOfWeek = new Date(today);
            const day = startOfWeek.getDay();

            startOfWeek.setDate(startOfWeek.getDate() - ((day + 6) % 7));

            const endOfWeek = new Date(startOfWeek);
            endOfWeek.setDate(endOfWeek.getDate() + 6);

            return sessionDate >= startOfWeek && sessionDate <= endOfWeek;
        }

        // Calculate and display weekly study progress.
        function updateWeeklyProgress() {
            if (!progressBar || !progressContainer || !progressText) return;

            try {
                const savedSessions = JSON.parse(
                    localStorage.getItem(sessionStorageKey) || "[]"
                );

                const weeklyHours = savedSessions.reduce(function (total, session) {
                    if (session.date && isThisWeek(session.date)) {
                        return total + (Number(session.duration) || 0);
                    }

                    return total;
                }, 0);

                const roundedHours = Math.round(weeklyHours * 100) / 100;
                const percentage = Math.min((roundedHours / weeklyGoal) * 100, 100);

                progressBar.style.width = percentage + "%";
                progressBar.textContent = roundedHours + " of " + weeklyGoal + " hours";

                progressContainer.setAttribute(
                    "aria-valuenow",
                    Math.min(roundedHours, weeklyGoal)
                );

                progressText.textContent =
                    "You have studied " + roundedHours +
                    " of your " + weeklyGoal + " weekly goal hours.";

            } catch (error) {
                console.error("Could not update weekly progress:", error);
            }
        }

        // Display a saved study session with a delete button.
        function displayStudySession(session, index) {
            const newSession = document.createElement("li");
            const sessionDetails = document.createElement("span");
            const deleteButton = document.createElement("button");

            const duration = Number(session.duration) || 0;

            sessionDetails.textContent =
                session.date + " - " +
                session.subject + " - " +
                session.time + " - " +
                duration + " hours";

            deleteButton.textContent = "Delete";
            deleteButton.type = "button";
            deleteButton.className = "btn btn-sm btn-outline-danger ms-2";
            deleteButton.dataset.sessionIndex = index;
            deleteButton.setAttribute(
                "aria-label",
                "Delete " + session.subject + " study session"
            );

            newSession.appendChild(sessionDetails);
            newSession.appendChild(deleteButton);

            sessionList.appendChild(newSession);
        }

        // Load previously saved sessions.
        function loadStudySessions() {
            try {
                const savedSessions = JSON.parse(
                    localStorage.getItem(sessionStorageKey) || "[]"
                );

                sessionList.innerHTML = "";

                savedSessions.forEach(function (session, index) {
                    displayStudySession(session, index);
                });

            } catch (error) {
                console.error("Could not load saved study sessions:", error);
            }

            updateWeeklyProgress();
        }

        // Save a new study session.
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

        // Load saved sessions when the page opens.
        loadStudySessions();

        // Handle deleting a study session.
        sessionList.addEventListener("click", function (event) {
            if (!event.target.matches("button[data-session-index]")) return;

            const sessionIndex = Number(event.target.dataset.sessionIndex);

            try {
                const savedSessions = JSON.parse(
                    localStorage.getItem(sessionStorageKey) || "[]"
                );

                if (
                    !Number.isInteger(sessionIndex) ||
                    sessionIndex < 0 ||
                    sessionIndex >= savedSessions.length
                ) {
                    return;
                }

                savedSessions.splice(sessionIndex, 1);

                localStorage.setItem(
                    sessionStorageKey,
                    JSON.stringify(savedSessions)
                );

                loadStudySessions();

            } catch (error) {
                console.error("Could not delete study session:", error);
            }
        });

        // Handle new study session submissions.
        studyForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const subject =
                document.getElementById("study-subject").value.trim();

            const date =
                document.getElementById("study-date").value;

            const time =
                document.getElementById("study-time").value;

            const duration =
                Number(document.getElementById("study-duration").value);

            if (!subject || !date || !time || !duration ||
                duration < 0.25 || duration > 8) {

                formError.textContent =
                    "Please enter a subject, date, time, and a study duration between 0.25 and 8 hours.";
                return;
            }

            formError.textContent = "";

            const newSession = {
                subject: subject,
                date: date,
                time: time,
                duration: duration
            };

            if (saveStudySession(newSession)) {
                loadStudySessions();
                studyForm.reset();
            } else {
                formError.textContent =
                    "Your study session could not be saved. Please try again.";
            }
        });
    }

});

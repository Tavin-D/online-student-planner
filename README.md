
# Online Student Planner

## Project Description

The Online Student Planner is a website designed to help students stay organized and manage their schoolwork. It gives students one place to keep track of assignments, upcoming deadlines, and study sessions.

The goal of this project is to make it easier for students to plan their time, stay on top of assignments, and build better study habits.

## Technologies Used

- **HTML5:** Creates the structure and content of the three website pages using semantic elements.
- **CSS3:** Controls the website's colors, fonts, spacing, cards, and responsive layouts.
- **Bootstrap 5:** Provides a responsive grid system, navigation styling, buttons, and form components.
- **JavaScript:** Adds interactive features such as assignment searching, status filtering, form submissions, and dynamically updating page content.
- **DummyJSON Quotes API:** Supplies random quotes displayed on the dashboard.
- **Local Storage:** Saves completed assignments and scheduled study sessions in the browser so they remain available after refreshing the page.
- **Git and GitHub:** Used to track project changes and store the source code.
- **GitHub Pages:** Hosts the finished website online.

## Website Pages and Features

### 1. Dashboard (index.html)

The dashboard is the main page of the planner. It includes:
- A welcome message.
- A summary of upcoming and completed assignments.
- A weekly study goal.
- Upcoming deadlines.
- A daily quote loaded from an external API.
- A button to load another random quote.
- Quick links to the other planner pages.

### 2. Assignments (assignments.html)

The assignments page helps students keep track of their schoolwork. Features include:
- A list of assignments.
- Assignment search.
- Filtering assignments by status.
- The ability to mark assignments as completed.
- Saving completed assignments using localStorage.

### 3. Study Planner (study-planner.html)

The study planner helps students organize their study time. Features include:
- A weekly study goal.
- Study progress information.
- A form to add study sessions.
- A list of planned study sessions.
- Saving study sessions using localStorage.
- Form validation with an inline error message.

## How to Use the Website

1. Open the Dashboard to see your planner overview.
2. Visit the Assignments page to search for assignments and filter them by status.
3. Mark assignments as completed when you finish them.
4. Open the Study Planner to add a study session.
5. Enter a subject, date, and time to organize your study schedule.
6. Refresh the page to see saved assignments and study sessions.
7. Use the dashboard's quote feature to load another random quote.

## Setup Instructions

This project is a front-end website and does not require a backend server.

To run the project locally:

1. Download or clone the GitHub repository:

   `git clone https://github.com/Tavin-D/online-student-planner.git`

2. Open the downloaded project folder in Visual Studio Code.
3. Make sure the folder structure remains the same so the CSS and JavaScript files can load correctly.
4. Open `index.html` in a web browser, or use the VS Code Live Server extension.
5. Navigate between the Dashboard, Assignments, and Study Planner pages using the navigation bar.

An internet connection is needed for Bootstrap and the external quote API.

## Screenshots

Add screenshots of the following pages to show the finished website:

- Dashboard page
- Assignments page
- Study Planner page

Save the screenshots in the `images` folder and insert them below.

### Dashboard Screenshot

![Dashboard Screenshot](images/dashboard.png)

### Assignments Screenshot

![Assignments Screenshot](images/assignments.png)

### Study Planner Screenshot

![Study Planner Screenshot](images/study-planner.png)

## Deployment

The website is deployed using GitHub Pages.

**GitHub Repository:**

https://github.com/Tavin-D/online-student-planner

**Live Website:**

https://tavin-d.github.io/online-student-planner/

## Project Structure

```text
online-student-planner/
│
├── index.html
├── assignments.html
├── study-planner.html
├── README.md
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
└── images/
    ├── dashboard.png
    ├── assignments.png
    └── study-planner.png
```

## Troubleshooting

- **Website styling is missing:** Check that `css/style.css` is in the correct folder and that each HTML page links to it correctly.
- **JavaScript features are not working:** Check that `js/script.js` is in the correct folder and that the browser console does not show JavaScript errors.
- **Daily quote does not load:** Check your internet connection because the quote feature uses an external API. A fallback study tip is displayed if the request fails.
- **Saved information is missing:** Make sure browser local storage is enabled and that you are opening the website using the same browser and site address.
- **GitHub Pages shows an error:** Check the Pages settings in the GitHub repository and confirm that the deployment completed successfully.

## Future Improvements

Some features I would like to add or improve in the future include:

- Adding more customization options for students.
- Improving the planner with additional study tools.
- Adding more external API features.
- Continuing to improve the mobile layout and accessibility.

## Author

Tavin Despenas

Web Development Final Project – Online Student Planner

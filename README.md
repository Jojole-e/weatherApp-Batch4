# WEATHER APP BATCH 4: Code Along

## Overview

This application is built using Vanilla HTML, CSS, and JavaScript, powered by the Visual Crossing Weather API and bundled using Vite.

The goal of the project is to create a single-page weather application that:
<ul> 
<li>Displays weather information for 10 major countries in a sidebar </li>

<li>Automatically fetches the user’s current location on load </li>

<li>Shows current weather conditions </li>

<li>Displays a 15-day weather forecast </li>

<li>Includes a search feature for looking up weather by location</li>
</ul>

This project was developed as part of the Nexus Boot Camp Batch 4 code-along program.

<br>

## Tech Stack

<ol> 
<li><b>HTML (HyperText Markup Language)</b>: Used to structure the application. </li>
<li><b>CSS (Cascading Style Sheets)</b>: Used for styling and layout.. </li>
<li><b>JavaScript</b>:Handles application logic, API requests, and dynamic functionality.</li>
</ol>


<br>


## Resources Used

<ul> 
<li>Vite (module bundler and development server)</li>

<li>Visual Crossing Weather API</li>

<li>Chart.js (for data visualization)</li>
</ul>

<br>

## How to Run the Project
<br>
1. Install Node.js

Make sure Node.js is installed on your system.

Check by running:

```bash
node --version
```
<br>

2. Clone the Repository

Using HTTPS:

```bash
git clone https://github.com/Jojole-e/weatherApp-Batch4.git
```
<br>

3. Open the Project

Open the cloned repository in VS Code or your preferred IDE.

<br>

4. Install Dependencies

<br>

Run:
```bash
npm install
```

This will install all required project dependencies.
<br>

5. Configure Environment Variables

Create a .env file in the project root and add:

```
VITE_BASE_URL=https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/

VITE_API_KEY=YOUR_API_KEY_HERE
```

Replace YOUR_API_KEY_HERE with your Visual Crossing API key.
<br>

6. Start the Development Server

Run:
```bash
npm run dev
```

The application will start locally, and you can access it through the URL shown in your terminal.

<br>



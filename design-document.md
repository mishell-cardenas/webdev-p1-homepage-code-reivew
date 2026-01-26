# Design Document – Web Development P1

**Author:** Navanika Reddy  
**Project Name:** Personal Homepage  
**Course:** Web Development  

---

## 1. Project Description
This project is a personal portfolio website developed as part of the Web Development P1 assignment. The objective of the website is to showcase my academic background, technical skills, interests, and projects through a clean, responsive, and interactive interface.

The website is built using **HTML, CSS, Bootstrap, and vanilla JavaScript with ES6 modules**. It follows modern web standards, emphasizes accessibility, and includes original interactive and creative components to differentiate it from a standard static homepage. The site is deployed publicly using **GitHub Pages**.

---

## 2. Target Users (Personas)

### Persona 1: Recruiter / Hiring Manager
- Wants a quick overview of my background and skills  
- Looks for relevant projects and technical interests  
- Expects a professional, well-structured, and visually appealing website  

### Persona 2: Instructor / Teaching Assistant
- Reviews adherence to assignment requirements and rubric  
- Evaluates HTML semantics, CSS organization, and JavaScript usage  
- Looks for originality, creativity, and clean code structure  

### Persona 3: Fellow Student / Peer
- Interested in design inspiration and layout ideas  
- Wants to explore projects and interactive elements  
- Uses the site on different screen sizes and devices  

---

## 3. User Stories

1. As a recruiter, I want to see a clear introduction on the homepage so that I can quickly understand who the candidate is.
2. As a recruiter, I want to view a projects page so that I can evaluate the candidate’s work.
3. As a user, I want the website to be responsive so that it works well on both desktop and mobile devices.
4. As a user, I want a light/dark theme toggle so that I can choose a comfortable viewing experience.
5. As a student, I want an interactive and fun page so that the portfolio feels engaging and memorable.
6. As an instructor, I want the project files to be well organized so that the site is easy to review and grade.

---

## 4. Site Structure

The website consists of the following pages:

- **Home (`index.html`)**  
  Introduces who I am, displays a profile section, and provides navigation to other pages.

- **About (`about.html`)**  
  Presents my education, skills, and personal interests using a visually styled layout.

- **Projects (`projects.html`)**  
  Displays selected academic and personal projects using a grid layout with images and descriptions.

- **Game (`game.html`)**  
  An interactive and playful page built with JavaScript that serves as the creative component of the website.

---

## 5. Features and Functionality
- Responsive layout using Bootstrap grid system and Flexbox  
- Light/Dark theme toggle implemented using JavaScript and localStorage  
- Animated floating background blobs as a creative UI component  
- Interactive game implemented with original JavaScript logic  
- Consistent navigation bar across all pages  
- Organized folder structure for CSS, JavaScript, and images  
- ES6 modules used for JavaScript organization  

---

## 6. Accessibility and Web Standards
- Semantic HTML elements (`header`, `nav`, `main`, `section`, `footer`)  
- All images include descriptive `alt` attributes  
- Proper use of buttons, links, and form elements  
- Mobile-friendly responsive design  
- Clean CSS without the use of `!important`  
- Code validated against W3C HTML standards  

---

## 7. Wireframes / Page Layout (Text Description)

### Home Page
________________________________________________________________________________
[ Navanika ]                         [ Home ] [ About ] [ Projects ] [ Game ] [🌙 Dark]
________________________________________________________________________________
|                                                                              |
|          _________________          Hi there, I'm [ Name ] 👋                |
|         |                 |                                                  |
|         |                 |         [ Short Bio Paragraph - 2-3 lines of     |
|         |      IMAGE      |          text explaining role and goals. ]       |
|         |   PLACEHOLDER   |                                                  |
|         |                 |         [ Secondary Bio Paragraph - additional   |
|         |                 |          context about the portfolio content. ]  |
|         |_________________|                                                  |
|                                         [ ICON ] [ ICON ]                    |
|______________________________________________________________________________|

### About Page

________________________________________________________________________________
[ Navanika ]                         [ Home ] [ About ] [ Projects ] [ Game ] [🌙 Dark]
________________________________________________________________________________
|                                                                              |
|  About Me                                                                    |
|                                                                              |
|   ____________________________        ____________________________________   |
|  | 🎓 Education               |      | ✨ Hover to reveal more about me   |  |
|  | [ University Name ]        |      |                                    |  |
|  | [ Degree Program ]         |      | [ Long-form paragraph about        |  |
|  |____________________________|      |   graduate studies, design         |  |
|                                      |   philosophy, and hobbies like     |  |
|   ____________________________       |   sketching and exploring food. ]   |  |
|  | 📌 Skills                  |      |                                    |  |
|  | ✨ [Skill 1], [Skill 2]    |      |                                    |  |
|  | ✨ [Skill 3], [Skill 4]    |      |                                    |  |
|  | ✨ [Skill 5], [Skill 6]    |      |                                    |  |
|  |____________________________|      |____________________________________|  |
|______________________________________________________________________________|
### Projects Page
________________________________________________________________________________
[ Navanika ]                         [ Home ] [ About ] [ Projects ] [ Game ] [🌙 Dark]
________________________________________________________________________________
|                                                                              |
|                               Projects                                       |
|               [ Subtext: A selection of academic/personal projects. ]        |
|                                                                              |
|   __________________________            __________________________           |
|  |       [ PROJECT IMAGE ]  |          |       [ PROJECT IMAGE ]  |          |
|  |__________________________|          |__________________________|          |
|  |                          |          |                          |          |
|  |  Speech Emotion Rec.     |          |  Epileptic Seizure Det.  |          |
|  |  [ Tech/Summary text ]   |          |  [ Tech/Summary text ]   |          |
|  |                          |          |                          |          |
|  |  [ 🔗 View on GitHub ]   |          |  [ 🔗 View on GitHub ]   |           |
|  |__________________________|          |__________________________|          |
|______________________________________________________________________________|
 

### Game Page
________________________________________________________________________________
[ Navanika ]                         [ Home ] [ About ] [ Projects ] [ Game ] [🌙 Dark]
________________________________________________________________________________
|                                                                              |
|  🎮 Guess My Mood                    ✨ How it works                         |
|  [ Pick a few options text... ]      [ Explanation block of text             |
|                                        with a soft background color. ]       |
|   ____________________________                                               |
|  |                            |                                              |
|  | 1) Choose a color 🎨       |      ______________________________________  |
|  | [B] [P] [G] [P]            |     |                                      | |
|  |                            |     |  ✨ Hover to reveal more about me    | |
|  | 2) Choose a music vibe 🎧  |     |                                      | |
|  | [Chill] [Energetic] [Calm] |     |  [ Long Bio Text Paragraph about     | |
|  |                            |     |   design, development, and digital   | |
|  | 3) Weekend plan? 🗓️        |     |   experiences. ]                     | |
|  | [Movies] [Drawing] [Food]  |     |______________________________________| |
|  |                            |                                              |
|  | [ Analyze Mood ] [ Reset ] |                                              |
|  |____________________________|                                              |

|   ____________________________                                               |
|  |  Creative ✨               |                                              |
|  |                            |                                              |
|  | [ Text describing the mood |                                              |
|  |   result based on picks. ] |                                              |
|  |____________________________|                                              |
|______________________________________________________________________________|

## 8. Tools and Technologies Used
- HTML5  
- CSS3  
- Bootstrap 5  
- JavaScript (ES6 Modules)  
- Git & GitHub  
- GitHub Pages (Deployment)  
- Visual Studio Code  

---

# Chow Hui Wen · UI/UX & Frontend Portfolio

Hi, I’m Hui Wen. I study ICT with a specialism in Software Engineering at Asia Pacific University in Kuala Lumpur. I designed this portfolio as a desktop where you can open project folders, flip my ID card and try two interactive demos.

[Résumé (PDF)](CV_ChowHuiWen.pdf) · [LinkedIn](https://www.linkedin.com/in/chow-hui-wen-086197269/)

## Selected work

### BookXcess

My team used 30 survey responses to guide our redesign of the bookstore. We moved search to the top of the homepage and grouped books by category so readers could start browsing right away.

| Original homepage | Our redesign |
| --- | --- |
| ![Original BookXcess homepage with promotional banners](assets/projects/bookxcess/home-before.jpg) | ![Redesigned homepage with search, categories and a featured book](assets/projects/bookxcess/home-after.png) |

### More projects

| Project | My contribution |
| --- | --- |
| [Enclave](assets/projects/enclave/) | Designed the issue reporting screens and built React Native navigation components for the Sime Darby Property Hackathon. |
| [APCycle](assets/projects/apcycle/) | Worked on the UI and frontend for a campus e-waste collection prototype, including reminders to back up and erase personal data. |
| [APU GoRide](assets/projects/apu-goride/) | Built the passenger side of a carpooling website, from the first wireframes to the PHP and MySQL integration. |

## Run the portfolio

The site uses HTML, CSS and vanilla JavaScript. It needs no build step. With Git and Python 3 installed, run the following commands.

```sh
git clone https://github.com/chow052206/My-Design-Portfolio.git
cd My-Design-Portfolio
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the desktop](http://127.0.0.1:8000/) and select **Open projects**. Press **Ctrl + K** or **⌘ + K** to find a file.

## Try the demos

- **[Student record transfer](http://127.0.0.1:8000/#student-record-transfer)** · Select **Run code** to copy three notes to the matching students in a reordered class list. The demo uses fictional records. [Google Apps Script project](https://github.com/chow052206/Google-Sheets-Student-List-Automation)
- **[Exam Grade Calculator](http://127.0.0.1:8000/#exam-grade-calculator)** · Change a mark and select **Calculate**. Try entering 101 to see how the form handles an invalid score. [Original Python project](https://github.com/chow052206/Exam-Grade-Calculator)

## Source files

| Location | Contents |
| --- | --- |
| [index.html](index.html) | Desktop, navigation and window templates |
| [css/](css/) | Desktop layout, responsive styles and project views |
| [js/portfolio.js](js/portfolio.js) | Window controls, search and keyboard shortcuts |
| [js/cases.js](js/cases.js) | Project descriptions and demo layouts |
| [js/exhibits.js](js/exhibits.js) | Photo galleries and the student record demo |
| [js/grades.js](js/grades.js) | Input validation and grade calculations |
| [assets/](assets/) | Project screenshots, profile images, volunteer photos, certificates, fonts and icons |

Font and software icon licences are stored with the [fonts](assets/fonts/) and [icons](assets/tools/).

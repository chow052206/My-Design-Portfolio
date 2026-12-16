const work = {
  enclave:{
    name:'Enclave', meta:'Sime Darby Property Hackathon · Mobile UI & frontend',
    body:`<p>A resident spots a broken light on a walk. What do they need to capture before they leave, and how do they know someone has received the report?</p>
    <h3>From a photo to a ticket</h3>
    <p>I designed mobile screens and built React Native components for reporting issues and navigating the neighbourhood. We put the photo first so residents could capture the problem on the spot. They could then pin the location, describe the issue and review it before sending.</p>
    <figure><div><img width="488" height="1205" src="assets/projects/enclave/capture-photo.png" alt="Photo capture step"><img width="488" height="1309" src="assets/projects/enclave/issue-location.png" alt="Choose the issue location on the map"><img width="488" height="1055" src="assets/projects/enclave/report-confirmation.png" alt="Confirmation with a ticket ID and review status"></div><figcaption>Three screens from the resident flow. The confirmation includes a ticket ID for follow-up.</figcaption></figure>
    <h3>How are you getting there?</h3>
    <p>A route that works for a driver might be impossible for someone using a wheelchair. The navigation flow offers car, pedestrian and accessible (OKU) modes before starting a trip.</p>
    <figure><div><img width="488" height="1055" src="assets/projects/enclave/welcome.png" alt="Enclave welcome screen"><img class="quick-access" width="488" height="1014" src="assets/projects/enclave/dashboard.png" alt="Quick actions and recent updates on the resident dashboard"><img width="488" height="1055" src="assets/projects/enclave/navigation.png" alt="Turn guidance with an estimated arrival time"></div><figcaption>Welcome, resident dashboard and in-trip navigation. The team used Figma, Expo and TypeScript.</figcaption></figure>`
  },
  bookxcess:{
    name:'BookXcess',meta:'E-commerce redesign · APU team project · Figma',
    body:`<p>On the original BookXcess homepage, a row of promotions competed with the books for attention. I worked with three classmates on a redesign informed by <strong>30 survey responses</strong>. We wanted readers to find a book, check the price and feel confident adding it to their cart.</p>
    <h3>Browsing the homepage</h3>
    <p>We gave search a prominent spot at the top and replaced the crowded opening with a row of categories and one featured book.</p>
    ${bookPair('home')}
    <h3>Narrowing the results</h3>
    <p>Readers can filter by genre, language and price. Each cover sits next to its title and price so it’s clear which details belong together.</p>
    ${bookPair('results')}
    <h3>Choosing a book</h3>
    <p>We brought the price, description and purchase controls together beside a larger book cover. The quantity selector now sits next to “Add to Cart”.</p>
    ${bookPair('detail')}
    <p><a href="https://drive.google.com/file/d/1jnN6EKyhIhXwj-CUdD3QJUMf5whX6wG1/view?usp=drive_link" target="_blank" rel="noopener noreferrer">View the group presentation on Google Drive ↗</a></p>`
  },
  apcycle:{
    name:'APCycle',meta:'APU capstone · UI/UX & frontend · React and TypeScript',
    body:`<p>What happens to an old laptop after you hand it over at a collection booth? Our team designed a campus e-waste prototype that follows an item from the queue through assessment and recycling.</p>
    <figure><div class="styles"><img width="1254" height="1254" src="assets/projects/apcycle/login-retro.webp" alt="Blue collage of discarded computer parts and recycling symbol"><img width="1254" height="1254" src="assets/projects/apcycle/login-airy.webp" alt="Soft blue computer illustration with sprouting plants"></div><figcaption>Two visual directions from the prototype’s sign-in page.</figcaption></figure>
    <h3>Before a device changes hands</h3>
    <p>I worked on the UI and frontend with a teammate. One detail I care about is when a warning appears. Before scanning the booth QR code, students see the non-return policy and a reminder to back up and wipe their data.</p>
    <h3>After the handover</h3>
    <p>Collectors record items, technicians assess them, and students can check their item history and rewards. The prototype uses sample data so the team can walk through each role before connecting a backend.</p>`
  },
  ride:{
    name:'APU GoRide',meta:'APU team project · Passenger module · PHP, MySQL & JavaScript',
    body:`<p>Students travelling to campus need to know whether a ride fits their route, schedule and budget. I designed and built the passenger side of our carpooling website, from the initial wireframes to the database integration.</p>
    <figure><img width="1252" height="537" src="assets/projects/apu-goride/ride-search.jpeg" alt="GoRide's search page showing the trip form beside a map of Kuala Lumpur"><figcaption>The search form and route preview share a screen.</figcaption></figure>
    <h3>Making a regular trip easier</h3>
    <p>Commuters can use a saved address for either end of the trip. For a one-off pickup, they can enter a new location without changing their usual stops.</p>
    <figure><img width="827" height="689" src="assets/projects/apu-goride/search-wireframe.jpeg" alt="Desktop ride search wireframe" style="max-width:min(100%,28rem)"><figcaption>Early wireframe for the passenger search.</figcaption></figure>
    <h3>Before requesting a seat</h3>
    <p>The passenger can check the route and estimated fare, request a seat and revisit the trip pass to see whether the driver has accepted.</p>`
  },
  sheets:{
    name:'Student record transfer',meta:'Top Scholar Education · Google Sheets',
    body:`<p>When students change classes, my Google Sheets tool matches names and emails to copy each teacher’s note to the right student.</p>
    <section class="transfer" aria-label="Try the student record transfer"></section>
    <div class="record-questions">
      <details><summary>What if two students have the same name?<svg class="i" aria-hidden="true"><use href="#plus"/></svg></summary><p>The tool checks their email addresses. If it still can’t tell them apart, it skips that record and asks staff to check it.</p></details>
      <details><summary>What if the new list already has a note?<svg class="i" aria-hidden="true"><use href="#plus"/></svg></summary><p>The tool fills empty cells by default. Any note the Wednesday teacher has already written stays in place.</p></details>
    </div>
    <p><a href="https://github.com/chow052206/Google-Sheets-Student-List-Automation" target="_blank" rel="noopener">View the Google Apps Script template on GitHub</a></p>`
  },
  grades:{
    name:'Exam Grade Calculator',meta:'Secondary school project · Python & Tkinter',
    body:`<p>I built a desktop app in secondary school to calculate grades for ten subjects. It checks each mark before calculating the average, so a typo like 850 won’t skew the result.</p>
    <form class="exam" novalidate autocomplete="off" aria-label="Try the exam grade calculator">
      <div class="exam-head"><strong>Web demo</strong><button type="button" data-sample>Load sample</button></div>
      <div class="exam-body">
        <label class="exam-name" for="exam-name">Student name <input id="exam-name" type="text" maxlength="50" value="Mei Tan" placeholder="Optional" autocomplete="off"></label>
        <div class="score-hint">Change any mark from 0 to 100, then select Calculate.</div>
        <div class="subject-fields"></div>
        <div id="grade-error" class="exam-feedback sr" role="alert"></div>
        <div class="exam-actions"><button type="submit">Calculate</button><button type="button" data-clear>Clear</button></div>
      </div>
      <div class="grade-report" aria-label="Results" role="group" tabindex="-1" hidden>
        <span class="exam-student"></span>
        <span>Average <strong class="exam-mean"></strong></span>
        <span>Overall grade <strong class="exam-overall"></strong></span>
      </div>
    </form>
    <h3>How the grades work</h3>
    <p>All ten subjects count equally. The app uses the unrounded average to assign the overall grade. These are the minimum marks for each grade in my project.</p>
    <div class="grade-bands"></div>
    <p><a href="https://github.com/chow052206/Exam-Grade-Calculator/blob/main/exam_average_calculator.py" target="_blank" rel="noopener noreferrer">View my original Python code on GitHub ↗</a></p>`
  }
};

const work = {
  enclave:{
    name:'Enclave', meta:'Sime Darby Property University Hackathon · Mobile UI & frontend',
    body:`<p>A resident spots a broken light on a walk. What do they need to capture before they leave, and how do they know someone has received the report?</p>
    <h3>From a photo to a ticket</h3>
    <p>I designed mobile screens and built React Native components for reporting issues and navigating the neighbourhood. We put the photo first so residents could capture the problem on the spot. They could then pin the location, describe the issue and review it before sending.</p>
    <figure><div><img width="488" height="1205" src="assets/projects/enclave/capture-photo.png" alt="Photo capture step"><img width="488" height="1309" src="assets/projects/enclave/issue-location.png" alt="Choose the issue location on the map"><img width="488" height="1055" src="assets/projects/enclave/report-confirmation.png" alt="Confirmation with a ticket ID and review status"></div><figcaption>Three screens from the resident flow. The confirmation includes a ticket ID for follow-up.</figcaption></figure>
    <h3>How are you getting there?</h3>
    <p>A route that works for a driver might be impossible for someone using a wheelchair. The navigation flow offers car, pedestrian and accessible (OKU) modes before starting a trip.</p>
    <figure><div><img width="488" height="1055" src="assets/projects/enclave/welcome.png" alt="Enclave welcome screen"><img class="quick-access" width="488" height="1014" src="assets/projects/enclave/dashboard.png" alt="Quick actions and recent updates on the resident dashboard"><img width="488" height="1055" src="assets/projects/enclave/navigation.png" alt="Turn guidance with an estimated arrival time"></div><figcaption>Welcome, resident dashboard and in-trip navigation. The team used Figma, Expo and TypeScript.</figcaption></figure>`
  },
  bookxcess:{
    name:'BookXcess',meta:'UI/UX case study · APU team of four · Figma',
    body:`<section class="study book-study">
    <p class="lead">How would you find a book under RM30 and add one copy to your cart?</p>
    <p>My brief covered the survey, competitor research and wireframes. Our team redesigned the journey from the homepage to the cart.</p>
    <h3><span>01 / Problem</span>Too many places to start</h3>
    <p>Promotions competed with titles on the original homepage. A reader looking for a particular book needed a clear starting point, while someone browsing still needed a way to explore.</p>
    <h3><span>02 / Research</span>What 30 respondents told us</h3>
    <p>We asked about search, price and trust. These counts show how many people selected 4 or 5 on a five-point agreement scale.</p>
    <ul class="findings">${[[23,'Found search easier than browsing categories'],[24,'Expected to filter results by price'],[27,'Trusted a clean layout more than a cluttered one']].map(([n,s])=>`<li><strong>${n} / 30</strong><span>${s}</span><i aria-hidden="true" style="--score:${n/30*100}%"></i></li>`).join('')}</ul>
    <h3><span>03 / Wireframe</span>Where should filters go?</h3>
    <figure class="scheme"><div class="layout-map" role="img" aria-label="Search across the top, filters on the left and two books with prices on the right">
      <b>Search for a book</b><span>Genre<br>Language<br>Price range</span><span><i></i>Title<br>RM 00.00</span><span><i></i>Title<br>RM 00.00</span>
    </div><figcaption>Search results wireframe reconstructed from our final Figma screen.</figcaption></figure>
    <p>Keeping filters visible costs space for book covers. We chose that trade-off so readers could adjust their budget while comparing results.</p>
    <h3><span>04 / Design decisions</span>Give search priority</h3>
    <p>We kept search at the top, reduced the competing promotions and kept categories for readers without a particular title in mind.</p>
    ${bookPair('home')}
    <p><strong>Show prices alongside covers.</strong> The filter panel groups genre, language and price. Each result keeps its title and price directly below the cover.</p>
    ${bookPair('results')}
    <p><strong>Make the last decision easier.</strong> Readers can check the price and quantity beside “Add to Cart” without scrolling past the description.</p>
    ${bookPair('detail')}
    <h3><span>05 / Outcome</span>A Figma redesign ready to test</h3>
    <p>Our team produced a set of redesigned screens covering search, filtering and purchase. To evaluate the redesign, I’d give readers the same RM30 task on both versions and compare completion, wrong turns and time taken.</p>
    <p><a href="https://drive.google.com/file/d/1jnN6EKyhIhXwj-CUdD3QJUMf5whX6wG1/view?usp=drive_link" target="_blank" rel="noopener noreferrer">View the group presentation</a></p>
    </section>`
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
    name:'APU GoRide',meta:'Passenger module · UI/UX & frontend · APU team project',
    body:`<section class="study ride-study">
    <p class="lead">A ride goes to campus at the right time. Does it pick me up nearby, and do I actually have a seat?</p>
    <p>I designed and built the passenger side of our carpooling website. I used HTML, CSS and JavaScript for the responsive interface and PHP to connect it to MySQL.</p>
    <h3><span>01 / Problem</span>Finding a ride and securing a seat</h3>
    <p>A passenger needs to check the route and fare before asking for a ride. After sending a request, they still need to know whether the driver has accepted it.</p>
    <h3><span>02 / Research</span>Two pickup scenarios</h3>
    <p>I compared two tasks in the project requirements and passenger flow. For a daily commute, typing the same address every morning adds work. For a one-off pickup, changing a saved address creates work for tomorrow.</p>
    <p>I put <strong>Saved Location</strong> and <strong>Enter Manually</strong> at both ends of the journey. A passenger can change just the pickup and keep their usual destination.</p>
    <h3><span>03 / Wireframes</span>What belongs on each screen?</h3>
    <div class="book-pair ride-pair">${thumb('passenger',0)}${thumb('passenger',1)}</div>
    <p>The search form asks for stops, date and time. The details screen adds the driver, available seats and fare. On mobile, the map and details stack so the form stays readable.</p>
    <h3><span>04 / Design decisions</span>Turn a map placeholder into a route</h3>
    <p>A map centred on the city still leaves the passenger guessing. I used JavaScript to send both stops to OSRM, then drew the route in Leaflet and fitted the map to the whole journey.</p>
    <div class="book-pair live-view">${thumb('passenger',2)}</div>
    <h3><span>05 / Outcome</span>One ride, independent requests</h3>
    <p>Our first database design linked a ride to one passenger. We moved requests into their own table. Now each passenger can see a pending request, cancel it or view a trip pass after the driver accepts.</p>
    <section class="seat-test" aria-label="Ride request demo">
    <div class="seat-top"><strong>Try the request flow</strong><button type="button" data-reset-ride>Reset</button></div>
    <p>Sample trip to APU · Two passengers have requested seats. Cancel Mei’s request, then check Adam’s status.</p>
    <div class="rider"><b>Mei</b><span data-state>Pending</span><button type="button" data-change="Cancelled">Cancel request</button></div>
    <div class="rider"><b>Adam</b><span data-state>Pending</span><button type="button" data-change="Accepted">Driver accepts</button></div>
    <p class="demo-note" role="status">Both passengers are waiting for the driver.</p>
    </section>
    <p><strong>What I’d test next</strong> · I’d ask a student to request a seat and explain whether they can board yet. If they mistake “Pending” for a booking, I’d try “Waiting for driver approval”.</p>
    </section>`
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

// An illustrative, in-memory version of two independent passenger requests.
document.addEventListener('click',event=>{
  const button=event.target.closest('.seat-test button');
  if(!button)return;
  const demo=button.closest('.seat-test');
  const [mei,adam]=demo.querySelectorAll('[data-state]');
  if(button.hasAttribute('data-reset-ride')){
    mei.textContent=adam.textContent='Pending';
    demo.querySelectorAll('[data-change]').forEach(b=>b.disabled=false);
  }else{
    button.closest('.rider').querySelector('[data-state]').textContent=button.dataset.change;
    button.disabled=true;
  }
  const cancelled=mei.textContent==='Cancelled', accepted=adam.textContent==='Accepted';
  demo.querySelector('[role=status]').textContent=cancelled
   ? 'Mei cancelled her request. '+(accepted?'Adam’s trip pass is available.':'Adam is still waiting for the driver.')
   : accepted?'Adam’s trip pass is available. Mei is still waiting for the driver.':'Both passengers are waiting for the driver.';
});

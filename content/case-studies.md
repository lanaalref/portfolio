## About

I work between business teams and the technical side, turning what people need into data solutions they actually use. Now I'm building AI tools to solve problems of my own. I'm based in New York, studied Informatics and Data Science at UMass Amherst, and completed MIT's Applied AI and Data Science certificate program.

Outside work:

- I've played football since I was a kid, including a stint on my country's under-16 national team.
- I keep a running list of NYC restaurants and bars I want to try, which is how NYC Spots started.

## What I do

| Area | What it means |
| --- | --- |
| **AI workflows** | I build AI workflows that turn messy inputs, like videos, PDFs and filings, into clean data people can use. |
| **Dashboards and data models** | I design the data models and dashboards that underwriters and leadership use to make decisions. |
| **Bridging business and tech** | I sit with the business to understand what they actually need, then translate it into something engineers can build. |
| **Testing AI** | AI is only useful if it's right. I test outputs by hand and measure accuracy before I trust them. |
| **Data quality** | I find the gaps and inconsistencies in data before they ever reach a report. |
| **Building products** | I like turning a problem I have into a product: scoping a small first version, shipping it, and improving it from real testing. |


## Experience

**AXA XL** · Associate Specialist, BI Solution Design and Transformation · New York

I lead reporting projects end to end for underwriting and claims teams, from the first conversation with the business to the finished product. I gather requirements, design the data model with data engineers, find and fix data quality issues, and build the dashboards people use to make decisions. I'm the main point of contact for business stakeholders, and I translate what they need into something the technical teams can build.

- Led a year-long project that automated how underwriters take in and check contractor data, which had been done by hand in differently formatted files. It's projected to save underwriters more than 20% of their time and earned me a company award.
- Won over skeptical stakeholders by building a full mockup of the solution before any code was written, and presented it to senior leadership.
- Did prompt engineering and testing on an AI tool that answers underwriters' policy questions.
- Mentor the New York graduate trainees in AXA XL's rotational program, which I completed across Data Science & AI, Data Governance, Data Engineering and BI.

**Deloitte** · Data Analytics Intern · Summer 2022

Built a data-quality dashboard tracking how complete and accurate a health-sector client's submitted documents were.


## Committee Rehearsal Tool

**Upload a document, state the decision, and watch an AI committee vote and raise concerns before the real meeting.**

Know what the room will say before you walk in.

![Setup: the document and the decision the committee will vote on](images/committee-setup.png)

### The problem

At work I write and review requirements documents. Decisions about them get made in meetings, and each team reads the same document differently. People often walk in without knowing what the objections will be.

### How it works

- **Pick the committee:** an agent chooses members that fit the document's field, like a product manager, an engineer and a compliance officer for a payments project.
- **Everyone reads at once:** each member reads the document in parallel and gives a vote, their concerns and the conditions for their support.
- **Debate:** two members on opposite sides argue it out.
- **Decision:** a chair announces the likely outcome.

![The board picked for a payments document, with each member's role and stake](images/committee-board.png)

It plays back as an animated meeting with voices. As each member speaks, the sentence they're reacting to is highlighted in the document. You can pause, go back and revisit what anyone said.

![The integration engineer objects, and the sentence she's reacting to is highlighted](images/committee-meeting.png)

![The product manager casts the first vote](images/committee-vote.png)

At the end you get the likely outcome and a short list of what to fix before the real meeting, each with an owner and the members who raised it.

![Likely outcome: defer, with one conditional yes and four no votes](images/committee-summary.png)

![What to fix before the meeting, with an owner for each item](images/committee-fixes.png)

### What I tested and what changed

I wrote four realistic business documents and planted issues in each one, then kept an answer key so I could score what the tool found.

The result surprised me: a single AI reviewer caught as many issues as the full multi-agent board, at about a third of the cost.

So I changed what the tool is for. Instead of hunting for errors, it shows how a room is likely to vote and why. That's where several perspectives add real value: one reviewer can find a gap, but it can't tell you that compliance and engineering will object for different reasons.

### Making it trustworthy and affordable

- **Every concern quotes the document.** Each one must quote the exact sentence it refers to, and code checks that the quote is really there.
- **Votes must match the reasoning.** An AI check catches a member who votes yes while listing reasons to say no.
- **Lower cost.** Prompt caching cut the cost of a run by about 40%.

### Design

The look is editorial, like a marked-up document: serif type, highlighted sentences and stamped votes. Each member is a drawn character with a natural voice, and a side panel lets you open any member to see their vote, what they said and the sentences they flagged.

![Revisiting what a member said: their vote, their words and the sentences they flagged](images/committee-panel.png)

### What's next

- Let anyone upload their own document using their own API key.

### Links

- Live demo: [brd-review-board.vercel.app](https://brd-review-board.vercel.app)

Built with Python, the Claude API, multi-agent orchestration, React, TypeScript and Vercel.

## Credential Rot

**An AI study app that turns course material into quizzes and job-specific practice tasks, then brings them back on a schedule so the learning sticks.**

Certificates don't expire. Your memory does.

### The problem

People finish courses and certificates, then lose most of what they learned. Most study tools quiz you on facts. Very few help you practice applying the material to the job you actually do.

### What it does

- **Upload anything you studied:** a PDF, a web page or a YouTube lecture.
- **Get questions written from that material:** multiple choice, short answer and practice tasks set in your own field and role.
- **Get graded with feedback:** answers are judged on whether you understood the idea, not on whether you used the right technical terms.
- **Review over time:** each lecture has its own section, and questions come back after 1, 3, 7 and 14 days.

![Credential Rot home screen: add a web page, YouTube link or PDF](images/credential-rot-home.png)

![A short-answer question generated from an economics chapter](images/credential-rot-question.png)

![Partly correct feedback: credit for the right factor, and the chapter's actual answer for the wrong one](images/credential-rot-feedback.png)

![Stats page: due today, accuracy and reviews by source](images/credential-rot-stats.png)

### How it works

The app cleans the uploaded text, finds the main topics, writes questions tied to an exact quote from the source, checks their quality, grades answers and schedules reviews.

Built with Python, FastAPI, SQLite, the Claude API and plain HTML/CSS/JS. I built it with Claude Code as my coding partner.

### How I tested it

I rated 45 generated questions by hand for accuracy, usefulness and whether they stuck to the source, and tested the grader with 10 answers I wrote myself. Testing turned up real problems:

- About 79% of the text pulled from my slide PDFs was hidden formula code, not readable content.
- The AI sometimes stated facts that weren't in the course material.
- Wrong answers in multiple-choice questions had giveaway patterns.
- Some practice scenarios revealed the answer.

I fixed these by checking every question against an exact quote from the source, cleaning the extracted text, adding question-quality rules and improving the grader. Then I tested again:

| Measure | Round 1 | Round 2 |
| --- | --- | --- |
| Questions both accurate and useful | 80% | 93% |
| Questions with made-up facts | 2 | 0 |

### Key decisions

- **Grade understanding, not vocabulary.** A correct idea in plain words should pass.
- **Check in code, not just in the prompt.** When the AI sometimes ignored a rule, I added a code check and a retry rather than a longer instruction.
- **Don't force a task on every topic.** Short, descriptive topics get questions only, not an artificial job scenario.
- **Apply, don't memorize.** Questions test using a formula, not reciting it.
- **One lecture at a time.** Reviews stay grouped by source instead of mixing everything together.

### What's next

- Read image-heavy slides with vision.
- Remove the remaining multiple-choice giveaways and scenarios that reveal answers.
- Support more than one user.

### Links

- Code: [github.com/lanaalref/credential-rot](https://github.com/lanaalref/credential-rot)
- Demo video: [Loom walkthrough](https://www.loom.com/share/5ed559974464466bb868493b88960751)

## NYC Spots

**A monthly AI workflow that turns the NYC bars and restaurants I save on TikTok into pins on a Google map.**

### The problem

I save restaurants and bars on TikTok all the time, then never find them again when I'm deciding where to go. Saves live in a feed, not on a map. Apps exist for this, but they keep your places in their own app instead of Google Maps.

### What it does

Once a month I download my TikTok data and run one command. The script:

1. Reads every saved video's caption, creator and location tag.
2. Has Claude decide whether each video is about a food or drink place in NYC, and pull out the name, neighborhood, type and vibe.
3. Looks each place up on Google to get the exact address and map link, and checks it's actually in NYC.
4. Writes a file I import into Google My Maps, plus a short list of videos I should check by hand.

It remembers what it has already processed, so each month it only reads new videos and never creates duplicate pins.

### Results

The first full run read 270 saved videos and put **88 NYC spots** on my map. It flagged 44 videos for a manual look, mostly ones where the creator says the name out loud but never writes it.

![The NYC To Try map in Google My Maps: 88 spots, colored by type](images/nyc-spots-map.png)

### What broke and how I fixed it

- **Every caption came back blank.** My export's links didn't include the creator's username, so TikTok's embed service answered without the caption. I wrote small test scripts to compare six ways of reading a video, then switched to the video page itself, which also gives the location tag.
- **A theater ended up on the map.** I limited the AI to a fixed list of food and drink types and added a code check that drops anything else.
- **The run crashed on one malformed AI answer.** I switched to tool use, so Claude fills in a fixed form instead of writing free text. Any batch that still fails is split in half and retried instead of stopping the run.

### Built with

Python, the Claude API (Haiku with tool use), the Google Places API and Google My Maps. Built with Claude as my coding partner.

### What's next

- Add Instagram saves.
- Catch names that are only spoken in the video, using audio transcription.
- Run automatically each month.

### Links

- Code: [github.com/lanaalref/nyc-spots](https://github.com/lanaalref/nyc-spots)

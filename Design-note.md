# All work · Design decisions

At 10 am, a producer needs to decide what to tackle first. The original list gave equal space to nine columns and mixed finished work with active jobs. I organised the screen around three questions.

### What is already late?

The Overdue card shows the number of unfinished tasks past their deadline. Selecting it narrows the list to those tasks. Each late row shows both the deadline and the number of days late, so the producer can tell how far behind a job is without calculating dates or relying on colour.

### What needs to go out today?

Due today shows unfinished work due on the date supplied in the data. The default order puts unfinished jobs first, with the oldest deadlines at the top. For jobs due on the same day, urgent work comes first. A separate priority sort helps when an urgent request changes the plan.

### What is blocked, and who can follow up?

The Blocked card brings those jobs together regardless of deadline. Owner initials stay beside each job, with names available on hover. Phones show names directly. Searching for a name finds every task that person shares.

### What changed and why

I kept the cream palette, original fonts, sidebar and nine desktop columns so existing users can find familiar fields. Production and client links now filter real tasks. I left out Admin and Hiring because the starter has no screens for them. IDs distinguish jobs with identical titles. On phones, the same information stacks vertically so the deadline stays beside the title. On longer lists, desktop column headings stay visible while scrolling.

### AI use

I used ChatGPT to analyse the starter data, plan the layout, generate the React and CSS implementation, test the dashboard in Chromium and draft this note.

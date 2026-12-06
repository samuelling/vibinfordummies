# vibin’ for dummies: every prompt, in order

Things to say to Claude, from https://linglab.org/vibinfordummies/. Fill in anything in [brackets].
Each block is one message. Send it, look at what comes back, then go on.


## The short way

> Read https://linglab.org/vibinfordummies/VIBIN.md and be my guide through it. I’m new to this and I’m not a programmer. Start at step 2, go one step at a time, and wait for me before moving on.


## Step 2: a first toy

> Make me a single web page called blob.html: a blue jelly blob with googly eyes that follow my mouse. It wobbles when I poke it and makes a squeaky noise. Add sliders for wobble, number of eyes, size and squeak pitch. No libraries, just the one file. Then open it in my browser.


## Step 2: change it

> Give it a little hat. When I poke it three times fast, the hat flies off.

> Make it get sleepy if I leave it alone, and snore. Waking it up should startle it.

> Let me drag it around, and make it splat against the edges.


## Step 3: the loop

> Explain what you just built like I’m twelve. Which file does what?

> Before you build anything, tell me your plan in five lines and wait for my OK.

> That’s not right. Here’s what I see: [describe it, or paste the error]. What are the likely causes? Check them before changing anything.


## Step 4: set up git

> I’ve never used git. Set it up for this folder: check that git is installed (help me install it if it isn’t), set my name and email, and save a first checkpoint. Tell me in one sentence what each thing you do is for.


## Step 4: everyday git

> Save a checkpoint.

> What’s changed since the last checkpoint?

> I don’t like where this went. Take me back to the last checkpoint.

> Show me the history as a short list.


## Step 5: put it online

> I have a GitHub account, username [yours]. Connect this computer to it: install the GitHub command-line tool (gh) if it’s missing and walk me through signing in. I’ll do the browser part myself. Then make a new public repo called blob from this folder, push it, and turn on GitHub Pages so I get a link I can send to someone. Rename blob.html to index.html if the link needs that.


## Step 6: practice notes

> Download https://linglab.org/vibinfordummies/kit/trip-notes.txt into this folder and call it notes.txt.


## Step 6: read the notes

> Read notes.txt. Don’t change it. Tell me what you understand: the dates, the places, the money, and anything that’s unclear, missing or contradicts itself. Then stop.


## Step 6: the dashboard

> Make me a dashboard page from notes.txt: a day-by-day timeline, a map link for each place, a running budget, a packing checklist that remembers what I’ve ticked, and a list of things still to book. Make it look good on my phone. Keep notes.txt as the source: when I edit my notes and say “update the dashboard”, it should change to match.


## Step 6: make it yours

> Add a countdown to the day we leave, and a weather link for each city.

> Give each day a rainy-day backup, and let me swap it in with one tap.

> Let the kids vote on dinner each night. Show the results as a silly bar chart.


## Step 7: look first

> There are files in stuff/. Don’t change them. Tell me what’s there: what kind of files, how many, and anything interesting you notice. Then suggest three things we could make from them, one useful, one fun, one strange.


## Step 7: ideas

> Turn these drawings into a flipbook page I can swipe through, with a page-turn sound.

> Make a chart of my running log from this spreadsheet. Mark my best week and my worst.

> Make a recipe box from these recipes: search, a “what can I make with eggs and spinach” button, and a shopping list.

> Make a chore wheel for the kids from this list. Spin it, it lands, it plays a fanfare.


## Step 8: not a millionaire

> I want to make a million dollars with an app. Talk me out of it in three sentences. Then ask me three questions about my life and help me make something only I would make.


## Step 8: weird

> Make a page where everything I type gets read aloud by a very dramatic narrator, with thunder when I use a capital letter.

> Make a pond on my phone screen. Tilting the phone sloshes the water, and the fish get seasick if I overdo it.

> Make a museum of ordinary objects: a gallery of fork, sock, paperclip, each with a pompous label and an audio guide.

> Make a fake weather forecast for my living room, updated every minute, with a very serious presenter.

> Turn my keyboard into an instrument. Every key is a note, and the space bar is a cowbell.


## Step 8: your own look

> Before you build, ask me five questions about how this should look and feel. Then make three very different looks on one page, side by side, and let me pick.

> Make it look like this photo: [paste a picture of a seed packet, an old game cabinet, your kid’s drawing]. Match its colours, its lettering and its texture. Nothing sleek.

> This looks like every other website. List the generic parts, then replace each one with something stranger that belongs to this idea.

> Save the look we landed on in CLAUDE.md: colours, fonts, textures, and what to avoid, so the next thing I make can start from it.


## Step 9: phones

> Make this work well on a phone: touch instead of mouse, buttons big enough for thumbs, nothing cut off, and fast to load. Then tell me what you changed.


## Step 9: review

> Review this project like a picky stranger seeing it for the first time. What’s confusing, what’s broken, what’s slow, and what would make someone close the tab? List the problems first, then fix the top three.


## Step 9: polish

> Give this a name, a little icon for the browser tab, and a title screen that tells people what to do in one line.

> Add a small “about” corner: who made it, how (me, with Claude), and the date.


## Step 10: the blurb

> Help me write a submission for megaZINE about this project: a title, two or three sentences on what it is and why it’s strange, and how it was made (by me, with Claude). Keep it plain and a bit dry. Don’t name any brands, games or characters it reminds you of.


## More than one: a shared list

> I want a shared list my friends can add to without making accounts: [what goes on it]. Keep the page on GitHub Pages. Set up a small Cloudflare Worker with a database to keep the list, and walk me through signing in to Cloudflare; I’ll do the browser part. Before you build anything, ask me who can add, who can delete, and what stops strangers filling it with junk.


## More than one: extras

> Add a “download the list” button, so I can save a copy of everything now and then.

> Show who added each thing and when, using the name they type in.

> Make it live: when someone adds a thing, it appears on everyone’s screen without reloading.


## Onto an iPhone: home screen

> Make this page work well as a home-screen app on an iPhone: its own icon and name, full screen with no browser bars, and still working with no signal. Then tell me how to add it to my home screen.


## Onto an iPhone: a real app

> Turn this page into a real iPhone app in SwiftUI, in a new folder next to this one. Keep the look and the feel. Build it for the iPhone simulator and show me screenshots. Then tell me exactly what to click in Xcode to put it on my own phone, and I’ll do the clicking.


## Onto an iPhone: TestFlight

> Get this app ready for TestFlight: an app icon, a version number, and a short description of what to test. Then walk me through App Store Connect one screen at a time. I’ll do the sign-ins and the agreements.


## Onto an iPhone: the listing

> Draft my App Store listing: the name, a two-line description, five screenshots from the simulator, and a plain privacy policy that says exactly what this app keeps. Tell me which boxes they go in.


## Onto an iPhone: rejected

> Apple rejected the app. Here’s their message: [paste it]. What do they want, and what’s the smallest change that fixes it?


## No black boxes

> Walk me through blob.html a few lines at a time. For each part: what it does, in plain words.

> Add comments to every part of this file, in plain words, so I can open it and follow along without you.

> Show me the one number in this file I could change to make the biggest difference, and let me try changing it myself.

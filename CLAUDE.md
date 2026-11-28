# vibinfordummies: notes for Claude working on this repo

This repo is the vibin’ for dummies website: a beginner's guide to making things with Claude, for people who aren't programmers. It grew out of samuelling/vibin (the version for scientists). (To lead a person through the guide, read `VIBIN.md` instead.)

- **The website is this repo on GitHub Pages**, from `main`, root: https://linglab.org/vibinfordummies/. One page, `index.html`, with `site/site.css` and `site/site.js`. No build step, no libraries. `.nojekyll` is there so `VIBIN.md` and the kit are served as plain text: keep it.
- **Three things say the same route and must stay in step:** `index.html` (for people), `VIBIN.md` (for a reader's Claude), and `kit/` (the files both point at). A change to a step goes into all three in the same commit.
- **Two files are generated.** After any change to `index.html`, `VIBIN.md` or `kit/`, run `python3 tools/make_kit.py` and commit `kit/PROMPTS.md` and `vibin-kit.zip` with it. Prompts are picked up from elements with a `data-title`.
- **`kit/first-toy.html` is embedded live in step 2.** Test it by mouse and by touch after any change.
- **Readers are not programmers.** Plain, short, present tense. One new word at a time, each with an everyday comparison. No step may assume something an earlier step didn't give them. Other people's names stay off the page. The practice trip notes are fictional and say so.
- **No borrowed IP.** No other people's characters, mascots, logos, songs or photos in examples, prompts or the toy. This matches megaZINE's house rule. One editor-approved exception: the step 8 jab at cloning games names Zelda, Elden Ring and Steam on purpose (Sam, Nov 28).
- **Don't state Claude product details or prices from memory.** Check https://code.claude.com/docs and https://claude.com/pricing before changing install steps, menu names or plan names.
- Look: megaZINE's family, its own pair. Grape and highlighter lime on warm paper, Big Shoulders Display capitals, Courier Prime labels. Keep text on lime dark in both themes.

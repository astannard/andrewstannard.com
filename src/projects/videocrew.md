---
title: VideoCrew
order: 2
status: Building
art: "gen:2"
link: https://videocrew.app/
summary: I built the video app I wanted. Short directed shots, a teleprompter that guides every transition, and an edit that happens with one tap. Launching on Android and Wear OS.
facts: { What: "Android + Wear OS app", For: "Solo creators, teachers, small businesses", Price: "Free, Pro $49.99/yr", AI: "Script Studio, on-device or cloud" }
cover: /assets/img/projects/videocrew-home.jpg
shots:
  - { src: /assets/img/projects/videocrew-script.jpg, caption: "AI Script Studio turns a topic and rough bullets into numbered, timed shots." }
---

VideoCrew is a film crew for one. You give it a topic and a few rough bullet points, and it writes a multi-shot script. You film each shot on a built-in teleprompter that tells you when to start, what to say and when to stop. Then it assembles the good takes, trims the silences, matches the colour and sound, adds captions and exports a vertical 1080×1920 video, all on the phone.

There's a Wear OS companion too. Your watch becomes the remote, with a live viewfinder, a countdown and keep-or-redo buttons, so you can film yourself without walking back to the phone every take.

## Why it exists

I built VideoCrew for me. I wanted to make short videos on my own, and every app I tried fell short in the same places.

- **Nothing broke a video into shots.** Teleprompter apps gave me one long scroll of text and expected one long take. That's not how good short video is made. It's made of short shots, each with one job.
- **Nothing told me how to move between shots.** I wanted direction while I was filming: where to look as a shot starts, when to gesture, how to hold the end so the next shot cuts in cleanly. That's what turns a string of clips into something that flows.
- **Editing was a massive job.** Film twenty takes and you've bought yourself an evening on a timeline, trimming, ordering and stitching. That's the point where I'd give up.

So VideoCrew is built around one idea: **the edit should be a button.** If the app wrote the script, it already knows the shots, their order, their timing and how each one should start and end. So it can put the video together for you.

## Built for short attention spans

People decide in a second or two whether to keep watching, and a single static talking head loses them fast. VideoCrew is designed from the ground up for that.

In Pro mode, the AI writes the script as **short, automated shots**, each just a line or two long, with an opening hook to stop the scroll. Every shot carries its own direction: a START cue for how to come in, CUE prompts in the middle, an END hold so the cut lands, and a zoom level so the framing changes from shot to shot. You film them one at a time on the teleprompter, only ever looking at the shot in front of you.

The result has the pace short-form viewers expect, with a fresh shot every few seconds, but you don't have to plan or edit that pace by hand. The structure comes from the script, so the creator gets the rhythm of a cut-heavy edit with the effort of reading a few lines.

## Where the AI fits

The AI's job is the script, because that's the bit people stare at a blank page over. **Script Studio** turns a topic and bullets into numbered shots with timings and camera directions, paced at about 150 words a minute so it fits the length you asked for. Pro adds script voices, rewrites and opening hooks.

The interesting decision was how to run the AI. VideoCrew gives you four choices:

- **Managed cloud AI**, included with Pro (200 scripts a month).
- **Your own Gemini key**, if you'd rather pay Google directly.
- **Gemini Nano, on the device**, on phones that support it. Nothing leaves the phone.
- **An offline director with no AI at all**, which still structures your shots.

## The calls that mattered

**AI is optional, filming is not.** The free tier includes filming, editing and captions with no limit, plus five AI scripts to try. The core value works without a model, so the app never breaks because a model is down or a quota ran out.

**Let people choose where their words go.** Teachers and coaches are often filming things they'd rather not send to a cloud. On-device Gemini Nano and bring-your-own-key exist for them.

**Phone first, laptop never.** Every feature had to pass one test: can you finish the video without opening a computer? If not, it didn't ship.

**Android first.** It's where on-device AI and the watch remote were possible soonest. The Android and Wear OS apps come first, with iPhone and Apple Watch versions to follow.

## Where it's at

The mobile apps aren't in the stores yet. The site is up at [videocrew.app](https://videocrew.app/) and the Android and Wear OS apps are getting ready for launch.

// EDIT ME: all the words are here
window.CONFIG = {
  day: 29, month: 12,
  // Put mp3 files in the "songs" folder with exactly these names
  songs: {
    cinema: { title: "", file: "songs/cinema.mp3" },
    carpet: { title: "", file: "songs/carpet.mp3" },
    cake: { title: "", file: "songs/cake.mp3" },
    flowers: { title: "", file: "songs/flowers.mp3" },
    gallery: { title: "", file: "songs/gallery.mp3" },
    garage: { title: "", file: "songs/garage.mp3" },
    drive: { title: "", file: "songs/drive.mp3" },
    // the aarti scene is exactly as long as this song. from and to are seconds, if only a part should play
    aarti: { title: "", file: "songs/aarti.mp3", once: true },
    buildup: { title: "", file: "songs/buildup.mp3" },
    concert: { title: "", file: "songs/concert.mp3" },
    letter: { title: "", file: "songs/letter.mp3" },
    credits: { title: "", file: "songs/credits.mp3" },
  },
  ask: "Enter the password to watch the movie",
  wrong: [ "Actuaries are supposed to be good with numbers.", "Again? And they trust you with insurance?" ],
  // after 3 wrong tries Alexandra helps
  help: [ { t: "Okay, small help. Which day do you get cake?", v: "voice/s1-help.mp3" }, { t: "Just the day and the month. No spaces.", v: "voice/s1-help2.mp3" } ],
  hello: [
    { t: "Hi Hetvi. Alexandra here.",                    v: "voice/s1-1.mp3" },
    { t: "I heard you don’t watch movies.",              v: "voice/s1-2.mp3" },
    { t: "Not even the classics. I’m a little hurt.",    v: "voice/s1-3.mp3" },
    { t: "So sit. Today I’m showing you one.",           v: "voice/s1-4.mp3" },
    { t: "Don’t worry, you’ll like the actress.",        v: "voice/s1-5.mp3" }
  ],
  movie: {
    carpet: [ { t: "Nice entry!", v: "voice/a2-1.mp3" }, { t: "But first, we need to talk about your studies.", v: "voice/a2-2.mp3" } ],
    cakeNight: [ { t: "See? Always studying.", v: "voice/a3-1.mp3" }, { t: "Not today.", v: "voice/a3-2.mp3" } ],
    surprise: "Surprise!\nHappy Birthday, Hetvi!",
    blow: "Tap to blow the candles",
    board: ["Present value of Hetvi", "= Priceless", "P(clearing in April) = 1"],
    cakeBoard: [ { t: "I didn’t understand this.", v: "voice/a3-3.mp3" }, { t: "But Max says it’s correct.", v: "voice/a3-4.mp3" } ],
    touch: "Touch the flower", move: "Move your finger, make them grow", touchFace: "Touch the flowers",
    flowers: [ { t: "Some people get flowers.", v: "voice/a4-1.mp3" }, { t: "You became them.", v: "voice/a4-2.mp3" } ],
    birthday: "Happy Birthday,\nHetvi",
    gallery: [ { t: "People ask me where I get my style from.", v: "voice/a5-1.mp3" }, { t: "From here. From you.", v: "voice/a5-2.mp3" }, { t: "Come, sit. I made something for you.", v: "voice/a5-3.mp3" } ],
    photos: 9,
    alike: [ { t: "Now tell me, don’t we look alike?", v: "voice/a5-4.mp3" }, { t: "I knew it!", v: "voice/a5-5.mp3" } ],
    alikeButtons: ["Yes", "Obviously yes"], choose: "Choose one",
    max: [ { t: "Hi Hetvi, Max Venkatesh. Wear the helmet, get inside and drive.", v: "voice/m6-1.mp3" },
           { t: "Last year I was 104 points behind. I lost by just 2 points.", v: "voice/m6-2.mp3" },
           { t: "This year I was far behind again. I still won 5 races and finished 2nd.", v: "voice/m6-3.mp3" },
           { t: "I didn’t stop. You also don’t stop.", v: "voice/m6-4.mp3" },
           { t: "Last attempt didn’t happen. It’s okay.", v: "voice/m6-5.mp3" },
           { t: "This April, you will clear it.", v: "voice/m6-6.mp3" } ],
    start: "Start the engine", hold: "Hold the screen to drive", keep: "Keep holding", finish: "Finish!",
    guj: "Thai j jase clear.",
    accident: [ { t: "First the scooter. Now the car.", v: "voice/a7-1.mp3" }, { t: "Accidents are just not staying away from you.", v: "voice/a7-4.mp3" }, { t: "Bas, now take a break.", v: "voice/a7-2.mp3" } ],
    havan: "Havan karavi le kai.",
    aartiSeconds: 60, aartiRound: 4.6, // length without a song, and seconds for one round of the thali
    safe: "Plssssss Stay safe. Always.",
    concert: [ { t: "Hetvi, now the real surprise.", v: "voice/a8-1.mp3" }, { t: "Your wish is now fulfilled.", v: "voice/a8-2.mp3" }, { t: "4 tickets. All yours. Go enjoy with your family.", v: "voice/a8-3.mp3" } ],
    build: ["You love concerts.", "But every time, you miss them.", "And you had one wish."],
    artist: ["Arijit Singh", "Live"],
    led: ["This is not a joke.", "You are going."], seeSeat: "Tap the big screen",
    seat: ["Block K", "Bay 3. That’s you."], view: "This is your view.",
    ticket: { top: "India Tour 2027", artist: "Arijit Singh", date: "Sunday, 24 January 2027", place: "Narendra Modi Stadium, Ahmedabad", row: [["Block", "K"], ["Bay", "3"]] },
    letterSay: [ { t: "One last thing.", v: "voice/a9-1.mp3" }, { t: "Read this slowly.", v: "voice/a9-2.mp3" } ], openLetter: "Tap the letter", scroll: "Scroll down to read", closeLetter: "Close the letter",
    letter: [
      "So.... Hi,",
      "I tried my best to make this as special as possible for you. You might've not liked this or maybe this was a bit childish or maybe a bit girly (unlike you, but just like me); but this is what 2 days of prompting claude gives you.",
      "Tbh I would've never imagined that I would be able to talk to you or speak to you this freely as I do now. (Still this date, I feel shivers talking to you, but definitely the nerves are settling slowly).",
      "This year has not been easy for you. Settling into a completely new City, that too in another state & culture takes a lot of strength and courage for a girl like you who is always homesick. Now is the time for you to dream and build the life which you always dreamed of. Don't stop and let anyone stop you in doing so. Fs you are going to achieve everything you wanted to achieve and you deserve that, just give yourself some time in doing so.",
      "I make fun of you for studying so much, but honestly I respect it a lot. Not lying, I've never seen someone sooooo focused about their exams and hats off to you for balancing out your studies, job and social life.  But pleaseeeeee do take some time off this hectic schedule and give yourselves some time to enjoy and relax.",
      "In this upcoming year, plssssss watch loads of movies, sleep as if someone is coming for your record, build strength and agility so that you can claim \"Best Pickleball player in the building\" title. And yes pls start following any 1 sport.",
      "Just wishing you loadssssss of happiness in this upcoming year. Stay healthy, and plssss be safe from these accidents.",
      "Best wishes\n(Your Sport-o-holic & injury-prone Friend)"
    ],
    credits: [ ["Birthday girl", "Hetvi"], ["Host and influencer", "Alexandra"], ["Motivator", "Max Venkatesh"], ["Special guest", "Arijit Singh"], ["Blessings", "Bhagwan"] ],
    wait: [ { t: "Wait, wait. One more thing.", v: "voice/a10-1.mp3" } ], box: "Tap the box",
    gift: [ { t: "I know, you said never again.", v: "voice/a10-2.mp3" }, { t: "But birthdays don’t count.", v: "voice/a10-3.mp3" }, { t: "Keep an eye on your door.", v: "voice/a10-4.mp3" } ],
    next: "Next", last: "Happy Birthday,\nHetvi", again: "Watch it again"
  }
};
// VOICES (made by voices_in.py)
Object.assign(window.CONFIG, {"hello": [[{"t": "Hi Hetvi. Alexandra here.", "v": "voice/n-s1a.mp3", "at": 0.09}], [{"t": "So, I heard you don’t watch movies.", "v": "voice/n-s1b.mp3", "at": 0.11}, {"t": "Not even the classics?", "v": "voice/n-s1b.mp3", "at": 3.35}], null, [{"t": "Okay, sit. Today I’m showing you one.", "v": "voice/n-s1c.mp3", "at": 0.12}, {"t": "And don’t worry, you’ll like the actress.", "v": "voice/n-s1c.mp3", "at": 4.49}], null], "help": [[{"t": "Okay, small help. Which day do you get cake?", "v": "voice/n-s1h.mp3", "at": 0.12}, {"t": "Just the day and the month. No spaces.", "v": "voice/n-s1h.mp3", "at": 4.83}]]});
Object.assign(window.CONFIG.movie, {"carpet": [{"t": "Nice entry!", "v": "voice/n-a2.mp3", "at": 0.11}, {"t": "But first, we need to talk about your studies.", "v": "voice/n-a2.mp3", "at": 2.52}], "cakeNight": [{"t": "See? Always studying.", "v": "voice/n-a3.mp3", "at": 0.1}, {"t": "Not today.", "v": "voice/n-a3.mp3", "at": 3.01}], "cakeBoard": [{"t": "I didn’t understand this.", "v": "voice/n-a3b.mp3", "at": 0.12}, {"t": "But Max says it’s correct.", "v": "voice/n-a3b.mp3", "at": 3.4}], "flowers": [{"t": "Some people get flowers.", "v": "voice/n-a4.mp3", "at": 0.11}, {"t": "You became them.", "v": "voice/n-a4.mp3", "at": 3.41}], "gallery": [{"t": "People ask me where I get my style from.", "v": "voice/n-a5.mp3", "at": 0.12}, {"t": "From here. From you.", "v": "voice/n-a5.mp3", "at": 4.52}, {"t": "Come, sit. I made something for you.", "v": "voice/n-a5.mp3", "at": 7.56}], "accident": [{"t": "First the scooter. Now the car.", "v": "voice/n-a7.mp3", "at": 0.13}, {"t": "Accidents are just not staying away from you.", "v": "voice/n-a7.mp3", "at": 3.59}, {"t": "Bas, now take a break.", "v": "voice/n-a7.mp3", "at": 8.14}], "letterSay": [{"t": "One last thing.", "v": "voice/n-a9.mp3", "at": 0.11}, {"t": "Read this slowly.", "v": "voice/n-a9.mp3", "at": 2.08}], "wait": [{"t": "Wait, wait. One more thing.", "v": "voice/n-a10a.mp3", "at": 0.11}], "gift": [{"t": "I know, you said never again.", "v": "voice/n-a10b.mp3", "at": 0.07}, {"t": "But birthdays don’t count.", "v": "voice/n-a10b.mp3", "at": 2.7}, {"t": "So keep an eye on your door.", "v": "voice/n-a10b.mp3", "at": 4.68}], "alike": [{"t": "Now tell me, don’t we look alike?", "v": "voice/n-a5q.mp3", "at": 0.11}, [{"t": "I knew it!", "v": "voice/n-a5y.mp3", "at": 0.09}]], "max": [[{"t": "Hi Hetvi, Max Venkatesh.", "v": "voice/n-m6a.mp3", "at": 0.08}, {"t": "Wear the helmet, get inside and drive.", "v": "voice/n-m6a.mp3", "at": 3.06}], [{"t": "Last year I was 104 points behind.", "v": "voice/n-m6b.mp3", "at": 0.11}, {"t": "I lost by just 2 points.", "v": "voice/n-m6b.mp3", "at": 6.62}], [{"t": "This year I was far behind again.", "v": "voice/n-m6c.mp3", "at": 0.1}, {"t": "I still won 5 races and finished 2nd.", "v": "voice/n-m6c.mp3", "at": 4.72}], [{"t": "I didn’t stop.", "v": "voice/n-m6d.mp3", "at": 0.08}, {"t": "You also don’t stop.", "v": "voice/n-m6d.mp3", "at": 1.58}], [{"t": "Last attempt didn’t happen. It’s okay.", "v": "voice/n-m6e.mp3", "at": 0.1}, {"t": "This April, you will clear it.", "v": "voice/n-m6e.mp3", "at": 5.08}], []], "concert": [[{"t": "Hetvi, now the real surprise.", "v": "voice/n-a8a.mp3", "at": 0.08}], [{"t": "Your wish is now fulfilled.", "v": "voice/n-a8b.mp3", "at": 0.12}], [{"t": "4 tickets. All yours.", "v": "voice/n-a8c.mp3", "at": 0.12}, {"t": "Go enjoy with your family.", "v": "voice/n-a8c.mp3", "at": 2.99}]]});

// SONGS (made by songs_build.py): part: [starts, ends, comes back to], in seconds of the file in songs/
for (const [k, v] of Object.entries({
 "cinema": {
  "parts": {
   "door": [
    0.1,
    11.03,
    2.3
   ],
   "theatre": [
    11.43,
    47.32,
    25.53
   ],
   "close": [
    21.36,
    47.32,
    25.53
   ]
  }
 },
 "carpet": {
  "parts": {
   "start": [
    0.1,
    25.69,
    16.46
   ],
   "hit": [
    7.18,
    25.69,
    16.46
   ]
  }
 },
 "cake": {
  "parts": {
   "study": [
    0.1,
    13.36,
    4.5
   ],
   "surprise": [
    13.76,
    43.69,
    25.99
   ]
  }
 },
 "flowers": {
  "parts": {
   "seed": [
    0.1,
    29.68,
    14.91
   ],
   "rise": [
    30.08,
    54.17,
    39.41
   ],
   "big": [
    54.57,
    74.0,
    59.24
   ]
  }
 },
 "gallery": {
  "parts": {
   "walk": [
    0.1,
    77.12,
    49.87
   ],
   "back": [
    77.52,
    99.32,
    88.46
   ],
   "knew": [
    99.72,
    113.42,
    102.51
   ]
  },
  "grid": [
   6.26,
   5.4512
  ]
 },
 "garage": {
  "parts": {
   "lights": [
    0.1,
    17.36,
    8.63
   ],
   "podium": [
    17.76,
    61.44,
    43.98
   ]
  }
 },
 "drive": {
  "parts": {
   "start": [
    0.1,
    87.38,
    43.74
   ]
  }
 },
 "aarti": {
  "parts": {
   "havan": [
    0.1,
    26.82
   ],
   "thali": [
    27.22,
    63.94
   ]
  },
  "wet": 0.05
 },
 "buildup": {
  "parts": {
   "start": [
    0.1,
    66.0
   ]
  }
 },
 "concert": {
  "parts": {
   "start": [
    0.1,
    97.14,
    5.22
   ]
  },
  "wet": 0.1
 },
 "letter": {
  "parts": {
   "start": [
    0.1,
    98.22,
    5.44
   ]
  }
 },
 "credits": {
  "parts": {
   "start": [
    0.1,
    36.18,
    21.48
   ],
   "box": [
    36.58,
    46.58,
    41.59
   ],
   "open": [
    46.98,
    69.26,
    54.56
   ],
   "last": [
    69.66,
    150.88
   ]
  }
 }
})) Object.assign(CONFIG.songs[k], v);

# EP010 Script — The Morris Worm (1988): The 1-in-7 Bug That Froze the Early Internet

Channel: Theory Deep (`@theorydeep`) · Target: ~12 min (50% 3D / 50% Real) · Voice: `ep1_voiceover_master.wav`
Subscribe overlay: **B3** (~00:15, right after the 15-second narration hook).

---

### 00:00 — Cold Open: The Night the Network Stopped

**B1** `[FOOTAGE: A01a — vintage mainframe computer room]` `[ON SCREEN: date "NOVEMBER 2, 1988"]`
You write ninety-nine lines of code to measure the size of a quiet academic network, and by sunrise you have accidentally knocked out ten percent of the early Internet. On November second, nineteen eighty-eight, the digital age lost its innocence overnight.

**B2** `[3D: morris-hook]` `[ON SCREEN: NOVEMBER 2, 1988 · 6,000+ MACHINES · 1-IN-7 REINFECTION BUG]`
That night, a twenty-three-year-old Cornell graduate student named Robert Tappan Morris unleashed what history would call the Morris Worm — triggering the first major felony conviction under America's Computer Fraud and Abuse Act and forcing a federal court to define a brand-new word: the Internet.

### 00:30 — Background: A Network Built on Trust

**B3** `[3D: title-morris]` `[OVL: subscribe 0.5]` `[ON SCREEN: THE MORRIS WORM — BIRTH OF CYBER LAW]`
In nineteen eighty-eight, the Internet was not a global consumer marketplace. It was a tight-knit research network linking roughly sixty thousand university, defense, and laboratory computers across the United States. Security was an afterthought because almost everyone trusted everyone else.

**B4** `[FOOTAGE: A01b — vintage computer operators and tape reels]` `[ON SCREEN: lower third "1988 — Early ARPANET & University Unix Systems"]`
Robert Tappan Morris was a brilliant computer science doctoral student at Cornell — and the son of a senior National Security Agency cryptographer. As later recounted in federal court filings, Morris wanted to test the size of the network and expose weak security practices without disrupting normal operations.

### 03:00 — The Release & The Fatal 1-in-7 Bug

**B5** `[3D: morris-vectors]` `[ON SCREEN: SENDMAIL · FINGER · TRUSTED HOSTS · PASSWORD GUESSING]`
To disguise where the program came from, Morris released his worm from a computer at MIT. According to court records, the program moved across Unix machines using four weaknesses: bugs in the Sendmail and Finger utilities, trusted-host links, and simple password guessing.

**B6** `[3D: one-in-seven-bug]` `[ON SCREEN: SAFEGUARD FAILED · 1-IN-7 REINFECTION LOOP -> SYSTEM CRASH]`
Morris tried to build a safeguard so the worm would not overload a computer that was already infected. Worried that clever administrators might fake an infection to block his program, he added one fateful rule: even if a machine said it was already infected, the worm would reinfect it one out of every seven times. That single assumption broke everything.

**B7** `[FOOTAGE: V01a — faceless programmer at terminal screen]`
Machines were hit again and again until their processors choked on hundreds of copies of the same program. Within hours, more than six thousand university, NASA, and military computers slowed to a crawl or crashed outright. Realizing what he had done, Morris asked a friend to send an anonymous apology and cleanup instructions — but the network was already so clogged by the worm that the warning arrived too late.

### 06:30 — The Landmark Trial: United States v. Morris

**B8** `[FOOTAGE: V02a — courthouse exterior and night lights]` `[ON SCREEN: date "MARCH 7, 1991 · 928 F.2d 504 (2d Cir.)"]`
Cleanup costs ranged from two hundred dollars to fifty-three thousand dollars per facility, and in nineteen ninety, Morris became the first person convicted by a jury under the Computer Fraud and Abuse Act. He was sentenced to three years of probation, four hundred hours of community service, and a ten-thousand-fifty-dollar fine.

**B9** `[3D: cfaa-ruling-chain]` `[ON SCREEN: INTENTIONAL UNAUTHORIZED ACCESS · NO MALICE REQUIRED · FIRST "INTERNET" RULING]`
Morris appealed, arguing he never intended to cause damage. On March seventh, nineteen ninety-one, in United States versus Morris, the Second Circuit Court of Appeals affirmed his conviction. The court ruled that under federal law, prosecutors only had to prove he intentionally accessed computers without authorization — not that he meant to break them. It was also the first federal court ruling in American history to use the phrase "the Internet."

### 09:00 — Legacy: The Birth of Modern Cybersecurity

**B10** `[3D: morris-legacy]` `[ON SCREEN: DARPA CERT FORMED · MODERN COMPUTER CRIME LAW · DEFENSE BY DESIGN]`
Within days of the Morris Worm, DARPA created the first Computer Emergency Response Team, known as CERT, laying the foundation for modern incident response. One nineteen eighty-eight coding mistake proved forever that connected networks cannot survive on trust alone — a lesson that echoes through every cyber crisis from WannaCry to SolarWinds and Change Healthcare.

**B11** `[FOOTAGE: N01a — NASA Black Marble rotating globe]` `[ON SCREEN: THEORY DEEP · SEASON 1 COMPLETE]`
From a single graduate-school experiment in nineteen eighty-eight to billion-dollar ransomware syndicates and nation-state supply-chain intrusions today, the battlefield has changed — yet the weakest link remains the same: human assumptions written into code.

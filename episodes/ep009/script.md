# EP009 Script — Equifax (2017–2020): The Entirely Preventable Breach

Channel: Theory Deep (`@theorydeep`) · Target: ~12 min (50% 3D / 50% Real) · Voice: `ep1_voiceover_master.wav`
Subscribe overlay: **B3** (~00:15, right after the 15-second narration hook).

---

### 00:00 — Cold Open: Seventy-Six Days in the Dark

**B1** `[FOOTAGE: D01a — cyber operations monitoring screens]` `[ON SCREEN: date "MARCH 7, 2017"]`
You never signed up to be their customer, yet they held your name, your date of birth, and your Social Security number — and for seventy-six days, intruders walked out with it while the alarm was broken. In twenty seventeen, one unpatched portal exposed nearly half the United States.

**B2** `[3D: equifax-hook]` `[ON SCREEN: 147 MILLION CONSUMERS · 76 DAYS UNDETECTED · $575M–$700M SETTLEMENT]`
When Congress finished investigating the Equifax breach, lawmakers summed up the disaster in two blunt words: entirely preventable.

### 00:30 — Background: The Missed 48-Hour Patch

**B3** `[3D: title-equifax]` `[OVL: subscribe 0.5]` `[ON SCREEN: EQUIFAX — ENTIRELY PREVENTABLE]`
On March seventh, twenty seventeen, a critical vulnerability in Apache Struts web software was publicly disclosed. Two days later, Equifax's own security team emailed an urgent alert to more than four hundred employees, ordering anyone running Apache Struts to apply the patch within forty-eight hours.

**B4** `[FOOTAGE: V01a — faceless developer at computer screen]` `[ON SCREEN: lower third "March 9, 2017 — 48-Hour Patch Directive"]`
Yet Equifax did not have a complete inventory of where that software lived. An automated scan failed to catch the company's legacy online dispute portal, known as ACIS. The forty-eight-hour window passed. Weeks turned into months. The door stayed wide open.

**B5** `[3D: expired-certs-board]` `[ON SCREEN: 300+ EXPIRED CERTIFICATES · 79 CRITICAL MONITORING DOMAINS]`
Worse still, Equifax's network visibility was blind. According to the December twenty eighteen House Oversight Committee report, the company had allowed more than three hundred security certificates to expire — including seventy-nine certificates responsible for inspecting encrypted traffic across business-critical domains.

### 03:30 — Attack Chronology: Plain-Text Passwords & Mass Extraction

**B6** `[FOOTAGE: D02a — network warfare operations screens]` `[ON SCREEN: date "MAY–JULY 2017 · 76 DAYS INSIDE"]`
Between May and July twenty seventeen, intruders exploited the unpatched dispute portal and pivoted deep into Equifax's internal environment. According to the Federal Trade Commission's complaint, weak network segmentation and administrative passwords stored in unprotected plain-text files let the attackers reach dozens of sensitive databases.

**B7** `[3D: equifax-data-scale]` `[ON SCREEN: 147M NAMES & DOBs · 145M SSNs · 209,000 PAYMENT CARDS]`
Only when Equifax finally renewed an expired certificate in late July twenty seventeen did security staff spot suspicious encrypted traffic leaving the building. By then, forensic analysts found that roughly one hundred forty-seven million names and dates of birth, one hundred forty-five million Social Security numbers, and two hundred nine thousand payment card numbers had been stolen.

### 06:30 — Accountability: The $700 Million Settlement & DOJ Indictment

**B8** `[3D: ftc-settlement-chain]` `[ON SCREEN: DEC 2018 HOUSE REPORT -> JULY 2019 $575M–$700M SETTLEMENT]`
The public announcement in September twenty seventeen triggered congressional hearings, executive departures, and regulatory action. In July twenty nineteen, Equifax agreed to pay at least five hundred seventy-five million dollars — and up to seven hundred million — to settle with the FTC, the Consumer Financial Protection Bureau, and fifty states and territories, alongside mandatory board-certified security oversight.

**B9** `[FOOTAGE: F01a — FBI and DOJ press briefing]` `[ON SCREEN: date "FEBRUARY 10, 2020 · DOJ INDICTMENT"]`
Then came a dramatic twist. Unlike typical credit-card thieves, the stolen Equifax data never surfaced for sale on dark-web markets. On February tenth, twenty twenty, the Department of Justice unsealed a federal indictment in Atlanta charging four alleged members of China's People's Liberation Army — Wu Zhiyong, Wang Qian, Xu Ke, and Liu Lei — with computer fraud, economic espionage, and wire fraud. All four defendants remain presumed innocent unless proven guilty in a court of law.

### 09:00 — Systemic Lessons & Epilogue

**B10** `[3D: equifax-lessons]` `[ON SCREEN: ASSET INVENTORY · CERTIFICATE LIFECYCLE · ZERO PLAIN-TEXT CREDENTIALS]`
Equifax became the textbook case study in cybersecurity governance: you cannot patch what you do not inventory, you cannot monitor traffic with expired certificates, and basic hygiene failures can turn a routine bug into a national intelligence loss.

**B11** `[FOOTAGE: A01a — vintage mainframe computer room]` `[ON SCREEN: NEXT EPISODE: THE MORRIS WORM (1988)]`
Long before billion-dollar settlements and nation-state indictments, the entire field of computer crime law was forged by a single night in November nineteen eighty-eight — when a twenty-three-year-old graduate student released a tiny self-replicating program that accidentally brought the early Internet to its knees.

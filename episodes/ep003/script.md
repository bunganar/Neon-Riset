# EP003 Script — NotPetya & Maersk (2017): The $10 Billion Cyberattack That Stopped Global Shipping

Channel: Theory Deep (`@theorydeep`) · Target: ~13 min (50% 3D-2D / 50% Real, 30 beats) · Voice: `ep1_voiceover_master.wav`
Subscribe overlay: **B3** (~00:15, right after the 15-second narration hook).

---

### 00:00 — Cold Open: Seventy-Six Ports Go Dark

**B1** `[FOOTAGE: D01a — Port of Savannah container crane operations]` `[ON SCREEN: date "JUNE 27, 2017"]`
On June twenty-seventh, twenty seventeen, giant cranes at container terminals from Rotterdam to Los Angeles stopped moving. Inside A.P. Moller-Maersk, screens turned black in a single wave.

**B2** `[3D: notpetya-hook]` `[ON SCREEN: 45,000 PCs · 4,000 SERVERS · 76 TERMINALS · ~$10 BILLION]`
Forty-five thousand computers and four thousand servers vanished in minutes, freezing seventy-six port terminals and causing ten billion dollars in global damage.

### 00:25 — Background & Vulnerability: One Poisoned Update

**B3** `[3D: title-notpetya]` `[OVL: subscribe 0.5]` `[ON SCREEN: NOTPETYA — THE $10 BILLION WIPER]`
Just six weeks after WannaCry shook hospitals across Britain, a second cyber shockwave struck. It did not begin at a shipping port or a hospital. It began inside a routine update server for a Ukrainian tax accounting program called M.E.Doc, used by almost every company doing business in Ukraine.

**B4** `[FOOTAGE: D02a — Long Beach sea port container yards]` `[ON SCREEN: lower third "Supply-Chain Entry — M.E.Doc Update"]`
Because multinational corporations operated branch offices in Ukraine, a single compromised accounting update bridged directly into global corporate networks. For years, enterprises had treated trusted software updates as safe by default, leaving a wide-open highway straight into their internal infrastructure.

**B5** `[3D: supply-chain]` `[ON SCREEN: M.E.DOC UPDATE -> CORPORATE VPN -> GLOBAL NETWORK]`
Once a single branch workstation in Kyiv downloaded that poisoned update, the malware did not stay confined to one country. It leveraged stolen network credentials alongside the leaked EternalBlue and EternalRomance exploits to jump from machine to machine across corporate wide-area networks.

**B6** `[FOOTAGE: D03a — cyber defense monitoring room]` `[ON SCREEN: lower third "Flat Corporate Networks — Zero Segmentation"]`
Many global enterprises in twenty seventeen ran largely flat internal networks. Once an attacker gained administrative credentials on one machine, lateral movement across continents took seconds rather than days, turning a regional software compromise into a worldwide operational crisis.

**B7** `[2D: notpetya-timeline]` `[ON SCREEN: TIMELINE · APRIL–JUNE 2017]`
Within months of the Shadow Brokers leak in early twenty seventeen, unpatched systems and over-privileged domain accounts created an explosive environment. Even companies that had patched against EternalBlue after WannaCry remained vulnerable if a single unpatched machine shared credentials with the rest of the domain.

**B8** `[FOOTAGE: D01b — container ships and port cranes]`
At shipping giant Maersk, which moves roughly one-fifth of the world's containerized freight, global logistics depended on constant real-time digital coordination. When that network collapsed, physical ships, trucks, and cranes had nowhere to go.

### 03:30 — Attack Chronology: The Wiper in Disguise

**B9** `[3D: wiper-construct]` `[ON SCREEN: CISA TA17-181A · IRREVERSIBLE WIPER]`
On the surface, NotPetya displayed a stark red-and-black ransom demand asking victims for three hundred dollars in Bitcoin. In reality, CISA Technical Alert TA-seventeen-one-eighty-one-A and U.S. prosecutors later confirmed it was a destructive wiper disguised as ransomware.

**B10** `[FOOTAGE: D02b — port terminal container stacks]` `[ON SCREEN: lower third "Random Installation Key — Decryption Impossible"]`
Forensic analysis revealed that the installation key shown on victims' screens was completely random data. Unlike genuine ransomware, NotPetya overwrote master boot records and encrypted file tables in a way that could never be reversed, even if a victim paid the demand.

**B11** `[3D: maersk-scale]` `[ON SCREEN: 45,000 PCs · 4,000 SERVERS · 2,500 APPLICATIONS]`
At Maersk, the impact was catastrophic. Within minutes of the initial infection, the worm tore through the company's global infrastructure, wiping forty-five thousand personal computers, four thousand servers, and two thousand five hundred business-critical applications.

**B12** `[FOOTAGE: D01c — container terminal gate and trucks]` `[ON SCREEN: lower third "76 Port Terminals Disrupted Worldwide"]`
Across seventy-six port terminals worldwide, gate operators could no longer read shipping manifests or locate containers. Semi-trucks backed up for miles outside terminal gates, forcing port staff to coordinate cargo movements using paper checklists, whiteboards, and personal messaging apps.

**B13** `[2D: victim-quote]` `[ON SCREEN: quote "A.P. Moller-Maersk suffered $250M–$300M in losses" — LRQA Analysis]`
Maersk was far from alone. In Pennsylvania, Heritage Valley Health System was forced to turn away patients, cancel elective surgeries, and revert to pen-and-paper charts as hospital terminals locked down across the region.

**B14** `[FOOTAGE: D03b — network operations center]`
Factories in France, pharmaceutical plants in the United States, and food distribution hubs across Europe all fell silent within the same afternoon, as the wiper raced through interconnected corporate subsidiaries.

### 06:15 — Turning Point: The Ghana Power Cut

**B15** `[3D: domain-collapse]` `[ON SCREEN: ~150 DOMAIN CONTROLLERS WIPED SIMULTANEOUSLY]`
For Maersk's engineering teams, the worst realization came when they checked their backups. Roughly one hundred and fifty domain controllers—the master directories that hold the keys to the entire corporate network—were synced together in real time. When NotPetya struck, it wiped almost every single one simultaneously.

**B16** `[FOOTAGE: D02c — international shipping operations]` `[ON SCREEN: lower third "One Offline Domain Controller in Ghana"]`
With every synced directory erased, rebuilding the network from scratch looked nearly impossible. Then an engineer found a miracle: a single domain controller in an office in Ghana had been knocked offline by a local power outage just before the malware arrived.

**B17** `[3D: ghana-recovery]` `[ON SCREEN: GHANA -> NIGERIA -> LONDON · 10-DAY REBUILD]`
That isolated server held the only intact copy of Maersk's core network directory. Because international bandwidth from West Africa was too slow to upload the massive database safely, engineers physically carried the server's hard drives from Ghana through Nigeria and boarded a flight to London.

**B18** `[FOOTAGE: D01d — port crane operations resuming]` `[ON SCREEN: lower third "Jim Hagemann Snabe — WEF Davos, Jan 2018"]`
Speaking at the World Economic Forum in Davos in January twenty eighteen, Maersk Chairman Jim Hagemann Snabe revealed that what normally should have been a six-month IT overhaul was completed in a heroic ten days of round-the-clock work.

**B19** `[2D: maersk-cost]` `[ON SCREEN: $250M–$300M MAERSK LOSS · 10-DAY RECOVERY]`
Even with that extraordinary recovery, Maersk reported financial losses between two hundred fifty and three hundred million dollars. The Ghana power cut had saved the company from months of paralysis, but it proved how dangerously fragile synchronized backups can be.

### 08:45 — Global Impact & Legal Aftermath: Ten Billion Dollars

**B20** `[FOOTAGE: D03c — global cyber operations center]` `[ON SCREEN: lower third "White House Estimate — ~$10 Billion Global Damage"]`
As governments tallied the wreckage, the true scale of NotPetya became clear. In February twenty eighteen, the White House estimated total global economic damage at approximately ten billion dollars, making it the costliest cyberattack in recorded history.

**B21** `[2D: corporate-losses]` `[ON SCREEN: DOCUMENTED CORPORATE LOSSES (USD MILLIONS)]`
Individual corporate tolls were staggering. Delivery giant FedEx reported losses exceeding four hundred million dollars after its European subsidiary TNT Express was crippled. French manufacturer Saint-Gobain lost roughly three hundred eighty-four million, while Reckitt Benckiser cut sales forecasts by roughly one hundred thirty million.

**B22** `[FOOTAGE: D02d — global freight logistics]` `[ON SCREEN: lower third "Mondelez — $100M Zurich Settlement (2022)"]`
Snack maker Mondelez International saw one thousand seven hundred servers and twenty-four thousand laptops wiped, resulting in roughly one hundred million dollars in damages. When Mondelez filed an insurance claim, Zurich American Insurance denied it under a traditional war exclusion, sparking a four-year lawsuit that settled confidentially in late twenty twenty-two.

**B23** `[2D: ukraine-paradox]` `[ON SCREEN: ~$560M UKRAINE DIRECT LOSS VS ~$10B GLOBAL SPILLOVER]`
Yet researcher Tom Johansmeyer highlighted a striking economic paradox: direct losses inside Ukraine itself were estimated at roughly five hundred sixty million dollars, or half a percent of GDP. Over ninety percent of the ten-billion-dollar bill was collateral damage spilling across global corporate networks.

**B24** `[FOOTAGE: J01a — U.S. Department of Justice announcement]` `[ON SCREEN: date "OCTOBER 19, 2020 · DOJ INDICTMENT"]`
Following joint public attributions by the UK National Cyber Security Centre and the White House in February twenty eighteen, the U.S. Department of Justice unsealed a landmark federal indictment on October nineteenth, twenty twenty. Prosecutors charged six officers of Russia's military intelligence agency, GRU Unit seventy-four four fifty-five, widely tracked as Sandworm.

**B25** `[3D: gru-casefile]` `[ON SCREEN: ALLEGED: 6 GRU UNIT 74455 OFFICERS (PRESUMED INNOCENT)]`
Prosecutors alleged the officers deployed NotPetya alongside attacks on Ukraine's power grid and the twenty eighteen Winter Olympics. Under U.S. law, those indictments remain formal allegations, and all six defendants are presumed innocent unless proven guilty in a court of law.

**B26** `[FOOTAGE: J01b — federal legal and court proceedings]` `[ON SCREEN: lower third "Merck v. ACE American Insurance — $1.4B Dispute"]`
That state-level attribution fueled the largest legal battle of the aftermath. Pharmaceutical giant Merck, which suffered roughly one point four billion dollars in total NotPetya losses, sued its insurers after they invoked a "hostile or warlike action" exclusion to deny seven hundred million dollars of its claim.

**B27** `[2D: merck-settlement]` `[ON SCREEN: JAN 23, 2024 · NJ SUPREME COURT DISMISSAL AFTER SETTLEMENT]`
Both the New Jersey trial court and the Appellate Division in May twenty twenty-three ruled for Merck, finding that traditional war exclusions were written for armed conflict, not cyberattacks on commercial companies. On January twenty-third, twenty twenty-four, the New Jersey Supreme Court dismissed the appeal after Merck and its insurers reached a confidential settlement.

### 12:00 — Systemic Lessons & Epilogue

**B28** `[FOOTAGE: V01a — industrial infrastructure and power lines]` `[ON SCREEN: lower third "Global Rewriting of Cyber-War Clauses"]`
The Merck and Mondelez battles forced the global insurance market to rewrite cyber-war exclusion clauses explicitly, while forcing corporate boards to confront the hidden systemic risk of interconnected supply chains.

**B29** `[2D: notpetya-lessons]` `[ON SCREEN: SYSTEMIC LESSONS · NOTPETYA]`
NotPetya proved three enduring lessons: trusted software updates are prime targets, flat networks turn regional incidents into global crises, and only truly offline, immutable backups can survive a coordinated wiper.

**B30** `[FOOTAGE: V01b — industrial power plant pipes and chimneys]` `[ON SCREEN: NEXT EPISODE: STUXNET]`
NotPetya showed what happens when destructive code escapes across the open internet. Seven years earlier, an even more secretive digital weapon had been engineered to do the exact opposite: cross an air-gapped barrier, stay invisible, and physically destroy nearly one thousand nuclear centrifuges.

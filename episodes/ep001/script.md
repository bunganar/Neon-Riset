# EP001 Script — WannaCry (2017): The $10.69 Mistake That Stopped a Global Cyberattack

Channel: Theory Deep (`@theorydeep`) · Target: ~15 min (50% 3D / 50% Real) · Voice: `ep1_voiceover_master.wav`
Subscribe overlay: **B3** (~00:15, right after the 15-second narration hook).

---

### 00:00 — Cold Open: The Friday Morning Outbreak

**B1** `[FOOTAGE: V01a — dark hospital & emergency operations]` `[ON SCREEN: date "MAY 12, 2017"]`
On a quiet Friday morning in May twenty seventeen, hospital monitors across England began locking up. Within hours, ambulances were diverted, German train boards flashed red, and major factories stalled.

**B2** `[3D: cyber-outbreak-hook]` `[ON SCREEN: 200,000+ COMPUTERS · 150 COUNTRIES · $10.69]`
More than two hundred thousand computers across one hundred fifty countries were under siege. It was not stopped by an intelligence agency. It was stopped by a twenty-two-year-old, with ten dollars and sixty-nine cents.

### 00:30 — Background: A Classified Vault in Maryland

**B3** `[3D: title-wannacry]` `[OVL: subscribe 0.5]` `[ON SCREEN: WANNACRY — THE $10.69 KILL SWITCH]`
To understand how a single piece of malicious software paralyzed hospitals, railways, and global corporations in a single afternoon, you have to rewind the clock, not to the day of the attack, but to a classified vault in Maryland.

**B4** `[FOOTAGE: S01+D01a — NSA Fort Meade & US cyber operations]` `[ON SCREEN: lower third "Fort Meade, Maryland — National Security Agency"]`
Deep inside the United States National Security Agency, intelligence analysts had discovered a critical flaw in an aging piece of Microsoft Windows code called Server Message Block version one. Built in the early nineteen nineties to let computers share files and printers across office networks, it listened quietly on TCP port four forty-five.

**B5** `[3D: smbv1-construct]` `[ON SCREEN: TCP PORT 445 · SMBv1 · ETERNALBLUE]`
Microsoft had already urged administrators to stop using Server Message Block version one back in September twenty sixteen. The flaw allowed a remote attacker to run code on a vulnerable machine without credentials or a single user click. Out of that vulnerability, the NSA developed a cyber tool known as EternalBlue.

**B6** `[FOOTAGE: D01b — cyber defense command monitors]`
Then, somehow, the vault was breached. In the spring of twenty seventeen, a mysterious group calling themselves the Shadow Brokers began dumping stolen intelligence tools onto the public internet. Microsoft had already received warning enough to act.

**B7** `[3D: timeline-59-days]` `[ON SCREEN: MARCH 14 PATCH · APRIL 14 LEAK · MAY 12 OUTBREAK]`
On March fourteenth, twenty seventeen, the company issued an urgent, critical security update: Bulletin MS seventeen dash zero ten. One month later, on April fourteenth, the Shadow Brokers publicly released EternalBlue, alongside a kernel backdoor called DoublePulsar, to anyone on Earth with an internet connection.

**B8** `[FOOTAGE: V01b — night city and hospital infrastructure]`
That left a fifty-nine-day window between Microsoft's patch and the outbreak. On paper, the world had time to close the door. In reality, across massive legacy networks, especially Britain's National Health Service, patching thousands of computers tied to MRI scanners, pathology labs, and unsupported Windows XP systems was painfully slow, despite government warnings dating back to twenty fourteen.

**B9** `[3D: nhs-audit-stat]` `[ON SCREEN: 0 OF 88 TRUSTS PASSED]`
Prior to May twenty seventeen, NHS Digital had conducted on-site cybersecurity assessments at eighty-eight of England's two hundred and thirty-six hospital trusts. Not a single one had passed. The gunpowder was stacked everywhere. All it needed was a spark.

### 03:00 — Attack Chronology: Friday, May 12, 2017

**B10** `[3D: cryptoworm-construct]` `[ON SCREEN: WANNACRY 2.0 · CVE-2017-0144]`
At around seven forty-five in the morning UTC on Friday, May twelfth, twenty seventeen, the spark hit. Traditional ransomware relied on human error, tricking an exhausted employee into clicking a malicious email attachment. WannaCry did not need a click. Its creators had welded ransomware onto a self-propagating worm powered by the leaked EternalBlue exploit, paired with code adapted from DoublePulsar to launch the encryption payload.

**B11** `[FOOTAGE: N01a — NASA Black Marble 4K rotating Earth at night]`
Once it landed on a single unpatched Windows machine, it executed two relentless loops. First, it queried the host's configuration and scanned every computer on the local office network listening on port four forty-five. Simultaneously, it generated random IP addresses across the open internet, hunting for its next victim. Within seconds, it jumped from machine to machine, infecting tens of thousands of systems per hour.

**B12** `[3D: global-heat-map]` `[ON SCREEN: TENS OF THOUSANDS PER HOUR]`
The first waves tore through networks in Russia, Ukraine, India, and Taiwan. In Spain, telecom giant Telefónica was hit. Then, late that Friday morning, the worm broke into Britain's National Health Service.

**B13** `[FOOTAGE: V01c — emergency medical & urban crisis]` `[ON SCREEN: lower third "NHS England — May 12, 2017"]`
Inside hospitals across England, screens suddenly froze and flipped to a stark red window demanding three hundred to six hundred dollars in Bitcoin. Because parts of the NHS shared a wide national data network called N three with minimal internal segmentation, the worm moved like wildfire. Doctors lost access to digital patient records, test results, and discharge schedules. MRI scanners and pathology lab equipment were locked out or hastily disconnected.

**B14** `[3D: nhs-cutaway]` `[ON SCREEN: 80 OF 236 TRUSTS · 595 GP PRACTICES · 4:00 PM MAJOR INCIDENT]`
At four o'clock that afternoon, NHS England declared a national major incident. Emergency rooms in five regions, London, Essex, Hertfordshire, Hampshire, and Cumbria, had to divert ambulances elsewhere. Thirty-four hospital trusts were infected and locked out of their devices directly. In a desperate bid to stop the bleeding, and amid confusion over early central guidance, forty-six additional trusts that had not even been infected pulled the plug on their own email and IT networks, forcing frontline staff to revert to pen and paper.

**B15** `[FOOTAGE: D02a — network warfare operations center]`
Ironically, national health authorities continued trying to coordinate the crisis through NHS email, an email system many trusts had just blocked or shut down. By the time the National Audit Office tallied the wreckage, at least eighty of England's two hundred and thirty-six hospital trusts, more than a third, alongside six hundred and three primary care and other NHS bodies, including five hundred and ninety-five GP practices, had been disrupted.

**B16** `[3D: deutsche-bahn-quote]` `[ON SCREEN: quote "The current attacks show how vulnerable our digital society is." — Arne Schönbohm, BSI President]`
And the wave was not stopping at the English Channel. In Germany, commuters walking through Frankfurt Central Station and other Deutsche Bahn hubs stared up in disbelief as passenger display boards and ticket machines showed the red WannaCry ransom demand. Scheduled trains kept moving, but ticketing systems stalled. Arne Schönbohm, president of Germany's Federal Office for Information Security, warned the public that the attacks showed how vulnerable digital society is, calling it a wake-up call for companies to finally take IT security seriously.

**B17** `[FOOTAGE: D03a+D02b — global port cargo & cyber defense tracking]`
In France, automaker Renault suspended operations across several sites, including its Douai plant, affecting thousands of employees. Across the Atlantic, delivery giant FedEx reported disruptions to its Windows systems. Within hours, more than two hundred thousand computers across one hundred and fifty countries were struck, with later British and European assessments putting the global toll at roughly three hundred thousand machines. Nobody had a brake pedal. Until a twenty-two-year-old surfer in a small English seaside town noticed one bizarre line of text inside the code.

### 07:30 — Turning Point: The $10.69 Kill Switch

**B18** `[FOOTAGE: D02c — cyber analyst workstation in dark room]` `[ON SCREEN: lower third "Devon, England — Marcus Hutchins (MalwareTech)"]`
In southwest England, Marcus Hutchins, known online only as MalwareTech, was working out of his family home in Devon for Los Angeles firm Kryptos Logic. Self-taught since age thirteen, Hutchins spent his days tracking botnets and writing a technical blog. When news of the NHS meltdown broke, he obtained a sample of the worm and, together with Proofpoint researcher Darien Huss, began inspecting how it behaved inside an isolated analysis environment.

**B19** `[3D: sandbox-domain]` `[ON SCREEN: UNREGISTERED DOMAIN — NO RESPONSE]`
Within minutes, something strange jumped off the screen. Before WannaCry encrypted a single document, its dropper attempted to connect to a bizarre, seemingly random web address that looked like someone had smashed a keyboard. The domain did not exist. Following standard malware-tracking procedure, Hutchins decided to buy the unregistered address and point it to a Kryptos Logic sinkhole server, simply to monitor the outbreak.

**B20** `[FOOTAGE: D01c — network operations monitors]` `[ON SCREEN: date "15:03 UTC · $10.69"]`
Shortly after three o'clock UTC, he pulled out his card and registered the domain for ten dollars and sixty-nine cents. Seconds later, thousands of connections flooded his sinkhole, and then something extraordinary happened. Inside his test lab, the malware refused to run.

**B21** `[3D: killswitch-climax]` `[ON SCREEN: $10.69 SINKHOLE ACTIVE · DOMAIN LIVE -> TERMINATE]`
Hutchins had not just built a tracker. By complete accident, he had flipped a hidden kill switch. Analysts suspect the malware's authors built that domain check to detect automated analysis sandboxes, which often answer every domain lookup, signaling the worm to play dead if it got a response. By making the domain live on the real internet, Hutchins tricked WannaCry worldwide into thinking it was trapped inside a lab, forcing new infections to terminate immediately before locking a single file.

**B22** `[FOOTAGE: D02d — analysts monitoring traffic drop]` `[ON SCREEN: quote "I can only add 'accidentally stopped an international cyber-attack' to my resume." — Marcus Hutchins]`
As Hutchins later wrote, he was unaware registering the domain would stop the malware until after he registered it, so initially it was accidental, joking that he could only add accidentally stopping an international cyber-attack to his resume. The kill switch was not magic. Computers already locked stayed locked, and machines sitting behind corporate web proxies that could not reach the domain directly still detonated. On May thirteenth, Microsoft released rare emergency patches even for unsupported Windows XP. Between the ten-dollar domain and emergency patching, the worst-case catastrophe was averted. For a few brief weeks, Marcus Hutchins was celebrated around the globe as the accidental hero who saved the internet. Then came August.

### 10:30 — Global Impact, The Plot Twist & Legal Aftermath

**B23** `[FOOTAGE: F01a — federal law enforcement briefing]` `[ON SCREEN: date "AUGUST 2, 2017 · LAS VEGAS"]`
On August second, twenty seventeen, less than three months after halting WannaCry, FBI agents arrested Marcus Hutchins in Las Vegas as he left the DEF CON conference. Not for WannaCry, but for his past: federal prosecutors in Wisconsin had indicted him over Kronos, a banking Trojan sold on AlphaBay years earlier.

**B24** `[3D: casefile-hutchins]` `[ON SCREEN: INDICTMENT: KRONOS · JULY 26, 2019: TIME SERVED + 1 YR SUPERVISED RELEASE]`
Hutchins pleaded guilty in twenty nineteen and received time served plus one year of supervised release. Having grown up, he wrote publicly, he had since been using the same skills he misused several years earlier for constructive purposes.

**B25** `[3D: financial-impact-bars]` `[ON SCREEN: UK NHS £92 MILLION vs ~$140,000 RANSOM COLLECTED]`
Meanwhile, governments tallied the wreckage. The UK Department of Health and Social Care estimated WannaCry cost the NHS ninety-two million pounds, including nineteen million in lost care across more than nineteen thousand cancelled appointments, plus IT restoration costs. No NHS body reportedly paid a ransom, and an Imperial College London study found no statistically significant spike in emergency department deaths, though researchers noted mortality is a crude measure of harm. Globally, U.S. prosecutors put total damage in the hundreds of millions, if not billions, of dollars. Yet an FBI affidavit revealed a striking twist: victims of WannaCry Version Two could not even unlock their files after paying. Roughly three hundred and thirty victims paid just over one hundred and forty thousand dollars in total, funds investigators traced through Tor into the privacy coin Monero on August third, twenty seventeen.

**B26** `[FOOTAGE: J01a — U.S. Department of Justice official indictment press conference]` `[ON SCREEN: lower third "U.S. Department of Justice — Indictment Announcement"]`
In December twenty seventeen, the United States, the United Kingdom, Australia, Canada, New Zealand, and Japan publicly blamed North Korea, which denied involvement. White House advisor Tom Bossert called WannaCry indiscriminately reckless, warning it put lives at risk, not just money.

**B27** `[3D: attribution-link-board]` `[ON SCREEN: ALLEGED: LAZARUS GROUP / LAB 110 / PARK JIN HYOK (PRESUMED INNOCENT)]`
In twenty eighteen, and in an expanded twenty twenty-one indictment, the Justice Department charged North Korean programmer Park Jin Hyok, allegedly tied to Lab one hundred ten and the Lazarus Group, over WannaCry, Sony Pictures, and the eighty-one-million-dollar Bangladesh Bank theft. Those charges remain allegations; Park is presumed innocent unless proven guilty in a court of law.

**B28** `[FOOTAGE: S01+D01d — Fort Meade & cyber command]` `[ON SCREEN: quote "like the U.S. military having some of its Tomahawk missiles stolen." — Brad Smith, Microsoft President]`
Still, Microsoft President Brad Smith voiced the deeper dilemma: losing a stockpiled exploit was like the U.S. military having some of its Tomahawk missiles stolen.

### 13:15 — Systemic Lessons & Epilogue

**B29** `[FOOTAGE: F02a — FBI healthcare cybersecurity briefing]` `[ON SCREEN: quote "could have been prevented by the NHS following basic IT security best practice." — Sir Amyas Morse, UK NAO]`
When Britain's National Audit Office delivered its verdict five months later, its head, Sir Amyas Morse, did not blame unstoppable cyber-warfare. He wrote that it was a relatively unsophisticated attack and could have been prevented by the NHS following basic IT security best practice.

**B30** `[3D: four-pillars-2026]` `[ON SCREEN: 48% OF BREACHES INVOLVE RANSOMWARE (2026) · 8,558 VICTIMS]`
That is the chilling truth behind WannaCry. The world did not fall to an unpatchable zero-day weapon. It fell to fifty-nine days of unapplied patches, flat networks that let one infection reach thousands of machines, and emergency plans never tested locally. Nearly a decade later, the blueprint WannaCry exposed has only industrialized. In twenty twenty-six, the European Union's cybersecurity agency ENISA still ranks ransomware as the single most impactful cyber threat to organizations. Industry summaries of Verizon's twenty twenty-six Data Breach Investigations Report place ransomware in forty-eight percent of analyzed breaches, and for the first time, exploiting vulnerabilities became the leading entry point. Public leak-site tracker ransomware dot live logged more than eight thousand five hundred extortion victims by late October twenty twenty-six alone, surpassing all of twenty twenty-five.

**B31** `[FOOTAGE: N01b+D03b — NASA Black Marble Earth receding & fuel infrastructure tease]` `[ON SCREEN: NEXT EPISODE: COLONIAL PIPELINE]`
In May twenty seventeen, the world got lucky, saved by a twenty-two-year-old's curiosity and a ten-dollar domain. Next time, there will not be a kill switch. And four years later, one forgotten password would show just how fragile America's own fuel supply had become.

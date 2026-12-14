# EP002 Research — Colonial Pipeline (2021): One Forgotten Password

Roadmap slot: Launch #2 · Roadmap Ep. 23 · Score 9.62/10.

## Anomaly & Stakes

- **Anomaly:** A single legacy VPN account — no longer actively used, protected by a compromised password without multi-factor authentication — triggered a six-day shutdown of the pipeline supplying roughly 45 percent of the U.S. East Coast's fuel.
- **Stakes:** Over 100 million gallons of fuel per day halted across 5,500 miles; panic buying, gas station shortages, and regional emergency declarations across 17 states and Washington, D.C.; a $4.4 million (75 Bitcoin) ransom decision; and an unprecedented DOJ/FBI cryptocurrency seizure of 63.7 Bitcoin (~$2.3 million).

## Verified Facts Table

| # | Fact | Primary Source URL | V |
|---|---|---|---|
| 1 | Colonial Pipeline transports more than 100 million gallons of gasoline, diesel, and jet fuel per day across a 5,500-mile pipeline system from Houston, Texas to New Jersey, supplying roughly 45% of all fuel consumed on the U.S. East Coast. | https://www.hsgac.senate.gov/wp-content/uploads/imo/media/doc/Testimony-Blount-2021-06-08.pdf | ✅ |
| 2 | On May 6, 2021, attackers infiltrated Colonial Pipeline's corporate IT network and exfiltrated approximately 100 gigabytes of data before deploying ransomware. | https://www.cisa.gov/news-events/cybersecurity-advisories/aa21-131a | ✅ |
| 3 | Early on May 7, 2021, Colonial Pipeline discovered a ransom note on its corporate IT network and proactively shut down all 5,500 miles of pipeline operations to prevent the threat from reaching operational technology (OT) systems. | https://www.hsgac.senate.gov/wp-content/uploads/imo/media/doc/Testimony-Blount-2021-06-08.pdf | ✅ |
| 4 | CEO Joseph Blount testified before the U.S. Senate Homeland Security Committee on June 8, 2021, that attackers gained access through a legacy VPN profile that was no longer intended to be in use and lacked multi-factor authentication (MFA). | https://www.hsgac.senate.gov/wp-content/uploads/imo/media/doc/Testimony-Blount-2021-06-08.pdf | ✅ |
| 5 | Blount testified that the legacy account's password was complex, not a simple default, but had been compromised via a leaked password database elsewhere without MFA to block reuse. | https://www.hsgac.senate.gov/wp-content/uploads/imo/media/doc/Testimony-Blount-2021-06-08.pdf | ✅ |
| 6 | The FBI publicly attributed the ransomware to DarkSide, a Russian-speaking ransomware-as-a-service (RaaS) cybercrime group. The specific affiliate identity remains alleged/undisclosed in public filings. | https://www.fbi.gov/news/press-releases/fbi-deputy-director-paul-abbates-remarks-at-press-conference-regarding-the-ransomware-attack-on-colonial-pipeline | ✅ |
| 7 | CISA and the FBI issued Joint Cybersecurity Advisory AA21-131A on May 11, 2021, confirming DarkSide's involvement and noting that Colonial's OT systems were not directly infected, though the IT/billing shutdown forced operations to halt. | https://www.cisa.gov/news-events/cybersecurity-advisories/aa21-131a | ✅ |
| 8 | Colonial Pipeline paid a ransom of 75 Bitcoin — valued at approximately $4.4 million at the time of payment on May 8, 2021 — after Blount concluded it was the fastest way to restore fuel flow. | https://www.hsgac.senate.gov/wp-content/uploads/imo/media/doc/Testimony-Blount-2021-06-08.pdf | ✅ |
| 9 | Even with the decryption tool provided by the attackers, restoration was slow; Colonial Pipeline did not begin restarting operations until May 12, 2021, and normal fuel delivery took days longer. | https://www.hsgac.senate.gov/wp-content/uploads/imo/media/doc/Testimony-Blount-2021-06-08.pdf | ✅ |
| 10 | On May 9, 2021, the Federal Motor Carrier Safety Administration (FMCSA) issued a regional emergency declaration covering 17 states and Washington, D.C., lifting hours-of-service limits for fuel tanker drivers. | https://www.energy.gov/ceser/colonial-pipeline-cyber-incident | ✅ |
| 11 | On May 11, 2021, the U.S. EPA issued emergency fuel waivers to expand distributable gasoline supply across affected East Coast states, followed on May 12 by a targeted DHS Jones Act shipping waiver. | https://www.energy.gov/ceser/colonial-pipeline-cyber-incident | ✅ |
| 12 | On May 27, 2021, the U.S. Transportation Security Administration (TSA) issued Security Directive Pipeline-2021-01, mandating that critical pipeline operators report cyber incidents to CISA within 24 hours, designate a cybersecurity coordinator, and conduct gap assessments. | https://www.hsgac.senate.gov/wp-content/uploads/imo/media/doc/Testimony-Blount-2021-06-08.pdf | ✅ |
| 13 | On June 7, 2021, the U.S. Department of Justice and FBI announced the seizure of 63.7 Bitcoin (valued at approximately $2.3 million at the time of seizure), representing the bulk of the DarkSide affiliate's share of the 75 Bitcoin ransom. | https://www.justice.gov/archives/opa/pr/department-justice-seizes-23-million-cryptocurrency-paid-ransomware-extortionists-darkside | ✅ |
| 14 | The seizure warrant was authorized by U.S. Magistrate Judge Laurel Beeler in the Northern District of California (Case No. 3:21-mj-70945-LB). | https://www.justice.gov/archives/opa/pr/department-justice-seizes-23-million-cryptocurrency-paid-ransomware-extortionists-darkside | ✅ |
| 15 | Deputy Attorney General Lisa Monaco stated on June 7, 2021 that "following the money remains one of the most basic, yet powerful tools we have." The affidavit did not disclose how the FBI obtained the wallet's private key. | https://www.justice.gov/archives/opa/speech/dag-monaco-delivers-remarks-press-conference-darkside-attack-colonial-pipeline | ✅ |

## Legal & Editorial Guardrails

- Attribute DarkSide to FBI public statements; clearly state that the specific affiliate identity and the FBI's method of obtaining the private key were not disclosed in the seizure warrant.
- Presumption of innocence for any unconvicted individual; zero technical hacking instructions.

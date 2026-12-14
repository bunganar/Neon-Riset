# EP003 Research — NotPetya & Maersk (2017): The $10 Billion Cyberattack

Roadmap slot: Launch #3 · Roadmap Ep. 22 · Score 9.58/10.

## Anomaly & Stakes

- **Anomaly:** A single poisoned accounting-software update in Ukraine unleashed a destructive wiper disguised as ransomware that raced through global shipping giant A.P. Moller-Maersk in minutes, wiping 45,000 PCs and 4,000 servers and freezing 76 port terminals worldwide — only for the company to be saved by a single domain controller in Ghana knocked offline by a local power cut.
- **Stakes:** The White House estimated global damages at ~$10 billion; FedEx/TNT lost >$400 million; Saint-Gobain lost ~$384 million; Maersk lost $250–300 million; Mondelez settled a $100 million war-exclusion dispute in 2022; and pharmaceutical giant Merck fought a landmark $1.4 billion insurance lawsuit over "war exclusion" clauses until settling in January 2024.

## Verified Facts Table

| # | Fact | Primary Source URL | V |
|---|---|---|---|
| 1 | On June 27, 2017, NotPetya spread via a compromised update to Ukrainian tax accounting software M.E.Doc, weaponizing its legitimate update server to distribute the destructive payload. | https://www.justice.gov/archives/opa/pr/six-russian-gru-officers-charged-connection-worldwide-deployment-destructive-malware-and | ✅ |
| 2 | Once inside victim networks, NotPetya combined credential-harvesting tools with the leaked EternalBlue and EternalRomance exploits to self-propagate rapidly across corporate networks. | https://www.justice.gov/archives/opa/pr/six-russian-gru-officers-charged-connection-worldwide-deployment-destructive-malware-and | ✅ |
| 3 | CISA Technical Alert TA17-181A confirmed that although NotPetya displayed a ransom demand, it was actually a destructive wiper designed to overwrite master boot records, rendering systems unrecoverable even if a ransom was paid. | https://www.cisa.gov/news-events/alerts/2017/06/28/petya-ransomware-outbreak | ✅ |
| 4 | The DOJ indictment confirmed the installation key displayed on victims' screens was random data, meaning encrypted drives could never be unlocked. | https://www.justice.gov/archives/opa/press-release/file/1328521/dl | ✅ |
| 5 | Shipping giant A.P. Moller-Maersk suffered $250–300 million in losses, with 76 port terminals disrupted and 45,000 PCs, 4,000 servers, and 2,500 applications requiring reinstallation. | https://www.lrqa.com/en/insights/articles/notpetya-ransomware-attack-on-maersk-key-learnings/ | ✅ |
| 6 | Almost all of Maersk's ~150 synced domain controllers were wiped simultaneously; a single domain controller in Ghana survived because a local power outage had knocked it offline before the attack, enabling a 10-day infrastructure rebuild (detailed by Chairman Jim Hagemann Snabe at Davos in Jan 2018). | https://www.lrqa.com/en/insights/articles/notpetya-ransomware-attack-on-maersk-key-learnings/ | ✅ |
| 7 | Delivery giant FedEx (via its European subsidiary TNT Express) reported losses exceeding $400 million. | https://www.1kosmos.com/resources/security-glossary/notpetya | ✅ |
| 8 | French construction materials giant Saint-Gobain reported estimated financial losses of ~$384 million, while consumer goods maker Reckitt Benckiser cut Q2 sales estimates by 2% (~$130 million). | https://www.1kosmos.com/resources/security-glossary/notpetya | ✅ |
| 9 | Mondelez International had 1,700 servers and 24,000 laptops wiped (~$100 million in losses), leading to a 2018 lawsuit against Zurich American Insurance over a "war exclusion" clause that settled confidentially in late 2022. | https://www.reinsurancene.ws/mondelez-and-zurich-settle-100m-notpetya-lawsuit/ | ✅ |
| 10 | Heritage Valley Health System in Pittsburgh, Pennsylvania, was named in the DOJ indictment as a U.S. hospital network disrupted by NotPetya, forced to cancel elective surgeries and revert to paper records. | https://www.justice.gov/archives/opa/pr/six-russian-gru-officers-charged-connection-worldwide-deployment-destructive-malware-and | ✅ |
| 11 | On February 15, 2018, the UK National Cyber Security Centre (NCSC) and the White House publicly attributed NotPetya to the Russian military (GRU), with the White House estimating total global economic damage at ~$10 billion. | https://www.cyberscoop.com/notpetya-attribution-uk-us-russia/ | ✅ |
| 12 | On October 19, 2020, the U.S. Department of Justice unsealed a federal indictment charging six Russian military intelligence officers (GRU Unit 74455, widely tracked as Sandworm) for allegedly deploying NotPetya and other destructive malware. All six remain presumed innocent unless proven guilty in court. | https://www.justice.gov/archives/opa/pr/six-russian-gru-officers-charged-connection-worldwide-deployment-destructive-malware-and | ✅ |
| 13 | Pharmaceutical giant Merck & Co. suffered ~$1.4 billion in total losses (~$870M operational/revenue impact) and sued its insurers after they invoked a "hostile or warlike action" exclusion to deny ~$700 million of the claim. | https://www.propolicyholder.com/2024/01/merck-settlement-1-4-billion-coverage-dispute-notpetya-cyberattack-places-renewed-spotlight-war-exclusions-2024/ | ✅ |
| 14 | Both the New Jersey Superior Court Law Division and the Appellate Division (May 2023) ruled in Merck's favor, holding that traditional war exclusions apply to physical armed conflict rather than cyberattacks on commercial entities. | https://www.njcourts.gov/system/files/court-opinions/2023/a0335-22.pdf | ✅ |
| 15 | On January 23, 2024, the New Jersey Supreme Court dismissed the insurers' appeal with prejudice after Merck and its insurers reached a confidential settlement ending the $1.4 billion dispute, prompting insurers globally to rewrite cyber-war exclusions. | https://www.njcourts.gov/system/files/court-opinions/2024/088140_20240123.pdf | ✅ |
| 16 | Researcher Tom Johansmeyer highlighted an economic nuance: direct losses inside Ukraine itself were estimated far lower (~$560 million, ~0.5% of GDP) than the ~$10 billion collateral global spillover. | https://theloop.ecpr.eu/notpetya-ukraine-and-the-limits-of-economic-impact-from-cyber-attacks/ | ✅ |

## Legal & Editorial Guardrails

- Mandatory `"allegedly"` and presumption of innocence for the 6 indicted GRU Unit 74455 officers.
- Zero technical hacking instructions.

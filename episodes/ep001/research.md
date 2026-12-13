# EP001 Research — WannaCry (2017): The $10.69 Kill Switch

Roadmap slot: Launch #1 (Pilot) · Roadmap Ep. 21 · Score 9.84/10.
Source blueprint: `Riset_Produksi_Dokumenter_Serangan_Siber.pdf` (verified primary legal & audit sources through 2026).

## Anomaly & Stakes

- **Anomaly:** A global ransomware worm paralyzed hospitals across England, German railway boards, and 200,000+ machines across 150 countries in hours — and was halted accidentally by a 22-year-old researcher who spent $10.69 registering an unregistered gibberish domain.
- **Stakes:** Real-world physical consequences of unpatched legacy infrastructure (diverted A&E ambulances, 19,000+ cancelled NHS appointments, £92M NHS cost), plus the systemic dilemma of intelligence agencies stockpiling software vulnerabilities.

## Verified Facts Table

| # | Fact | Primary Source URL | V |
|---|---|---|---|
| 1 | On Friday, May 12, 2017 (~07:45 UTC), WannaCry 2.0 struck globally using EternalBlue (MS17-010 / CVE-2017-0144) targeting Windows SMBv1 on TCP port 445, paired with code adapted from DoublePulsar. | https://www.cisa.gov/news-events/alerts/2017/05/12/indicators-associated-wannacry-ransomware | ✅ |
| 2 | Microsoft urged administrators to stop using SMBv1 in September 2016 and issued critical security bulletin MS17-010 on March 14, 2017 — 59 days before the outbreak. | https://www.cisa.gov/news-events/alerts/2017/05/12/indicators-associated-wannacry-ransomware | ✅ |
| 3 | On April 14, 2017, the Shadow Brokers publicly leaked EternalBlue and DoublePulsar (allegedly developed by the NSA). | https://www.justice.gov/archives/opa/press-release/file/1092091/dl | ✅ |
| 4 | Prior to May 2017, NHS Digital conducted on-site cybersecurity assessments at 88 of England's 236 hospital trusts; not a single trust passed. | https://www.nao.org.uk/wp-content/uploads/2017/10/Investigation-WannaCry-cyber-attack-and-the-NHS.pdf | ✅ |
| 5 | UK NAO HC 414: at least 80 of 236 NHS trusts were affected (34 infected and locked out directly + 46 disrupted preventively), plus 603 primary care/other NHS bodies including 595 GP practices. | https://www.nao.org.uk/reports/investigation-wannacry-cyber-attack-and-the-nhs/ | ✅ |
| 6 | NHS England declared a national major incident at 4:00 p.m. on May 12, 2017; A&E departments in five regions (London, Essex, Hertfordshire, Hampshire, Cumbria) diverted ambulances. | https://www.nao.org.uk/reports/investigation-wannacry-cyber-attack-and-the-nhs/ | ✅ |
| 7 | UK DHSC (Oct 2018) estimated WannaCry cost the NHS £92 million (£19M lost care across >19,000 cancelled appointments + IT restoration costs). No NHS body reportedly paid a ransom. | https://questions-statements.parliament.uk/written-questions/detail/2018-10-18/181321/ | ✅ |
| 8 | Imperial College London retrospective study (PMC6775064) found no statistically significant spike in A&E mortality, while noting mortality is a crude measure of harm. | https://pmc.ncbi.nlm.nih.gov/articles/PMC6775064/ | ✅ |
| 9 | Globally, WannaCry hit 200,000+ computers across 150 countries (later UK/EU estimates ~300,000 machines), including Telefónica (Spain), Deutsche Bahn passenger displays (Germany), Renault Douai plant (France), and FedEx Windows systems. | https://www.ncsc.gov.uk/news/uk-supports-us-charges-against-north-korean-cyber-actors | ✅ |
| 10 | BSI President Arne Schönbohm stated: "The current attacks show how vulnerable our digital society is. It's a wake-up call for companies to finally take IT security seriously." | https://en.wikipedia.org/wiki/WannaCry_ransomware_attack | ✅ |
| 11 | Marcus Hutchins (22, MalwareTech, Devon, England, working for Kryptos Logic) and Proofpoint researcher Darien Huss inspected a sample and found an unregistered domain check (`iuqerfsodp9ifjaposdfjhgosurijfaewrwergwea.com`). | https://www.cisa.gov/news-events/alerts/2017/05/12/indicators-associated-wannacry-ransomware | ✅ |
| 12 | Shortly after 15:03 UTC on May 12, 2017, Hutchins registered the domain for $10.69 to sinkhole traffic; making the domain live accidentally triggered a built-in kill switch that terminated new infections (except machines behind corporate proxies unable to reach it). | https://www.theguardian.com/technology/2017/may/15/accidental-hero-who-halted-cyber-attack-is-22-year-old-english-blogger | ✅ |
| 13 | On May 13, 2017, Microsoft issued rare emergency patches for unsupported Windows XP. | https://www.cisa.gov/news-events/alerts/2017/05/12/indicators-associated-wannacry-ransomware | ✅ |
| 14 | On August 2, 2017, FBI agents arrested Marcus Hutchins in Las Vegas leaving DEF CON over a prior Wisconsin indictment for creating/distributing the Kronos banking Trojan; he pleaded guilty in 2019 and received time served + 1 year supervised release. | https://www.justice.gov/usao-edwi/pr/marcus-hutchins-pleads-guilty-creating-and-distributing-kronos-banking-trojan-and-upas | ✅ |
| 15 | FBI affidavit: victims of WannaCry Version 2 could not even unlock files after paying; ~330 victims paid >$140,000 total, traced through Tor into Monero on August 3, 2017. | https://www.justice.gov/archives/opa/press-release/file/1092091/dl | ✅ |
| 16 | In December 2017, the US, UK, AU, CA, NZ, and Japan publicly attributed WannaCry to North Korea (which denied involvement). White House advisor Tom Bossert called it "indiscriminately reckless" and said it "put lives at risk, not just money." | https://trumpwhitehouse.archives.gov/briefings-statements/press-briefing-on-the-attribution-of-the-wannacry-malware-attack-to-north-korea-121917/ | ✅ |
| 17 | DOJ 2018 complaint & Feb 2021 expanded indictment charged North Korean programmer Park Jin Hyok (allegedly tied to Lab 110 / Lazarus Group) over WannaCry, Sony Pictures (2014), and the $81M Bangladesh Bank theft (2016). Charges remain allegations; presumed innocent unless proven guilty. | https://www.justice.gov/usao-cdca/pr/north-korean-regime-backed-programmer-charged-conspiracy-conduct-multiple-cyberattacks | ✅ |
| 18 | Microsoft President Brad Smith compared a stockpiled exploit leaking to "the U.S. military having some of its Tomahawk missiles stolen." | https://mashable.com/article/microsoft-wannacry-nsa | ✅ |
| 19 | UK NAO head Sir Amyas Morse wrote: "It was a relatively unsophisticated attack and could have been prevented by the NHS following basic IT security best practice." | https://www.nao.org.uk/reports/investigation-wannacry-cyber-attack-and-the-nhs/ | ✅ |
| 20 | 2026 context: ENISA still ranks ransomware as the single most impactful cyber threat; Verizon 2026 DBIR summaries place ransomware in 48% of analyzed breaches; ransomware.live logged 8,558 leak-site victims by late October 2026. | https://eye.security/blog/european-cyber-threat-report/ | ✅ |

## Legal & Editorial Guardrails

- Mandatory `"allegedly"` and presumption of innocence for Park Jin Hyok / Lazarus Group / Lab 110.
- Marcus Hutchins's 2019 guilty plea (Kronos) is a final federal conviction.
- Zero technical hacking/exploitation instructions.

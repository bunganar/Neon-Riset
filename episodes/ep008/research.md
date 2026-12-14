# EP008 Research — SolarWinds (2020–2025): The Trojanized Software Update

Roadmap slot: Launch #8 · Roadmap Ep. 31 · Score 9.20/10.

## Anomaly & Stakes

- **Anomaly:** Instead of breaking through perimeter firewalls, operatives compromised SolarWinds' software build environment and inserted a digitally signed backdoor — SUNBURST — into legitimate Orion network-monitoring updates downloaded by up to 18,000 organizations out of ~300,000 customers.
- **Stakes:** Cybersecurity firm FireEye discovered the breach after its own red-team tools were stolen; at least 9 U.S. federal agencies and ~100 private-sector firms were compromised; CISA issued Emergency Directive 21-01; the U.S. and UK formally attributed the campaign to Russia's SVR (APT29); and on November 20, 2025, the SEC voluntarily dismissed its remaining civil enforcement claims against SolarWinds and CISO Timothy Brown *with prejudice*.

## Verified Facts Table

| # | Fact | Primary Source URL | V |
|---|---|---|---|
| 1 | During the spring and summer of 2020, operatives injected malicious code known as SUNBURST into legitimate, digitally signed SolarWinds Orion network monitoring software updates (versions 2019.4 HF 5 through 2020.2.1). | https://www.cisa.gov/news-events/cybersecurity-advisories/aa21-116a | ✅ |
| 2 | SolarWinds had roughly 300,000 customers worldwide; approximately 18,000 organizations downloaded the trojanized Orion software updates. | https://www.sec.gov/Archives/edgar/data/1739942/000162828320004628/swi-20201214.htm | ✅ |
| 3 | The trojanized update remained dormant for roughly two weeks after installation before initiating covert command-and-control communications disguised as legitimate Orion Improvement Program (OIP) traffic. | https://www.cisa.gov/news-events/cybersecurity-advisories/aa21-116a | ✅ |
| 4 | Cybersecurity firm FireEye disclosed in December 2020 that it had been breached by a nation-state actor that stole its red-team assessment tools, triggering the broader discovery of the SolarWinds Orion supply-chain compromise. | https://www.cisa.gov/news-events/directives/ed-21-01-mitigate-solarwinds-orion-code-compromise-closed | ✅ |
| 5 | On December 13, 2020, CISA issued Emergency Directive 21-01 ("Mitigate SolarWinds Orion Code Compromise"), ordering federal civilian executive branch agencies to immediately disconnect or power down affected Orion systems. | https://www.cisa.gov/news-events/directives/ed-21-01-mitigate-solarwinds-orion-code-compromise-closed | ✅ |
| 6 | U.S. officials later confirmed that at least 9 federal agencies and approximately 100 private-sector companies suffered follow-on compromises beyond merely downloading the update. | https://www.cisa.gov/news-events/alerts/2021/05/07/joint-ncsc-cisa-fbi-nsa-cybersecurity-advisory-russian-svr-activity | ✅ |
| 7 | Once inside select high-value networks, CISA reported that actors moved laterally into cloud environments by stealing Active Directory Federation Services (ADFS) token-signing certificates to forge SAML tokens ("Golden SAML"), bypassing multi-factor authentication. | https://www.cisa.gov/news-events/news/remediating-networks-affected-solarwinds-and-active-directorym365-compromise | ✅ |
| 8 | On April 15, 2021, the U.S. government formally attributed the SolarWinds Orion compromise to Russia's Foreign Intelligence Service (SVR), followed by joint advisories from CISA, FBI, NSA, and the UK National Cyber Security Centre (NCSC). | https://www.cisa.gov/news-events/alerts/2021/05/07/joint-ncsc-cisa-fbi-nsa-cybersecurity-advisory-russian-svr-activity | ✅ |
| 9 | CISA, FBI, and DHS urged organizations to adopt zero-trust architectures, stronger network segmentation, software bill of materials (SBOM) visibility, and centralized log correlation to detect post-compromise identity abuse. | https://www.cisa.gov/news-events/cybersecurity-advisories/aa21-116a | ✅ |
| 10 | In October 2023, the U.S. Securities and Exchange Commission (SEC) filed a civil enforcement lawsuit against SolarWinds Corp. and its Chief Information Security Officer, Timothy G. Brown, alleging misleading cybersecurity disclosures and internal control failures. | https://www.sec.gov/newsroom/press-releases/2023-227 | ✅ |
| 11 | In July 2024, a federal judge dismissed the majority of the SEC's claims against SolarWinds and Timothy Brown, narrowing the case significantly before trial. | https://corpgov.law.harvard.edu/2025/12/07/solarwinds-dismissed-what-the-secs-u-turn-signals-for-cyber-enforcement/ | ✅ |
| 12 | On November 20, 2025, following a joint stipulation, the SEC voluntarily dismissed its remaining claims against SolarWinds and CISO Timothy Brown *with prejudice*, bringing the landmark litigation to a close. | https://www.sec.gov/enforcement-litigation/litigation-releases/lr-26425 | ✅ |

## Legal & Editorial Guardrails

- Attribute SVR strictly per official April 15, 2021 U.S. government and UK NCSC statements.
- Accurately report the November 20, 2025 SEC dismissal *with prejudice* against SolarWinds and Timothy Brown.
- Zero technical exploitation instructions (describe Golden SAML and supply-chain concepts at high editorial level only).

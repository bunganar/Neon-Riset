# EP009 Research — Equifax (2017–2020): The "Entirely Preventable" Breach of 147 Million Records

Roadmap slot: Launch #9 · Roadmap Ep. 13 · Score 9.12/10.

## Anomaly & Stakes

- **Anomaly:** A publicly disclosed Apache Struts vulnerability (CVE-2017-5638) went unpatched on Equifax's online dispute portal for over two months, while an expired security certificate blinded Equifax's encrypted-traffic monitoring for 76 days.
- **Stakes:** Approximately 147 million names and dates of birth, 145 million Social Security numbers, and 209,000 payment card numbers stolen; a House Oversight Committee conclusion that the breach was "entirely preventable"; a $575 million to $700 million FTC/CFPB/states settlement (July 2019); and a February 10, 2020 DOJ indictment charging four alleged members of China's People's Liberation Army (PLA).

## Verified Facts Table

| # | Fact | Primary Source URL | V |
|---|---|---|---|
| 1 | On March 7, 2017, a critical vulnerability in Apache Struts (CVE-2017-5638) was publicly disclosed; Equifax issued an internal alert to over 400 personnel on March 9 instructing teams to patch within 48 hours, yet its Automated Consumer Interview System (ACIS) dispute portal remained unpatched. | https://oversight.house.gov/wp-content/uploads/2018/12/Equifax-Report.pdf | ✅ |
| 2 | On December 10, 2018, the U.S. House Committee on Oversight and Government Reform released its majority staff report concluding that Equifax failed to appreciate and mitigate observable security risks and that the breach was "entirely preventable." | https://oversight.house.gov/report/committee-releases-report-revealing-new-information-on-equifax-data-breach/ | ✅ |
| 3 | The House Oversight report found that Equifax allowed over 300 security certificates to expire — including 79 certificates used to monitor business-critical domains — blinding encrypted-traffic inspection while intruders operated inside the network for 76 days. | https://oversight.house.gov/report/committee-releases-report-revealing-new-information-on-equifax-data-breach/ | ✅ |
| 4 | According to the Federal Trade Commission's July 22, 2019 complaint and forensic findings, attackers stole approximately 147 million names and dates of birth, 145 million Social Security numbers, and 209,000 credit and debit card numbers; the FTC also noted plain-text administrative credentials and lack of network segmentation. | https://www.ftc.gov/business-guidance/blog/2019/07/575-million-equifax-settlement-illustrates-security-basics-your-business | ✅ |
| 5 | On July 22, 2019, Equifax agreed to pay at least $575 million — and up to $700 million — as part of a global settlement with the FTC, the Consumer Financial Protection Bureau (CFPB), and 50 U.S. states and territories, alongside mandatory board-certified security reforms. | https://www.ftc.gov/news-events/news/press-releases/2019/07/equifax-pay-575-million-part-settlement-ftc-cfpb-states-related-2017-data-breach | ✅ |
| 6 | On February 10, 2020, the U.S. Department of Justice unsealed an indictment in the Northern District of Georgia charging four alleged members of China's People's Liberation Army — Wu Zhiyong, Wang Qian, Xu Ke, and Liu Lei — with computer fraud, economic espionage, and wire fraud for the 2017 Equifax intrusion. | https://www.justice.gov/archives/opa/pr/chinese-military-personnel-charged-computer-fraud-economic-espionage-and-wire-fraud-hacking | ✅ |
| 7 | As stated by the Department of Justice, the indictment's details are allegations and all four defendants are presumed innocent unless proven guilty beyond a reasonable doubt in a court of law. | https://www.justice.gov/archives/opa/pr/chinese-military-personnel-charged-computer-fraud-economic-espionage-and-wire-fraud-hacking | ✅ |

## Legal & Editorial Guardrails

- Mandatory `"allegedly"` and explicit presumption of innocence for Wu Zhiyong, Wang Qian, Xu Ke, and Liu Lei.
- Attribute "entirely preventable" strictly to the December 2018 House Oversight Committee report and security findings to the FTC July 2019 settlement/complaint.
- Zero technical exploitation instructions.

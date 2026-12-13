# EP004 Research — Stuxnet (2010): The Digital Weapon That Broke Physical Machines

Roadmap slot: Launch #4 · Roadmap Ep. 9 · Score 9.36/10.

## Anomaly & Stakes

- **Anomaly:** Computer code crossed an air-gapped industrial network and physically tore apart roughly 1,000 nuclear centrifuges while replaying normal telemetry to operators in the control room.
- **Stakes:** The world's first widely documented cyber-physical weapon, using four Windows zero-days and stolen digital certificates — proving software could cause physical destruction once reserved for airstrikes.

## Verified Facts Table

| # | Fact | Primary Source URL | V |
|---|---|---|---|
| 1 | IAEA data and Institute for Science and International Security (ISIS) analysis (December 22, 2010) estimated roughly 1,000 of nearly 9,000 IR-1 centrifuges at Iran's Natanz enrichment facility were physically damaged and replaced. | https://isis-online.org/isis-reports/stuxnet-malware-and-natanz-update-of-isis-december-22-2010-reportsupa-href1 | ✅ |
| 2 | NATO CCDCOE and Symantec technical reports documented that Stuxnet exploited four separate Windows zero-day vulnerabilities — an extraordinary concentration of undisclosed flaws in a single piece of malware. | https://ccdcoe.org/uploads/2018/10/Falco2012_StuxnetFactsReport.pdf | ✅ |
| 3 | Stuxnet specifically targeted industrial control systems running Siemens STEP 7 software connected to Siemens S7-300 programmable logic controllers (PLCs), ignoring machines that did not match its exact target configuration. | https://ccdcoe.org/uploads/2018/10/Falco2012_StuxnetFactsReport.pdf | ✅ |
| 4 | To bypass Windows security checks and appear legitimate, Stuxnet's drivers were digitally signed using stolen valid certificates from two Taiwanese hardware companies: Realtek Semiconductor and JMicron Technology. | https://ccdcoe.org/uploads/2018/10/Falco2012_StuxnetFactsReport.pdf | ✅ |
| 5 | Stuxnet spread across air-gapped networks via removable USB drives, then altered centrifuge rotor speeds while playing back pre-recorded normal operating data to disguise the sabotage from control-room engineers. | https://www.afcea.org/committees/cyber/documents/thehistoryofstuxnet.pdf | ✅ |
| 6 | Legal/editorial boundary: While widely attributed by cybersecurity researchers and journalists to state-level intelligence actors, no government has issued an official admission and no court has ruled on Stuxnet's authorship. Attribution must remain framed as "widely attributed" / "alleged". | https://isis-online.org/isis-reports/stuxnet-malware-and-natanz-update-of-isis-december-22-2010-reportsupa-href1 | ✅ |

## Legal & Editorial Guardrails

- Strictly frame attribution as "widely attributed" / "alleged" (no official admission or court verdict).
- Zero technical hacking instructions.

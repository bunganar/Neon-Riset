# EP004 Research — Stuxnet (2010): The Digital Weapon That Broke Physical Machines

Roadmap slot: Launch #4 · Roadmap Ep. 9 · Score 9.36/10.

## Anomaly & Stakes

- **Anomaly:** Computer code crossed an air-gapped industrial network and physically tore apart roughly 1,000 nuclear centrifuges while replaying normal telemetry to operators in the control room.
- **Stakes:** The world's first widely documented cyber-physical weapon, using four Windows zero-days and stolen digital certificates — proving software could cause physical destruction once reserved for airstrikes.

## Verified Facts Table

| # | Fact | Primary Source URL | V |
|---|---|---|---|
| 1 | IAEA safeguard data analyzed by the Institute for Science and International Security (ISIS, December 22, 2010) showed roughly 984 (commonly rounded to ~1,000) of nearly 9,000 IR-1 centrifuges at Iran's Natanz Fuel Enrichment Plant were decommissioned and replaced between late 2009 and early 2010. | https://isis-online.org/isis-reports/stuxnet-malware-and-natanz-update-of-isis-december-22-2010-reportsupa-href1 | ✅ |
| 2 | On June 17, 2010, small Belarusian antivirus firm VirusBlokAda (analyst Sergey Ulasen) became the first organization to discover and report the Stuxnet worm after flagging a shortcut LNK anomaly. | https://ccdcoe.org/uploads/2018/10/Falco2012_StuxnetFactsReport.pdf | ✅ |
| 3 | Symantec's *W32.Stuxnet Dossier* and NATO CCDCOE documented that Stuxnet exploited four separate Windows zero-day vulnerabilities — including the Windows Shell LNK flaw for USB propagation and privilege-escalation flaws. | https://ccdcoe.org/uploads/2018/10/Falco2012_StuxnetFactsReport.pdf | ✅ |
| 4 | To install kernel-mode rootkit drivers without triggering Windows warnings, Stuxnet's drivers were digitally signed using stolen valid certificates from two Taiwanese hardware firms in Hsinchu Science Park: Realtek Semiconductor and JMicron Technology. | https://ccdcoe.org/uploads/2018/10/Falco2012_StuxnetFactsReport.pdf | ✅ |
| 5 | Earlier variant **Stuxnet 0.5** operated between 2007 and mid-2009 using a different sabotage strategy (closing isolation valves rather than altering rotor speeds) before expiring. | https://www.afcea.org/committees/cyber/documents/thehistoryofstuxnet.pdf | ✅ |
| 6 | Stuxnet spread across air-gapped networks via removable USB flash drives and local network shares, remaining dormant on machines that did not match its exact target configuration. | https://www.afcea.org/committees/cyber/documents/thehistoryofstuxnet.pdf | ✅ |
| 7 | The worm specifically hunted for engineering workstations running Siemens SIMATIC WinCC / STEP 7 software connected to Siemens S7-315 and S7-417 programmable logic controllers (PLCs). | https://ccdcoe.org/uploads/2018/10/Falco2012_StuxnetFactsReport.pdf | ✅ |
| 8 | Stuxnet checked that connected frequency converters (variable-frequency drives, such as Fararo Paya and Vacon units) operated in the high-frequency range characteristic of IR-1 centrifuges (nominal 1,064 Hz). | https://ccdcoe.org/uploads/2018/10/Falco2012_StuxnetFactsReport.pdf | ✅ |
| 9 | Once verified, Stuxnet periodically spiked frequency converters to 1,410 Hz for 15 minutes and then dropped them to 2 Hz, inducing mechanical resonance and structural fatigue in centrifuge rotors. | https://ccdcoe.org/uploads/2018/10/Falco2012_StuxnetFactsReport.pdf | ✅ |
| 10 | Simultaneously, Stuxnet intercepted sensor feedback and replayed pre-recorded normal operating telemetry back to control-room operators so the sabotage went undetected. | https://www.afcea.org/committees/cyber/documents/thehistoryofstuxnet.pdf | ✅ |
| 11 | Symantec telemetry up to late September 2010 recorded approximately 100,000 unique infected hosts globally across more than 155 countries. | https://ccdcoe.org/uploads/2018/10/Falco2012_StuxnetFactsReport.pdf | ✅ |
| 12 | Roughly 58% to 60% of all infected hosts globally were located in Iran — and roughly 67% to 68% of infected systems running Siemens STEP 7 software were in Iran, confirming the geographic target. | https://ccdcoe.org/uploads/2018/10/Falco2012_StuxnetFactsReport.pdf | ✅ |
| 13 | Stuxnet's main 2010 versions contained a built-in self-kill/expiration date set for June 24, 2012, after which the worm stopped spreading. | https://ccdcoe.org/uploads/2018/10/Falco2012_StuxnetFactsReport.pdf | ✅ |
| 14 | NATO CCDCOE (Falco, 2012) characterized Stuxnet as a watershed "superworm" that inaugurated the era of cyber-physical warfare, proving digital code could inflict kinetic damage. | https://ccdcoe.org/uploads/2018/10/Falco2012_StuxnetFactsReport.pdf | ✅ |
| 15 | Legal/editorial boundary: While widely attributed by cybersecurity researchers and journalists to state-level intelligence programs, no government has issued an official admission and no court has adjudicated Stuxnet's authorship. Attribution must remain framed as "widely attributed" / "alleged". | https://isis-online.org/isis-reports/stuxnet-malware-and-natanz-update-of-isis-december-22-2010-reportsupa-href1 | ✅ |

## Legal & Editorial Guardrails

- Strictly frame attribution as "widely attributed" / "alleged" (no official admission or court verdict).
- Zero technical hacking instructions.

# EP010 Research — The Morris Worm (1988–1991): The First Internet Worm & Landmark CFAA Ruling

Roadmap slot: Launch #10 · Roadmap Ep. 1 · Score 9.00/10.

## Anomaly & Stakes

- **Anomaly:** At 8:30 p.m. on November 2, 1988, 23-year-old Cornell computer science graduate student Robert Tappan Morris released a self-replicating program from an MIT computer to gauge the size of the early Internet — but a 1-in-7 reinfection calculation caused the worm to copy itself relentlessly, crashing roughly 6,000 computers (~10% of the ~60,000 machines on ARPANET).
- **Stakes:** DARPA funded the creation of the first CERT Coordination Center at Carnegie Mellon University; cleanup costs ranged from $200 to $53,000 per facility; and *United States v. Morris*, 928 F.2d 504 (2d Cir. 1991), produced the first major felony conviction under the Computer Fraud and Abuse Act (18 U.S.C. § 1030(a)(5)(A)), resulting in 3 years of probation, 400 hours of community service, and a $10,050 fine — becoming the first U.S. federal court ruling to reference "the Internet."

## Verified Facts Table

| # | Fact | Primary Source URL | V |
|---|---|---|---|
| 1 | At approximately 8:30 p.m. EST on November 2, 1988, 23-year-old Cornell University Ph.D. student Robert Tappan Morris released a self-replicating worm from an MIT computer to disguise its origin. | https://scholarship.richmond.edu/cgi/viewcontent.cgi?article=1091&context=jolt | ✅ |
| 2 | Morris told investigators and courts he intended to demonstrate the inadequacy of current security measures on computer networks without interfering with normal operations. | https://law.justia.com/cases/federal/appellate-courts/F3/435/204/641847/ | ✅ |
| 3 | Concerned that system administrators might fake an infection marker to block his worm, Morris programmed it to reinfect an already-infected machine roughly 1 out of every 7 times. | https://scholarship.richmond.edu/cgi/viewcontent.cgi?article=1091&context=jolt | ✅ |
| 4 | That 1-in-7 reinfection rate proved far too aggressive: machines ran multiple copies simultaneously, exhausting CPU and memory until roughly 6,000 of the ~60,000 computers connected to the early Internet (~10%) crashed or became unusable. | https://www.fbi.gov/history/famous-cases/morris-worm | ✅ |
| 5 | Court records documented four propagation vectors across VAX and Sun-3 Unix systems: flaws in Sendmail debug mode and the Finger daemon, trusted-host configurations, and dictionary password guessing. | https://law.justia.com/cases/federal/appellate-courts/F3/435/204/641847/ | ✅ |
| 6 | Major universities, military installations, and research labs — including MIT, UC Berkeley, Harvard, Stanford, and NASA Ames — disconnected from the network to purge the worm. | https://scholarship.richmond.edu/cgi/viewcontent.cgi?article=1091&context=jolt | ✅ |
| 7 | Realizing the worm was spiraling out of control, Morris asked a friend to post an anonymous apology and fix instructions over the network — but the network was already so clogged that the warning arrived too late. | https://scholarship.richmond.edu/cgi/viewcontent.cgi?article=1091&context=jolt | ✅ |
| 8 | Cleanup and recovery costs were estimated in court records at between $200 and $53,000 per affected facility, plus thousands of hours of lost engineering time. | https://law.justia.com/cases/federal/appellate-courts/F3/435/204/641847/ | ✅ |
| 9 | In response to the crisis, DARPA established the first Computer Emergency Response Team (CERT Coordination Center) at Carnegie Mellon University later in November 1988. | https://www.fbi.gov/history/famous-cases/morris-worm | ✅ |
| 10 | Morris was indicted in 1989 and convicted in 1990 in the U.S. District Court for the Northern District of New York under 18 U.S.C. § 1030(a)(5)(A) (the Computer Fraud and Abuse Act of 1986). | https://scholarship.richmond.edu/cgi/viewcontent.cgi?article=1091&context=jolt | ✅ |
| 11 | Morris was sentenced to three years of probation, 400 hours of community service, a $10,050 fine, and the costs of supervision (avoiding prison time). | https://scholarship.richmond.edu/cgi/viewcontent.cgi?article=1091&context=jolt | ✅ |
| 12 | On March 7, 1991, in *United States v. Morris*, 928 F.2d 504 (2d Cir. 1991), the U.S. Court of Appeals for the Second Circuit affirmed the conviction, holding that the CFAA required intentional unauthorized access — not intent to cause damage — and becoming the first U.S. court opinion to refer to "the Internet." | https://law.justia.com/cases/federal/appellate-courts/F3/435/204/641847/ | ✅ |

## Legal & Editorial Guardrails

- Final adjudicated federal conviction and Second Circuit appellate ruling (*United States v. Morris*, 928 F.2d 504 (2d Cir. 1991)).
- Mention historical vectors (Sendmail, Finger, trusted hosts, password guessing) strictly at high documentary level with zero technical exploitation instructions.

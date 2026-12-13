# EP010 Research — The Morris Worm (1988–1991): The First Internet Worm & Landmark CFAA Ruling

Roadmap slot: Launch #10 · Roadmap Ep. 1 · Score 9.00/10.

## Anomaly & Stakes

- **Anomaly:** On November 2, 1988, Cornell computer science graduate student Robert Tappan Morris released a self-replicating program from MIT designed to gauge the size of the early Internet — but a single 1-in-7 reinfection calculation caused the worm to copy itself relentlessly, crashing thousands of university and military computers.
- **Stakes:** *United States v. Morris*, 928 F.2d 504 (2d Cir. 1991), produced the first major felony conviction under the Computer Fraud and Abuse Act (18 U.S.C. § 1030(a)(5)(A)), resulted in 3 years of probation, 400 hours of community service, and a $10,050 fine, and became the first U.S. federal court ruling to reference "the Internet."

## Verified Facts Table

| # | Fact | Primary Source URL | V |
|---|---|---|---|
| 1 | In November 1988, Cornell University Ph.D. student Robert Tappan Morris created and released a self-replicating worm from an MIT computer to disguise its origin, intending to demonstrate security weaknesses without interfering with normal operations. | https://en.wikipedia.org/wiki/United_States_v._Morris_(1991) | ✅ |
| 2 | To prevent machines from faking infection to block the worm, Morris programmed it to reinfect an already-infected computer roughly one out of every seven times — a miscalculation that caused runaway replication and rendered computers at over 6,000 educational and military sites unusable. | https://scholarship.richmond.edu/cgi/viewcontent.cgi?article=1091&context=jolt | ✅ |
| 3 | The worm spread across Unix systems using four vectors documented in court records: flaws in Sendmail and Finger, trusted-host configurations, and password guessing. Cleanup costs were estimated between $200 and $53,000 per affected facility. | https://en.wikipedia.org/wiki/United_States_v._Morris_(1991) | ✅ |
| 4 | Realizing the worm was spiraling out of control, Morris asked a friend to send an anonymous apology and fix instructions over the network — but the network was already so clogged by the worm that the message arrived too late. | https://scholarship.richmond.edu/cgi/viewcontent.cgi?article=1091&context=jolt | ✅ |
| 5 | Morris was convicted in the U.S. District Court for the Northern District of New York under 18 U.S.C. § 1030(a)(5)(A) (the Computer Fraud and Abuse Act) and sentenced to three years of probation, 400 hours of community service, a $10,050 fine, and the costs of supervision. | https://scholarship.richmond.edu/cgi/viewcontent.cgi?article=1091&context=jolt | ✅ |
| 6 | On March 7, 1991, in *United States v. Morris*, 928 F.2d 504 (2d Cir. 1991), the Second Circuit affirmed the conviction, ruling that the CFAA required intentional unauthorized access — not intent to cause damage — and becoming the first U.S. court opinion to refer to "the Internet." | https://law.justia.com/cases/federal/appellate-courts/F3/435/204/641847/ | ✅ |

## Legal & Editorial Guardrails

- Final adjudicated federal conviction and Second Circuit appellate ruling (*United States v. Morris*, 928 F.2d 504 (2d Cir. 1991)).
- Mention historical vectors (Sendmail, Finger, trusted hosts, password guessing) strictly at high documentary level with zero technical exploitation instructions.

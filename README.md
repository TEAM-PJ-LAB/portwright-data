# Portwright data

Measured results of Portwright, a tool that ports upstream Linux CVE fixes onto
vendor kernels, against other tools on held-out tasks.

Site: https://team-pj-lab.github.io/portwright-data/

## Files

| File | What |
|---|---|
| `data/ea-summary.json` | E-A (porting) per set and tool: tasks, claims, correct (C), wrong (W), exact match (E), claimed but build fails (F), wall time, score, paired tests vs Portwright |
| `data/ea-s2.json`, `ea-s5.json`, `ea-s3.json` | one row per task: outcome per tool (`correct`, `wrong`, `no_claim`), exact match, build result, seconds; Portwright wrong claims carry a hand review |
| `data/eb-summary.json` | E-B (detection) preliminary scores per tool, pooled and per tree (auto-scored units; labels pending) |
| `data/meta.json` | update date, engine versions, experiment status |

Tools: `b2n` = Portwright without an LLM, `b0` = `git am -3`, `b7` = TSBPort.
A claim is correct when it matches the real backport under the registered judge;
score = (correct - wrong) / tasks. Sets: S2 = TSBPort/FixMorph datasets (100),
S5 = CIP SLTS backports on 4.4/4.19 (150), S3 = FixMorph dataset (350; a paid
sample of 100 is also reported). The sets are held out: the engine was never
tuned on them, and they are not re-run after a fix.

## License

Copyright (c) 2026 Bugeon Park. See LICENSE.

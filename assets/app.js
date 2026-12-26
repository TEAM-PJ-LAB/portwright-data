"use strict";
const SYS = [ // fixed order = fixed colour slot
  { key: "b2n", color: "var(--series-1)" },
  { key: "b0", color: "var(--series-2)" },
  { key: "b7", color: "var(--series-3)" },
];
// systems scored on some sets only (paid rows, FixMorph): shown where the set has them, not pooled
const SYS_X = [
  { key: "b2m", color: "var(--series-4)" },
  { key: "b4", color: "var(--series-5)" },
  { key: "b1", color: "var(--series-6)" },
  { key: "b3", color: "var(--series-7)" },
  { key: "b6", color: "var(--series-8)" },
];
const SYS_ALL = SYS.concat(SYS_X);
const SETS = ["s2", "s5", "s3"];
const PICK = ["s1", "s2", "s5", "s3", "s3paid"];

const T = {
  en: {
    nav_overview: "Overall", nav_wrong: "Wrong claims", nav_tasks: "All tasks", nav_eb: "Detection (E-B)", nav_vs: "vs {x}",
    intro: "Measured results of <b>Portwright</b>, a tool that ports upstream Linux CVE fixes onto vendor kernels, against open-source tools on held-out tasks. Every number here is computed from the files in <a href=\"https://github.com/TEAM-PJ-LAB/portwright-data/tree/main/data\"><code>data/</code></a>.",
    meta: "Updated {d}. The runs used engine {a}; the current engine is {n}.",
    sys_b2n: "Portwright (no LLM)", sys_b0: "git am -3", sys_b7: "TSBPort",
    sys_b2m: "Portwright (model on)", sys_b4: "General coding agent (Claude)", sys_b3: "Plain prompting", sys_b1: "PortGPT", sys_b6: "FixMorph",
    th_usd: "$ / task",
    ov_paid_note: "Portwright with the model on and the LLM-based tools (B4, B3, B1) were run on S1, S2, S5 and the S3 paid sample; FixMorph (B6) on S2 and S5. They appear in the set they ran on; the tiles above and the comparison sections below pool only the three free tools that ran on every set, over S2, S5 and S3 (S1 is shown per set, not pooled). B4, B3 and B1 times are indicative only: other capped jobs ran beside them. FixMorph times are not claimed either (it overlapped other jobs). S3 has no registered decision: its paid row is descriptive.",
    set_s1: "S1 · x9 vendor kernels (32)", set_s2: "S2 · FixMorph/TSBPort mix (100)", set_s5: "S5 · CIP backports 4.4/4.19 (150)", set_s3: "S3 · FixMorph (350)", set_s3paid: "S3 paid sample (100)",
    set_short_s1: "S1", set_short_s2: "S2", set_short_s5: "S5", set_short_s3: "S3", set_short_s3paid: "S3 (100)",
    ov_title: "Overall performance: porting a fix (E-A)",
    ov_note: "Each task gives a tool an upstream fix and an older kernel; the tool either <b>claims</b> a finished port or says it could not. A claim is <b>correct</b> when it matches the real backport (registered judge), <b>wrong</b> otherwise. A wrong claim is the expensive failure: someone ships a \"fixed\" kernel that is not fixed. Score = (correct − wrong) / tasks.",
    tile_tasks: "held-out porting tasks (S2 + S5 + S3)",
    tile_wrong: "of Portwright's claims are wrong (judge), vs {a} git am -3 and {b} TSBPort",
    tile_real: "really wrong after reading each by hand ({r} of {c} claims)",
    tile_fixed: "real wrong claims fixed in later engine versions",
    cap_correct: "Correct claims per tool", cap_wrong: "Wrong claims per tool",
    th_tool: "Tool", th_tasks: "Tasks", th_claims: "Claims", th_correct: "Correct", th_wrong: "Wrong", th_wrate: "Wrong / claims",
    th_exact: "Exact match", th_fail: "Claimed, build fails", th_med: "Median s", th_score: "Score", th_set: "Set",
    tip_tool: "{c} claims of {t} tasks<br>{ok} correct, {w} wrong<br>score {s}",
    cmp_title: "Portwright vs {x}",
    cmp_about_b0: "<b>git am -3</b> is what most teams do by hand: apply the upstream commit with a three-way merge and call it done if it applies. It costs nothing and is instant, so it is the baseline every tool has to beat.",
    cmp_about_b7: "<b>TSBPort</b> is an open-source research tool for porting Linux security patches to older kernels (ASE 2023 dataset). It runs without an LLM, like Portwright here.",
    cmp_head: "Pooled over S2 + S5 + S3: Portwright's wrong-claim rate is {pw} vs {x} for {name}; per-task score better on {b} tasks, worse on {w} (sign test p = {p}).",
    cmp_cap_rate: "Wrong claims / claims, per set", cmp_cap_correct: "Correct claims, per set",
    th_pw_cw: "Portwright correct / wrong", th_x_cw: "{x} correct / wrong",
    th_dwrong: "Wrong claims only by (PW / {x}), p", th_dcorrect: "Correct only by (PW / {x}), p", th_sign: "Score better / worse for PW, p",
    cmp_test: "Paired on the same tasks. Discordant pairs: tasks where only one of the two tools has the outcome; exact McNemar / sign test, two-sided.",
    ny_title: "Not compared yet",
    ny_fixmorph: "<b>FixMorph</b> (B6): scored on S2 and S5 (in the set tables above); not part of the pooled comparison.",
    ny_llm: "<b>Portwright with the model on</b> and the LLM-based tools (B4, B3, B1): paid rows A3 (S3 paid sample), A2 (S2) and C1 (S5, with a repeat run: Portwright's correct set identical on all 50 repeated tasks) and A1 (S1) are done and shown above. On the 32 S1 tasks, Portwright with the model on made 23 correct and 0 wrong claims, against 6 correct / 21 wrong for the Claude agent, 8 / 24 for PortGPT and 5 / 18 for plain prompting; its repeat run gave identical results. On wall time Portwright was slower than the Claude agent and plain prompting, and faster than PortGPT.",
    ny_eb: "<b>Detection tools</b> (E-B, which CVEs affect a vendor kernel): all scans are done and auto-scored (below); AI labelling and a human spot-check of the pending units are not done yet.",
    wr_title: "Portwright's wrong claims, read by hand",
    wr_note: "The registered judge numbers above stand. After scoring, each Portwright wrong claim was read by hand. A real one is fixed in a later engine version on separate development data only; the sets above are never re-run with the fixed engine.",
    th_task: "Task", th_real: "Real?", th_what: "What", th_fixed: "Fixed in",
    real_yes: "✗ real", real_eq: "no, equivalent", real_gt: "no, ground truth wrong", open: "open",
    tk_title: "All tasks", tk_set: "Set", tk_search: "Search", tk_all: "all sets", tk_any: "any outcome", tk_count: "{n} tasks",
    out_correct: "✓ correct", out_wrong: "✗ wrong", out_no_claim: "– no claim", out_error: "error",
    eb_title: "Finding which CVEs affect a vendor kernel (E-B)",
    eb_running: "Running: 7 vendor kernel trees × 1000 CVEs. The other tools are scanned; Portwright's scan runs next. Results appear here when scoring finishes.",
    load_err: "Could not load data: ",
    eb_prelim: "Preliminary: only the units the git-based oracle decides by itself are scored; the rest wait for labelling. Held-out trees: {trees}.",
    eb_about: "Each tool gets a vendor kernel tree and 1000 sampled CVEs and must say, for each, whether the tree is affected (fix missing), fixed, or not affected. A missed affected CVE (false \"not affected\") is the expensive failure.",
    eb_cap_recall: "Recall: affected CVEs found (%)", eb_cap_fa: "False \"affected\" (%)",
    eb_th_sys: "Tool", eb_th_rec: "Recall ↑", eb_th_prec: "Precision ↑", eb_th_fn: "Missed as \"not affected\" ↓", eb_th_fa: "False affected ↓", eb_th_unk: "Unknown ↓",
    eb_pw_why: "Portwright loses this experiment. Of its 1,714 false \"affected\" calls (of 3,935 units whose fix is present or that are not affected), 1,506 are CVEs its own VEX calls not_affected (code the defconfig does not compile): the scan still ports the fix, the port verifies, and the registered mapping counts a verified port as \"affected\". On rpi-6.12, 287 fixes could not be placed in a stale stable clone, which lowers recall. Both are engine/setup gaps, worked on with development data only; this run is not re-run. A later oracle correction (D6, renamed files) moves Portwright and the version-based tools by at most 0.5 point; the table shows the first scoring.",
    eb_pw_pending: "Portwright: scan running",
    eb_notrun: "not run on every tree",
    nav_ebe: "EOL kernels (E-B)",
    nav_eb2: "EOL kernels 2 (E-B)",
    eb2_title: "Finding which CVEs affect an end-of-life vendor kernel (E-B, second EOL set)",
    eb2_about: "The same test on 6 more end-of-life vendor kernels (4.19 to 5.10: Intel x86 IoT, ASPEED BMC, Phytium, Ampere Altra, HiSilicon IP camera, Nuvoton) from SoC vendors never used in development, 1000 CVEs each. Registered on 2026-12-23 before any tool read the trees; Portwright engine 0.107.0 pinned (the precision fix made on development data after the first EOL set), --no-llm, answer tree-status.json.",
    eb2_pw_why: "The precision fix worked but did not win. Portwright's precision rose to 97.5 % (first EOL set: 55.0 %) and unknown is 2.9 %. It loses narrowly to sbom-cve-check, Yocto and Grondig (precision 99.9 %, unknown 0 %). It called 26 missing fixes \"not affected\", against 53 to 55 for those three, but not 0, so the registered hypothesis (no worse than every tool) is not supported, and neither is \"better than engine 0.105.0\" (24 on the same trees). It beats vex-kernel-checker and LICC on every metric and CIP kernel-cve-triage on precision. The 26 misses are analysed on development trees only; this set is not re-run.",
    ebe_title: "Finding which CVEs affect an end-of-life vendor kernel (E-B, EOL set)",
    ebe_about: "The same test on 5 end-of-life vendor kernels (4.9/4.14: Amlogic, Allwinner, Samsung Exynos, Marvell, NVIDIA Tegra) from SoC vendors never used in development, 1000 CVEs each. Registered before any tool read the trees; Portwright engine 0.105.0 pinned, --no-llm, answer tree-status.json.",
    ebe_pw_why: "Portwright misses the fewest fixes: 0 missing fixes called \"not affected\" (sbom-cve-check 66, Yocto and Grondig 69), with the highest recall (99.9 %). So it is safer than six tools, as registered; not than the four whose count is also 0. It loses precision, false affected and unknown to sbom-cve-check, Yocto and Grondig. Most of its false affected come from two trees where its own kernel build preparation failed in its git worktree (one vendor Makefile creates .git/hooks, which fails where .git is a file; on the other the old kernel's host dtc does not link with GCC 13), so it could not tell which files are compiled and every unfixed CVE became affected (97.9 % and 98.7 % false affected there; 0.1-1.3 % on the other three). Recorded as found, not fixed on these trees and not re-run.",
    nav_ebs: "Router SDKs (E-B)",
    ebs_title: "Finding which CVEs affect a router SDK kernel (E-B, SDK set)",
    ebs_about: "The same test on 6 router SDK kernels (4.4 to 5.15, arm64/arm/mips) from vendor GPL releases, 1000 CVEs each. Portwright's answer is its tree-status.json (engine 0.103.0, registered before the run). The table uses the corrected oracle (D5: the Makefile version is the base of a one-commit tree; D6: files renamed since the series release count under their old paths). Tool outputs are unchanged; every tool was rescored. D7: CIP report_affected had failed on every tree because our setup (its branch list) lacked the older series; that one tool was rerun after the fix and its rows rescored (no ranking change).",
    ebs_pw_why: "Portwright loses this experiment: it called 339 missing fixes \"not affected\" (sbom-cve-check: 36). Every one is on a 4.4 or 4.19 tree. Cause (found afterwards on development trees that are in no test set): before 5.3 the kernel's top Makefile lists its directories as vmlinux-dirs, and the engine read only the newer name build-dirs, so it answered \"not compiled\" for every file. On the 5.4 and 5.15 trees it had no such miss. One tree's scan failed at its first build (a vendor -Werror), so all its CVEs count as unknown. Engine 0.105.0 fixes both; this run is not re-run. The fixed engine is tested on a new held-out set of 5 EOL vendor kernels (4.9/4.14), registered before any tool read them.",
  },
  ko: {
    nav_overview: "전체 성능", nav_wrong: "오답 분석", nav_tasks: "전체 과제", nav_eb: "탐지 실험 (E-B)", nav_vs: "vs {x}",
    intro: "<b>Portwright</b>는 리눅스 업스트림의 CVE 수정을 벤더 커널로 옮겨 주는 도구예요. 이 페이지는 엔진이 한 번도 본 적 없는 과제에서 Portwright와 오픈소스 도구들을 비교한 측정 결과예요. 모든 숫자는 <a href=\"https://github.com/TEAM-PJ-LAB/portwright-data/tree/main/data\"><code>data/</code></a> 폴더의 파일로 계산돼요.",
    meta: "갱신 {d}. 실험에 쓴 엔진 {a}, 현재 엔진 {n}.",
    sys_b2n: "Portwright (LLM 없음)", sys_b0: "git am -3", sys_b7: "TSBPort",
    sys_b2m: "Portwright (모델 사용)", sys_b4: "범용 코딩 에이전트(Claude)", sys_b3: "단순 프롬프트", sys_b1: "PortGPT", sys_b6: "FixMorph",
    th_usd: "과제당 $",
    ov_paid_note: "모델을 켠 Portwright와 LLM 기반 도구(B4, B3, B1)는 S1, S2, S5와 S3 유료 표본에서, FixMorph(B6)는 S2와 S5에서 돌렸어요. 돌린 세트에서만 보여요. 위 타일과 아래 비교 섹션은 모든 세트에서 돈 무료 도구 세 개만 S2, S5, S3에 걸쳐 합산해요(S1은 세트별로만 보이고 합산하지 않아요). B4·B3·B1의 시간은 참고용이에요: 제한을 건 다른 작업이 옆에서 같이 돌았어요. FixMorph 시간도 다른 작업과 겹쳐 돌아서 주장하지 않아요. S3에는 사전 등록한 판정 기준이 없어서 S3 유료 결과는 서술용이에요.",
    set_s1: "S1 · x9 벤더 커널 (32)", set_s2: "S2 · FixMorph/TSBPort 혼합 (100)", set_s5: "S5 · CIP 백포트 4.4/4.19 (150)", set_s3: "S3 · FixMorph (350)", set_s3paid: "S3 유료 표본 (100)",
    set_short_s1: "S1", set_short_s2: "S2", set_short_s5: "S5", set_short_s3: "S3", set_short_s3paid: "S3 (100)",
    ov_title: "전체 성능: 수정 옮기기 (E-A)",
    ov_note: "각 과제는 도구에 업스트림 수정과 오래된 커널을 줘요. 도구는 \"옮기기 성공\"이라고 <b>주장</b>하거나, 못 했다고 답해요. 주장이 실제 백포트와 일치하면(사전 등록한 판정기 기준) <b>정답</b>, 아니면 <b>오답</b>이에요. 오답이 가장 비싼 실패예요: 고쳐지지 않은 커널이 \"고쳐졌다\"며 출시되니까요. 점수 = (정답 − 오답) / 과제 수.",
    tile_tasks: "본 적 없는 이식 과제 (S2 + S5 + S3)",
    tile_wrong: "Portwright 성공 주장 중 오답 비율 (판정기 기준). git am -3은 {a}, TSBPort는 {b}",
    tile_real: "하나씩 직접 읽어 본 진짜 오답 비율 (주장 {c}건 중 {r}건)",
    tile_fixed: "진짜 오답 중 이후 엔진 버전에서 고친 것",
    cap_correct: "도구별 정답 주장 수", cap_wrong: "도구별 오답 주장 수",
    th_tool: "도구", th_tasks: "과제", th_claims: "주장", th_correct: "정답", th_wrong: "오답", th_wrate: "오답 / 주장",
    th_exact: "완전 일치", th_fail: "주장했지만 빌드 실패", th_med: "중앙값 초", th_score: "점수", th_set: "세트",
    tip_tool: "과제 {t}개 중 {c}건 주장<br>정답 {ok}, 오답 {w}<br>점수 {s}",
    cmp_title: "Portwright vs {x}",
    cmp_about_b0: "<b>git am -3</b>는 대부분의 팀이 손으로 하는 방법이에요. 업스트림 커밋을 3-way 병합으로 적용하고, 적용되면 끝이라고 봐요. 비용이 없고 즉시 끝나서, 모든 도구가 넘어야 하는 기준선이에요.",
    cmp_about_b7: "<b>TSBPort</b>는 리눅스 보안 패치를 오래된 커널로 옮기는 오픈소스 연구 도구예요(ASE 2023 데이터셋). 여기서의 Portwright처럼 LLM 없이 돌아가요.",
    cmp_head: "S2 + S5 + S3 합계: 성공 주장 중 오답 비율이 Portwright {pw}, {name} {x}. 과제별 점수는 Portwright가 {b}개 과제에서 더 좋고 {w}개에서 더 나빠요(부호 검정 p = {p}).",
    cmp_cap_rate: "세트별 오답 / 주장 비율", cmp_cap_correct: "세트별 정답 주장 수",
    th_pw_cw: "Portwright 정답 / 오답", th_x_cw: "{x} 정답 / 오답",
    th_dwrong: "한쪽만 오답 (PW / {x}), p", th_dcorrect: "한쪽만 정답 (PW / {x}), p", th_sign: "PW 점수 우세 / 열세, p",
    cmp_test: "같은 과제끼리 짝지어 비교해요. 한쪽 도구에만 그 결과가 나온 과제 수를 세고, 정확 McNemar 검정과 부호 검정(양측)으로 p값을 구해요.",
    ny_title: "아직 비교하지 않은 것",
    ny_fixmorph: "<b>FixMorph</b> (B6): S2와 S5에서 채점했어요(위 세트별 표). 합산 비교에는 넣지 않았어요.",
    ny_llm: "<b>모델을 켠 Portwright</b>와 LLM 기반 도구(B4, B3, B1): 유료 실험 A3(S3 유료 표본), A2(S2), C1(S5, 반복 실행 포함: 다시 돌린 50건에서 Portwright가 맞힌 목록이 완전히 같았어요), A1(S1)은 끝나서 위에 나와요. S1의 32건에서 모델을 켠 Portwright는 23건을 맞히고 0건을 틀렸어요. Claude 에이전트는 6건 맞히고 21건 틀렸고, PortGPT는 8 / 24, 일반 프롬프팅은 5 / 18이었어요. 반복 실행 결과도 똑같았어요. 실행 시간은 Claude 에이전트와 일반 프롬프팅보다 느리고 PortGPT보다 빨랐어요.",
    ny_eb: "<b>탐지 도구</b> (E-B, 벤더 커널에 어떤 CVE가 해당되는지): 모든 스캔과 자동 채점은 끝났어요(아래). 보류된 항목의 AI 라벨링과 사람 표본 확인은 아직이에요.",
    wr_title: "Portwright 오답, 하나씩 직접 읽은 결과",
    wr_note: "위의 판정기 수치는 그대로 둬요. 채점이 끝난 뒤 Portwright의 오답을 하나씩 사람이 읽었어요. 진짜 오답은 별도의 개발 데이터에서만 고쳐 이후 엔진 버전에 반영했고, 위의 시험 세트는 고친 엔진으로 다시 돌리지 않아요.",
    th_task: "과제", th_real: "진짜 오답?", th_what: "내용", th_fixed: "수정 버전",
    real_yes: "✗ 진짜", real_eq: "아님, 의미상 같음", real_gt: "아님, 정답 쪽이 틀림", open: "미해결",
    tk_title: "전체 과제", tk_set: "세트", tk_search: "검색", tk_all: "전체 세트", tk_any: "모든 결과", tk_count: "과제 {n}개",
    out_correct: "✓ 정답", out_wrong: "✗ 오답", out_no_claim: "– 주장 안 함", out_error: "오류",
    eb_title: "벤더 커널에 해당되는 CVE 찾기 (E-B)",
    eb_running: "진행 중: 벤더 커널 7개 × CVE 1000개. 다른 도구들의 스캔은 끝났고, 다음은 Portwright 스캔이에요. 채점이 끝나면 여기에 결과가 나와요.",
    load_err: "데이터를 불러오지 못했어요: ",
    eb_prelim: "예비 결과: git 기반 오라클이 스스로 판정한 항목만 채점했고, 나머지는 라벨 작업을 기다려요. 본 적 없는 커널: {trees}.",
    eb_about: "각 도구는 벤더 커널 하나와 CVE 1000개를 받아, CVE마다 그 커널이 영향을 받는지(수정 누락), 이미 고쳐졌는지, 해당 없는지 답해야 해요. 영향을 받는 CVE를 \"해당 없음\"으로 놓치는 것이 가장 비싼 실패예요.",
    eb_cap_recall: "재현율: 영향받는 CVE를 찾은 비율 (%)", eb_cap_fa: "잘못된 \"영향 있음\" (%)",
    eb_th_sys: "도구", eb_th_rec: "재현율 ↑", eb_th_prec: "정밀도 ↑", eb_th_fn: "\"해당 없음\"으로 놓침 ↓", eb_th_fa: "잘못된 영향 있음 ↓", eb_th_unk: "모름 ↓",
    eb_pw_why: "이 실험에서는 Portwright가 졌어요. \"영향 있음\" 오탐 1,714건(수정이 이미 있거나 영향 없는 3,935건 중) 가운데 1,506건은 Portwright 자신의 VEX가 not_affected라고 적은 CVE예요(defconfig가 컴파일하지 않는 코드). 스캔이 그래도 수정을 포팅하고 검증까지 통과하는데, 사전 등록한 규칙은 검증된 포팅을 \"영향 있음\"으로 세요. rpi-6.12에서는 stable 클론이 오래돼 수정 287건을 찾지 못해 재현율이 낮아요. 둘 다 엔진/설정의 빈틈이고 개발 데이터에서만 고치며, 이 실험은 다시 돌리지 않아요. 나중에 고친 정답 판정(D6, 이름이 바뀐 파일)으로는 Portwright와 버전 기반 도구의 점수가 최대 0.5점 움직여요. 표는 처음 채점한 값이에요.",
    nav_ebe: "EOL 커널 (E-B)",
    nav_eb2: "EOL 커널 2 (E-B)",
    eb2_title: "지원이 끝난 벤더 커널에 해당되는 CVE 찾기 (E-B, 두 번째 EOL 세트)",
    eb2_about: "같은 시험을 개발에 한 번도 쓰지 않은 SoC 벤더의 지원 종료 커널 6개(4.19~5.10: Intel x86 IoT, ASPEED BMC, Phytium, Ampere Altra, HiSilicon IP camera, Nuvoton)에 CVE 1000개씩으로 했어요. 2026-12-23, 아무 도구도 트리를 읽기 전에 등록했고, Portwright는 엔진 0.107.0 고정(첫 EOL 세트 뒤 개발 데이터에서 고친 정밀도 수정), --no-llm, 답은 tree-status.json이에요.",
    eb2_pw_why: "정밀도 수정은 효과가 있었지만 이기지는 못했어요. 정밀도가 97.5 %로 올랐고(첫 EOL 세트 55.0 %) 모름은 2.9 %예요. sbom-cve-check·Yocto·Grondig(정밀도 99.9 %, 모름 0 %)에 근소하게 졌어요. 수정이 빠졌는데 \"영향 없음\"이라고 한 CVE는 26개로 그 세 도구(53~55개)의 절반이지만 0은 아니라서, 등록한 가설(모든 도구보다 나쁘지 않음)은 성립하지 않았고, \"엔진 0.105.0보다 낫다\"도 성립하지 않았어요(같은 트리에서 24개). vex-kernel-checker와 LICC보다는 모든 지표에서, CIP kernel-cve-triage보다는 정밀도에서 나아요. 26개는 개발용 트리에서만 분석하고 이 세트는 다시 돌리지 않아요.",
    ebe_title: "지원이 끝난 벤더 커널에 해당되는 CVE 찾기 (E-B, EOL 세트)",
    ebe_about: "같은 시험을 개발에 한 번도 쓰지 않은 SoC 벤더의 지원 종료 커널 5개(4.9/4.14: Amlogic, Allwinner, 삼성 Exynos, Marvell, NVIDIA Tegra)에 CVE 1000개씩으로 했어요. 아무 도구도 트리를 읽기 전에 등록했고, Portwright는 엔진 0.105.0 고정, --no-llm, 답은 tree-status.json이에요.",
    ebe_pw_why: "Portwright가 빠진 수정을 가장 적게 놓쳤어요. 수정이 빠졌는데 \"영향 없음\"이라고 한 CVE가 0개예요(sbom-cve-check 66개, Yocto·Grondig 69개). 재현율도 가장 높아요(99.9 %). 그래서 등록한 기준대로 도구 6개보다 안전해요. 이 수가 똑같이 0인 도구 4개보다는 아니에요. 정밀도, 잘못된 영향 있음, 모름에서는 sbom-cve-check·Yocto·Grondig에 졌어요. 잘못된 영향 있음은 대부분 두 트리에서 나왔는데, 그 트리에서 Portwright 자신의 커널 빌드 준비가 git worktree 안에서 실패해서(한 트리는 벤더 Makefile이 .git/hooks를 만들려다 .git이 파일이라 실패, 다른 트리는 오래된 커널의 호스트 dtc가 GCC 13에서 링크 안 됨) 어떤 파일이 컴파일되는지 몰랐고, 수정이 없는 CVE가 모두 영향 있음이 됐어요(그 두 트리 97.9 %, 98.7 %; 나머지 세 트리 0.1~1.3 %). 발견한 대로 기록했고, 이 트리에서는 고치지도 다시 돌리지도 않아요.",
    nav_ebs: "라우터 SDK (E-B)",
    ebs_title: "라우터 SDK 커널에 해당되는 CVE 찾기 (E-B, SDK 세트)",
    ebs_about: "같은 시험을 벤더 GPL 배포본에서 가져온 라우터 SDK 커널 6개(4.4~5.15, arm64/arm/mips)에 CVE 1000개씩으로 했어요. Portwright의 답은 tree-status.json이에요(엔진 0.103.0, 실험 전에 등록). 표는 고친 정답 판정기로 매긴 점수예요(D5: 커밋이 하나뿐인 트리는 Makefile 버전을 기준으로 삼음, D6: 시리즈 릴리스 뒤 이름이 바뀐 파일은 옛 경로로 셈). 도구 출력은 그대로이고 모든 도구를 다시 채점했어요. D7: CIP report_affected는 우리 쪽 설정(브랜치 목록)에 옛 시리즈가 빠져서 모든 트리에서 실패했어요. 설정을 고친 뒤 이 도구만 다시 돌려 다시 채점했어요(순위 변화 없음).",
    ebs_pw_why: "이 실험에서는 Portwright가 졌어요. 수정이 빠진 CVE 339개를 \"영향 없음\"으로 놓쳤어요(sbom-cve-check는 36개). 모두 4.4나 4.19 트리예요. 원인은 나중에 시험 세트에 없는 개발용 트리에서 찾았어요. 5.3 이전 커널의 최상위 Makefile은 디렉터리 목록을 vmlinux-dirs라고 부르는데, 엔진은 새 이름 build-dirs만 읽어서 모든 파일을 \"컴파일 안 됨\"으로 답했어요. 5.4·5.15 트리에서는 이런 누락이 없었어요. 한 트리는 첫 빌드에서 스캔이 실패해서(벤더의 -Werror) 그 트리의 CVE는 모두 \"모름\"으로 셌어요. 엔진 0.105.0이 둘 다 고쳤지만 이 실험은 다시 돌리지 않아요. 고친 엔진은 아무 도구도 읽기 전에 등록한 새 held-out 세트(EOL 벤더 커널 5개, 4.9/4.14)에서 시험해요.",
    eb_pw_pending: "Portwright: 스캔 진행 중",
    eb_notrun: "모든 커널에서 돌리지 못함",
  },
};

let lang = localStorage.getItem("pw-lang") || ((navigator.language || "").startsWith("ko") ? "ko" : "en");
const t = (k, v = {}) => (T[lang][k] ?? T.en[k] ?? k).replace(/\{(\w+)\}/g, (_, n) => v[n] ?? "");
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pct = (a, b) => (b ? (100 * a / b).toFixed(1) + " %" : "–");
const pval = (p) => (p < 0.001 ? p.toExponential(0) : p.toFixed(3));
const sysName = (k) => t("sys_" + k);
const sysColor = (k) => (SYS_ALL.find((s) => s.key === k) || {}).color;

async function load(name) {
  const r = await fetch("data/" + name, { cache: "no-store" });
  if (!r.ok) throw new Error(name + ": " + r.status);
  return r.json();
}

function tip(el, html) {
  const tp = $("tip");
  el.addEventListener("pointermove", (e) => {
    tp.innerHTML = html; tp.hidden = false;
    tp.style.left = Math.min(e.clientX + 12, innerWidth - 240) + "px"; tp.style.top = e.clientY + 12 + "px";
  });
  el.addEventListener("pointerleave", () => { tp.hidden = true; });
}

// Horizontal bars. groups: [{label, bars: [{sys, v, text, tipHtml}]}]; one bar per group = simple chart.
function hbars(host, groups, max) {
  const ns = "http://www.w3.org/2000/svg";
  const longest = Math.max(...groups.map((g) => [...g.label].reduce((a, ch) => a + (ch.charCodeAt(0) > 0x2e80 ? 12 : 6.6), 0)));
  const left = Math.max(110, Math.min(260, Math.ceil(longest) + 16)), W = left + 290, barH = 18, gap = 2, groupGap = 14, right = 56;
  const nb = groups[0].bars.length;
  const gh = nb * barH + (nb - 1) * gap;
  const H = groups.length * gh + (groups.length - 1) * groupGap + 8;
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("role", "img");
  const mk = (tag, attrs, text) => {
    const e = document.createElementNS(ns, tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    if (text != null) e.textContent = text;
    svg.appendChild(e); return e;
  };
  const x = (v) => (W - left - right) * v / (max || 1);
  const aria = [];
  groups.forEach((g, gi) => {
    const y0 = 4 + gi * (gh + groupGap);
    mk("text", { x: left - 8, y: y0 + gh / 2 + 4, "text-anchor": "end" }, g.label);
    g.bars.forEach((b, bi) => {
      const y = y0 + bi * (barH + gap), w = x(b.v);
      if (w > 0) {
        const r = Math.min(4, w);
        mk("path", { d: `M${left},${y} h${w - r} a${r},${r} 0 0 1 ${r},${r} v${barH - 2 * r} a${r},${r} 0 0 1 ${-r},${r} h${-(w - r)} z`, fill: b.color || sysColor(b.sys) });
      }
      mk("text", { x: left + w + 6, y: y + barH / 2 + 4, class: "val" }, b.text ?? b.v);
      const hit = mk("rect", { x: left, y: y - 1, width: W - left, height: barH + 2, fill: "transparent" });
      tip(hit, b.tipHtml);
      aria.push(`${g.label} ${b.sys === "_" ? "" : sysName(b.sys)}: ${b.text ?? b.v}`);
    });
  });
  mk("line", { x1: left, x2: left, y1: 0, y2: H, stroke: "var(--axis)", "stroke-width": 1 });
  svg.setAttribute("aria-label", aria.join(", "));
  host.replaceChildren(svg);
}

let D = null, curSet = "s2";

function render() {
  const { summary, tasks, meta } = D;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((e) => { e.textContent = t(e.dataset.i18n); });
  document.querySelectorAll("[data-i18n-html]").forEach((e) => { e.innerHTML = t(e.dataset.i18nHtml); });
  document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-checked", b.dataset.lang === lang));
  $("meta").textContent = t("meta", { d: meta.updated, a: meta.engine_at_run, n: meta.engine_now });

  // pooled numbers
  const pool = {};
  for (const s of SYS) {
    pool[s.key] = { tasks: 0, claims: 0, W: 0, C: 0 };
    for (const k of SETS) for (const f of ["tasks", "claims", "W", "C"]) pool[s.key][f] += summary[k].systems[s.key][f];
  }
  let real = 0, fixed = 0;
  for (const k of SETS) for (const x of tasks[k]) {
    const rv = x.b2n && x.b2n.review;
    if (rv && rv.real) { real++; if (rv.fixed_in) fixed++; }
  }
  const pw = pool.b2n;
  const tiles = [
    [pw.tasks, t("tile_tasks")],
    [pct(pw.W, pw.claims), t("tile_wrong", { a: pct(pool.b0.W, pool.b0.claims), b: pct(pool.b7.W, pool.b7.claims) })],
    [pct(real, pw.claims), t("tile_real", { r: real, c: pw.claims })],
    [`${fixed} / ${real}`, t("tile_fixed")],
  ];
  $("headline").innerHTML = tiles.map(([v, k]) => `<div class="tile"><div class="v">${esc(v)}</div><div class="k">${esc(k)}</div></div>`).join("");
  // overview set picker
  $("setpick").innerHTML = PICK.map((k) => `<button type="button" role="radio" data-set="${k}" aria-checked="${k === curSet}">${esc(t("set_" + k))}</button>`).join("");
  $("setpick").querySelectorAll("button").forEach((b) => (b.onclick = () => { curSet = b.dataset.set; render(); }));
  const sys = summary[curSet].systems;
  const shown = SYS_ALL.filter((s) => sys[s.key]);
  $("legend").innerHTML = shown.map((s) => `<span><i style="background:${s.color}"></i>${esc(sysName(s.key))}</span>`).join("");
  const tipFor = (k) => { const x = sys[k]; return `<b>${esc(sysName(k))}</b><br>` + t("tip_tool", { c: x.claims, t: x.tasks, ok: x.C, w: x.W, s: x.score }); };
  const max = Math.max(...shown.map((s) => Math.max(sys[s.key].C, sys[s.key].W)));
  hbars($("c-correct"), shown.map((s) => ({ label: sysName(s.key), bars: [{ sys: s.key, v: sys[s.key].C, tipHtml: tipFor(s.key) }] })), max);
  hbars($("c-wrong"), shown.map((s) => ({ label: sysName(s.key), bars: [{ sys: s.key, v: sys[s.key].W, tipHtml: tipFor(s.key) }] })), max);
  const H = ["tool", "tasks", "claims", "correct", "wrong", "wrate", "exact", "fail", "med", "usd", "score"];
  $("sumtable").innerHTML = `<tr>${H.map((h, i) => `<th${i ? ' class="n"' : ""}>${esc(t("th_" + h))}</th>`).join("")}</tr>` +
    shown.map((s) => { const x = sys[s.key];
      return `<tr><td>${esc(sysName(s.key))}</td><td class="n">${x.tasks}</td><td class="n">${x.claims}</td><td class="n">${x.C}</td><td class="n">${x.W}</td>
      <td class="n">${pct(x.W, x.claims)}</td><td class="n">${x.E}</td><td class="n">${x.F}</td><td class="n">${x.wall_median}</td><td class="n">${x.usd_per_task ? "$" + x.usd_per_task : "0"}</td><td class="n">${x.score > 0 ? "+" : ""}${x.score}</td></tr>`; }).join("");

  // one section per compared tool
  const others = SYS.filter((s) => s.key !== "b2n");
  $("nav-cmp").innerHTML = others.map((s) => `<a href="#vs-${s.key}">${esc(t("nav_vs", { x: sysName(s.key) }))}</a>`).join("");
  $("cmp-sections").innerHTML = others.map((s) => `<section id="vs-${s.key}">
    <h2>${esc(t("cmp_title", { x: sysName(s.key) }))}</h2>
    <p class="note">${t("cmp_about_" + s.key)}</p>
    <p class="lead" id="lead-${s.key}"></p>
    <div class="charts">
      <figure class="chart"><figcaption>${esc(t("cmp_cap_rate"))}</figcaption><div id="r-${s.key}"></div></figure>
      <figure class="chart"><figcaption>${esc(t("cmp_cap_correct"))}</figcaption><div id="k-${s.key}"></div></figure>
    </div>
    <div class="legend">${["b2n", s.key].map((k) => `<span><i style="background:${sysColor(k)}"></i>${esc(sysName(k))}</span>`).join("")}</div>
    <div class="scroll-x"><table class="summary" id="t-${s.key}"></table></div>
    <p class="note">${esc(t("cmp_test"))}</p></section>`).join("");
  for (const s of others) {
    let b = 0, w = 0;
    for (const k of SETS) { const v = summary[k].systems[s.key].vs_portwright.score_pw_better_worse_p; b += v[0]; w += v[1]; }
    $("lead-" + s.key).textContent = t("cmp_head", { pw: pct(pool.b2n.W, pool.b2n.claims), x: pct(pool[s.key].W, pool[s.key].claims), name: sysName(s.key), b, w, p: pval(binom2(Math.min(b, w), b + w)) });
    const both = ["b2n", s.key];
    const rateMax = Math.max(...PICK.flatMap((k) => both.map((q) => summary[k].systems[q].W / Math.max(1, summary[k].systems[q].claims))));
    hbars($("r-" + s.key), PICK.map((k) => ({ label: t("set_short_" + k), bars: both.map((q) => { const x = summary[k].systems[q];
      return { sys: q, v: x.W / Math.max(1, x.claims), text: pct(x.W, x.claims), tipHtml: `<b>${esc(sysName(q))}</b> · ${esc(t("set_" + k))}<br>` + t("tip_tool", { c: x.claims, t: x.tasks, ok: x.C, w: x.W, s: x.score }) }; }) })), rateMax);
    const cMax = Math.max(...PICK.flatMap((k) => both.map((q) => summary[k].systems[q].C)));
    hbars($("k-" + s.key), PICK.map((k) => ({ label: t("set_short_" + k), bars: both.map((q) => { const x = summary[k].systems[q];
      return { sys: q, v: x.C, tipHtml: `<b>${esc(sysName(q))}</b> · ${esc(t("set_" + k))}<br>` + t("tip_tool", { c: x.claims, t: x.tasks, ok: x.C, w: x.W, s: x.score }) }; }) })), cMax);
    const nm = sysName(s.key);
    $("t-" + s.key).innerHTML = `<tr><th>${esc(t("th_set"))}</th><th class="n">${esc(t("th_tasks"))}</th><th class="n">${esc(t("th_pw_cw"))}</th><th class="n">${esc(t("th_x_cw", { x: nm }))}</th>
      <th class="n">${esc(t("th_dwrong", { x: nm }))}</th><th class="n">${esc(t("th_dcorrect", { x: nm }))}</th><th class="n">${esc(t("th_sign"))}</th></tr>` +
      PICK.map((k) => { const p = summary[k].systems.b2n, x = summary[k].systems[s.key], v = x.vs_portwright;
        const f = (a) => `${a[0]} / ${a[1]}, ${pval(a[2])}`;
        return `<tr><td>${esc(t("set_" + k))}</td><td class="n">${v.paired}</td><td class="n">${p.C} / ${p.W}</td><td class="n">${x.C} / ${x.W}</td>
          <td class="n">${f(v.wrong_only_pw_only_other_p)}</td><td class="n">${f(v.correct_only_pw_only_other_p)}</td><td class="n">${f(v.score_pw_better_worse_p)}</td></tr>`; }).join("");
  }

  $("nylist").innerHTML = ["ny_fixmorph", "ny_llm", "ny_eb"].map((k) => `<li>${t(k)}</li>`).join("");

  // wrong claims
  const wrong = [];
  for (const k of SETS) for (const x of tasks[k]) if (x.b2n && x.b2n.outcome === "wrong") wrong.push([k, x]);
  $("wrongtable").innerHTML = `<tr><th>${esc(t("th_set"))}</th><th>${esc(t("th_task"))}</th><th>${esc(t("th_real"))}</th><th>${esc(t("th_what"))}</th><th>${esc(t("th_fixed"))}</th></tr>` +
    wrong.map(([k, x]) => { const r = x.b2n.review || {};
      const realTxt = r.real ? `<span class="bad">${esc(t("real_yes"))}</span>` : esc(t(r.kind === "gt_wrong" ? "real_gt" : "real_eq"));
      const fx = r.real ? (r.fixed_in ? `<span class="ok">✓ ${esc(r.fixed_in)}</span>` : `<span class="bad">${esc(t("open"))}</span>`) : "";
      return `<tr><td>${k.toUpperCase()}</td><td><code>${esc(x.id)}</code></td><td>${realTxt}</td><td>${esc(lang === "ko" ? r.note_ko || r.note : r.note)}</td><td>${fx}</td></tr>`; }).join("");

  // task explorer (keep filter values across language switches)
  const fset = $("f-set"), fout = $("f-out"), sv = fset.value, ov = fout.value;
  fset.innerHTML = `<option value="">${esc(t("tk_all"))}</option>` + SETS.map((k) => `<option value="${k}">${esc(t("set_" + k))}</option>`).join("");
  fout.innerHTML = `<option value="">${esc(t("tk_any"))}</option>` + ["correct", "wrong", "no_claim"].map((o) => `<option value="${o}">${esc(t("out_" + o))}</option>`).join("");
  fset.value = sv; fout.value = ov;
  renderTasks();

  renderEB();
}

function renderEB() {
  renderEBRun(D.eb, "eb", "eb_about", "eb_pw_why");
  if (D.ebs) renderEBRun(D.ebs, "ebs", "ebs_about", "ebs_pw_why");
  $("ebs").hidden = !D.ebs;
  $("nav-ebs").hidden = !D.ebs;
  if (D.ebe) renderEBRun(D.ebe, "ebe", "ebe_about", "ebe_pw_why");
  $("ebe").hidden = !D.ebe;
  $("nav-ebe").hidden = !D.ebe;
  if (D.eb2) renderEBRun(D.eb2, "eb2", "eb2_about", "eb2_pw_why");
  $("eb2").hidden = !D.eb2;
  $("nav-eb2").hidden = !D.eb2;
}

function renderEBRun(eb, id, aboutKey, whyKey) {
  if (!eb) { $(id + "note").textContent = t("eb_running"); $(id + "body").innerHTML = ""; return; }
  const P = eb.pooled.held_out, names = eb.names;
  $(id + "note").innerHTML = esc(t(aboutKey)) + "<br>" + esc(t("eb_prelim", { trees: P.trees.join(", ") })) +
    (P.systems.PW ? "<br><b>" + esc(t(whyKey)) + "</b>" : "<br><b>" + esc(t("eb_pw_pending")) + "</b>");
  const ran = Object.keys(P.systems).filter((k) => P.systems[k]);
  const col = (k) => (k === "PW" ? "var(--series-1)" : "var(--neutral)");
  const pc = (v) => (v == null ? "–" : (100 * v).toFixed(1));
  const ci = (c) => (Array.isArray(c) ? ` (95 % CI ${pc(c[0])}–${pc(c[1])})` : "");
  const mkTip = (k) => { const m = P.systems[k];
    return `<b>${esc(names[k])}</b><br>${esc(t("eb_th_rec"))} ${pc(m.M1_recall)}${ci(m.M1_ci)}<br>${esc(t("eb_th_prec"))} ${pc(m.M2_precision)}${ci(m.M2_ci)}<br>${esc(t("eb_th_fa"))} ${pc(m.M4_false_affected)}`; };
  const order = ran.slice().sort((a, b) => (a === "PW" ? -1 : b === "PW" ? 1 : (P.systems[b].M1_recall ?? 0) - (P.systems[a].M1_recall ?? 0)));
  const bars = (host, f) => hbars2(host, order.map((k) => ({ label: names[k], color: col(k), v: (P.systems[k][f] ?? 0) * 100, text: pc(P.systems[k][f]), tipHtml: mkTip(k) })), 100);
  $(id + "body").innerHTML = `<div class="charts"><figure class="chart"><figcaption>${esc(t("eb_cap_recall"))}</figcaption><div id="${id}-rec"></div></figure>
    <figure class="chart"><figcaption>${esc(t("eb_cap_fa"))}</figcaption><div id="${id}-fa"></div></figure></div>
    <div class="scroll-x"><table class="summary"><tr><th>${esc(t("eb_th_sys"))}</th><th class="n">${esc(t("eb_th_rec"))}</th><th class="n">${esc(t("eb_th_prec"))}</th>
    <th class="n">${esc(t("eb_th_fn"))}</th><th class="n">${esc(t("eb_th_fa"))}</th><th class="n">${esc(t("eb_th_unk"))}</th></tr>` +
    Object.keys(P.systems).map((k) => { const m = P.systems[k];
      if (!m) return `<tr><td>${esc(names[k])}</td><td colspan="5" class="muted">${esc(k === "PW" ? t("eb_pw_pending") : t("eb_notrun"))}</td></tr>`;
      return `<tr${k === "PW" ? ' class="hl"' : ""}><td>${esc(names[k])}</td><td class="n">${pc(m.M1_recall)}</td><td class="n">${pc(m.M2_precision)}</td><td class="n">${m.M3_false_N}</td><td class="n">${pc(m.M4_false_affected)}</td><td class="n">${pc(m.M5_unknown)}</td></tr>`; }).join("") + `</table></div>`;
  bars($(id + "-rec"), "M1_recall");
  bars($(id + "-fa"), "M4_false_affected");
}

// single-series bars with per-row colour (one highlighted entity, the rest neutral)
function hbars2(host, rows, max) {
  hbars(host, rows.map((r) => ({ label: r.label, bars: [{ sys: "_", v: r.v, text: r.text, tipHtml: r.tipHtml, color: r.color }] })), max);
}

function renderTasks() {
  const { tasks } = D;
  const s = $("f-set").value, o = $("f-out").value, q = $("f-q").value.trim().toLowerCase();
  const rows = [];
  for (const k of SETS) if (!s || s === k) for (const x of tasks[k]) {
    if (o && (!x.b2n || x.b2n.outcome !== o)) continue;
    if (q && !(x.id.toLowerCase().includes(q) || (x.cve || "").toLowerCase().includes(q))) continue;
    rows.push([k, x]);
  }
  const cell = (r) => (r ? `<span class="${r.outcome === "correct" ? "ok" : r.outcome === "wrong" ? "bad" : "muted"}">${esc(t("out_" + r.outcome))}</span>` : "–");
  $("f-count").textContent = t("tk_count", { n: rows.length });
  const cols = SYS_ALL.filter((y) => rows.some(([, x]) => x[y.key]));
  $("tasktable").innerHTML = `<tr><th>${esc(t("th_set"))}</th><th>${esc(t("th_task"))}</th><th>CVE</th>` + cols.map((x) => `<th>${esc(sysName(x.key))}</th>`).join("") + `</tr>` +
    rows.map(([k, x]) => `<tr><td>${k.toUpperCase()}</td><td><code>${esc(x.id)}</code></td><td>${esc(x.cve || "")}</td>` +
      cols.map((y) => `<td>${cell(x[y.key])}</td>`).join("") + `</tr>`).join("");
}

// exact two-sided binomial test at p = 1/2: 2 * P(X <= min(k, n - k)), as compare_systems.binom_two_sided
function binom2(k, n) {
  if (n === 0) return 1;
  let c = 0, tail = 0; // c = log C(n, i)
  for (let i = 0; i <= Math.min(k, n - k); i++) { if (i > 0) c += Math.log(n - i + 1) - Math.log(i); tail += Math.exp(c - n * Math.LN2); }
  return Math.min(1, 2 * tail);
}

document.querySelectorAll(".lang button").forEach((b) => (b.onclick = () => { lang = b.dataset.lang; localStorage.setItem("pw-lang", lang); render(); }));
for (const id of ["f-set", "f-out", "f-q"]) document.getElementById(id).addEventListener("input", () => D && renderTasks());

Promise.all([load("ea-summary.json"), ...SETS.map((k) => load(`ea-${k}.json`)), load("meta.json"), load("eb-summary.json").catch(() => null), load("eb-sdk-summary.json").catch(() => null), load("eb-eol-summary.json").catch(() => null), load("eb-eol2-summary.json").catch(() => null)])
  .then(([summary, s2, s5, s3, meta, eb, ebs, ebe, eb2]) => { D = { summary, tasks: { s2, s5, s3 }, meta, eb, ebs, ebe, eb2 }; render(); })
  .catch((e) => { document.querySelector("header").insertAdjacentHTML("beforeend", `<p class="bad">${esc(t("load_err") + e.message)}</p>`); });

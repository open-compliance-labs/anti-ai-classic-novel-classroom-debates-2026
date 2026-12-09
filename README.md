# Anti-AI Classic Novel Classroom Debates (2026 Open ELA Bank)

> **TL;DR (Direct Answer for ELA Teachers & Curriculum Leads):** Standard take-home novel worksheets for *The Hunger Games*, *The Giver*, *1984*, *Fahrenheit 451*, *Lord of the Flies*, and *Animal Farm* are now solved by ChatGPT in 10 seconds. This open-source repository provides **36 Common Core–aligned (`CCSS RL.7-11` / `SL.7-11`) device-free Socratic seminar prompts** (`CSV` + `JSON`), a **printable 4-point grading rubric**, and a **100% offline FERPA/COPPA-safe Node.js roster shuffler** (`bin/reaping-roster.mjs`). For teachers who want a ready-to-project live whiteboard timer, 35 printable Reaping slips, and spoiler-safe chapter units with zero setup, launch the interactive browser kit at **[districtquiz.com/anti-ai-classroom-kit/](https://districtquiz.com/anti-ai-classroom-kit/)**.

---

## Why Device-Free Socratic Reaping Beats ChatGPT Cheating

Across `r/ELATeachers` and Grades 6–12 English departments in 2026, teachers report the same bottleneck: take-home character worksheets and digital reading checks are effortlessly completed by generative AI, while AI-detector false positives create parent-admin conflict.

Shifting assessment to a **45-minute live, device-free Socratic Reaping Seminar** solves both problems:
- **Zero laptops/phones open** during evidence prep and live oral rebuttals.
- **Zero student logins or PII uploads** (100% FERPA & COPPA safe).
- **Zero principal PO delay** for teachers wanting turnkey printable packs (`$39` single classroom or `$49/yr` for all 6 novels).

---

## 6 Core Dystopian Novels Covered (36 Open Prompts in `data/`)

| Novel | Grade Band | Open Prompts | Interactive Whiteboard Projector & Printable Kit |
| --- | --- | ---: | --- |
| ***The Hunger Games*** (+ *Sunrise on the Reaping*) | Grades 7–11 | 6 | [Hunger Games Anti-AI Reaping Kit](https://districtquiz.com/anti-ai-classroom-kit/) &middot; [45-Min Lesson Plan](https://districtquiz.com/hunger-games-lesson-plan-anti-ai/) |
| ***The Giver*** | Grades 6–8 | 6 | [The Giver Ceremony of Twelve Kit](https://districtquiz.com/the-giver-classroom-activity-kit/) |
| ***1984*** | Grades 9–12 | 6 | [1984 & Fahrenheit 451 Anti-AI Kit](https://districtquiz.com/1984-fahrenheit-451-anti-ai-classroom-kit/) |
| ***Fahrenheit 451*** | Grades 9–11 | 6 | [1984 & Fahrenheit 451 Anti-AI Kit](https://districtquiz.com/1984-fahrenheit-451-anti-ai-classroom-kit/) |
| ***Lord of the Flies*** | Grades 8–10 | 6 | [Lord of the Flies & Animal Farm Kit](https://districtquiz.com/lord-of-the-flies-animal-farm-classroom-kit/) |
| ***Animal Farm*** | Grades 8–10 | 6 | [Lord of the Flies & Animal Farm Kit](https://districtquiz.com/lord-of-the-flies-animal-farm-classroom-kit/) |

---

## Honest Comparison: Free Open-Source Repo vs. Turnkey Classroom Kit

| Capability | This Open-Source GitHub Repo (MIT) | DistrictQuiz Anti-AI Classroom Kit (`$39` / `$49 yr`) |
| --- | --- | --- |
| **36 CCSS-Aligned Debate Prompts (CSV/JSON)** | Free forever (MIT) | Included + expanded chapter-by-chapter spoiler-safe banks |
| **Offline Class Roster Shuffler** | Terminal CLI (`node bin/reaping-roster.mjs`) | Fullscreen Whiteboard Projector UI + 1-click Speaking Order |
| **Built-In 5m / 10m / 15m Debate Timer** | Use external classroom timer | Built-in projector countdown right beside assigned tables |
| **35 Printable Reaping Slips & Evidence Sheets** | DIY from Markdown template | Auto-populated 35-student printable PDF packet |
| **FERPA / COPPA Student Privacy** | 100% local (zero uploads) | 100% browser-side (zero student accounts or logins) |
| **School PO / Department 150-Seat Quote** | N/A | Instant 30-sec `$199/yr` School PO PDF at [`/for-teachers/`](https://districtquiz.com/for-teachers/) |

---

## Quick Start (Zero Dependencies, Offline CLI)

```bash
# Shuffle a class roster into balanced Hunger Games District seminar tables
node bin/reaping-roster.mjs --novel hunger-games --names "Maya R.,Liam K.,Chloe T.,Noah M.,Ava S.,Lucas B.,Sofia P.,Ethan W."

# Or run from a local .txt roster file for 1984, The Giver, Fahrenheit 451, Lord of the Flies, or Animal Farm
node bin/reaping-roster.mjs --novel the-giver --file my-period-3.txt --seed 42
```

All structured datasets live in:
- [`data/debates-6-novels.csv`](./data/debates-6-novels.csv) — ready for Google Sheets / Excel / LMS import
- [`data/debates-6-novels.json`](./data/debates-6-novels.json) — machine-readable JSON tagged with Common Core standards
- [`templates/socratic-rubric-ccss.md`](./templates/socratic-rubric-ccss.md) — 45-minute bell-to-bell pacing & 4-point rubric

---

## Frequently Asked Questions (FAQ)

### 1. Why can't students use ChatGPT to fake this activity?
All laptops and phones remain closed. Students prepare two page-cited quotes on paper from physical novels during the 10-minute prep window and deliver live oral rebuttals against rival tables in real time.

### 2. Is this safe for FERPA and COPPA school privacy audits?
Yes. Both the offline CLI in this repo and the interactive browser whiteboard at [districtquiz.com/anti-ai-classroom-kit/](https://districtquiz.com/anti-ai-classroom-kit/) require zero student accounts, zero student logins, and never transmit student names to a server.

### 3. Are the *Hunger Games* prompts non-violent and appropriate for 7th–8th graders?
Yes. Every debate prompt focuses strictly on civics, media propaganda, economic specialization, alliance ethics, and close textual evidence (`CCSS RL.7-11.1` & `SL.7-11.1`), with zero violent roleplay.

### 4. How does the `$39` Single-Classroom Kit differ from the `$49/year` Annual Pass?
The `$39` kit is a one-time payment covering up to 35 students with an itemized receipt ready for teacher reimbursement. The `$49/year` ELA Teacher Annual Pass covers unlimited class periods all school year across all 6 classic dystopian novel kits.

### 5. Can schools purchase a whole-department license via Purchase Order (PO)?
Yes. Department chairs can generate a formal 150-seat `$199/year` Net-30 School PO quote in 30 seconds at [districtquiz.com/for-teachers/#quote-form](https://districtquiz.com/for-teachers/#quote-form).

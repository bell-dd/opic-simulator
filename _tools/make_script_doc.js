// opic_data.js 로부터 02_주제별_스크립트.md 를 생성 (데이터 수정 후 다시 실행)
// 사용법: node _tools/make_script_doc.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "opic_data.js"), "utf8"), ctx);
const D = ctx.window.OPIC_DATA;

const TYPE_KO = {
  intro: "자기소개", describe: "묘사", routine: "루틴·습관", experience: "과거 경험",
  rp_ask: "롤플레이 · 질문하기", rp_problem: "롤플레이 · 문제 해결", rp_experience: "관련 경험",
  compare: "비교 (과거 vs 현재)", issue: "이슈·사회적 관심사"
};

// 데이터 검사: 빠진 필드나 알 수 없는 유형이 있으면 중단
const all = [D.intro];
D.topics.forEach((t) => all.push(...t.sets, ...(t.advanced || [])));
D.unexpected.forEach((u) => all.push(...u.sets));
D.roleplay.forEach((r) => all.push(...r.sets));
for (const q of all) {
  if (!q.q || !q.answer || !Array.isArray(q.keywords) || !q.keywords.length) throw new Error("빠진 필드: " + JSON.stringify(q).slice(0, 80));
  if (!TYPE_KO[q.type] || !D.typeTips[q.type]) throw new Error("알 수 없는 유형: " + q.type);
}

const words = (s) => s.split(/\s+/).filter(Boolean).length;
let md = "";
const block = (q, n) => {
  md += `### ${n}. [${TYPE_KO[q.type]}]\n\n`;
  md += `**Q.** ${q.q}\n\n`;
  md += `**키워드** (이것만 보고 먼저 말해 보기)\n\n${q.keywords.map((k) => `- ${k}`).join("\n")}\n\n`;
  md += `<details><summary>예시 답변 (${words(q.answer)}단어 · 보통 속도로 약 ${Math.round(words(q.answer) / 2.1 / 10) * 10}초)</summary>\n\n> ${q.answer}\n\n</details>\n\n`;
};

md += "# 주제별 스크립트\n\n";
md += "> 이 파일은 `opic_data.js` 에서 자동으로 만듭니다. 답변을 고치려면 `opic_data.js` 를 고친 뒤 `node _tools/make_script_doc.js` 를 실행하세요.\n\n";
md += "## 이 문서 쓰는 법 (외운 티 안 나게)\n\n";
md += "1. **키워드만 보고** 먼저 1분 동안 말해 보기 → 녹음\n";
md += "2. 예시 답변을 열어서 **내가 못 쓴 표현 2~3개만** 골라 형광펜\n";
md += "3. 다시 키워드만 보고 말하기. 문장이 예시와 달라도 괜찮습니다. **매번 조금씩 달라야 정상**이에요\n";
md += "4. 이름·장소·경험은 **내 실제 이야기로** 바꾸기. 진짜 기억이 있어야 말이 자연스럽게 나옵니다\n\n";
md += "## 유형별 공략\n\n| 유형 | 포인트 |\n|---|---|\n";
for (const [k, v] of Object.entries(D.typeTips)) md += `| ${TYPE_KO[k]} | ${v} |\n`;
md += "\n---\n\n## 1번 자기소개\n\n";
block(D.intro, 1);

md += "---\n\n# 서베이 주제\n\n";
D.topics.forEach((t) => {
  md += `## ${t.name}\n\n_${t.note}_\n\n`;
  let n = 1;
  t.sets.forEach((s) => block(s, n++));
  if (t.advanced && t.advanced.length) {
    md += `#### 고난도 (14·15번 대비)\n\n`;
    t.advanced.forEach((s) => block(s, n++));
  }
});

md += "---\n\n# 돌발 주제\n\n> 롤플레이·돌발 전략은 `03_롤플레이_돌발_대비.md` 참고\n\n";
D.unexpected.forEach((u) => {
  md += `## ${u.name}\n\n`;
  u.sets.forEach((s, i) => block(s, i + 1));
});

md += "---\n\n# 롤플레이 (11~13번)\n\n";
D.roleplay.forEach((r) => {
  md += `## ${r.name}\n\n`;
  r.sets.forEach((s, i) => block(s, 11 + i));
});

fs.writeFileSync(path.join(root, "02_주제별_스크립트.md"), md);
console.log(`문항 ${all.length}개 → 02_주제별_스크립트.md 생성`);

// Rating engine. Fixed rules, no AI, no network. Same answers in, same result out.
import { CRITERIA, TOPICS } from "./criteria.js";

// Worst first. "unknown" ranks above "ok", so missing evidence never looks good.
export const ORDER = ["serious", "concern", "unknown", "ok"];
const worst = (list) => ORDER.find((s) => list.includes(s)) || "unknown";

// answers: { criterionId: "yes" | "no" | "unknown" }. A missing answer counts as unknown.
export function rate(answers = {}) {
  const findings = CRITERIA.map((c) => {
    const a = answers[c.id];
    const status = a === "yes" ? "ok" : a === "no" ? c.level : "unknown";
    return { ...c, status };
  });
  const topics = TOPICS.map((t) => {
    const own = findings.filter((f) => f.topic === t.id);
    return { ...t, findings: own, status: worst(own.map((f) => f.status)) };
  });
  const count = Object.fromEntries(
    ORDER.map((s) => [s, findings.filter((f) => f.status === s).length])
  );
  const actions = findings
    .filter((f) => f.status === "serious" || f.status === "concern")
    .sort((a, b) => ORDER.indexOf(a.status) - ORDER.indexOf(b.status))
    .slice(0, 5);
  return { status: worst(findings.map((f) => f.status)), topics, count, actions };
}

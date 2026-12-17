/** 이름 끝 글자에 받침이 있으면 true. "민준"→true, "서연"→true, "하나"→false */
export function hasBatchim(word: string): boolean {
  const last = word.trim().slice(-1);
  const code = last.charCodeAt(0) - 0xac00;
  if (code < 0 || code > 11171) return false; // 한글이 아니면 받침 없는 것으로
  return code % 28 !== 0;
}

/** 부르는 말: 민준아 / 하나야 */
export function callName(name: string): string {
  return `${name}${hasBatchim(name) ? "아" : "야"}`;
}

/** 문장 속 이름: 민준이 / 하나 (예: "민준이에게", "하나에게") */
export function nameInSentence(name: string): string {
  return `${name}${hasBatchim(name) ? "이" : ""}`;
}

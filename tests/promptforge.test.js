// Minimal smoke tests for PromptForge template logic (run: node tests/promptforge.test.js)
const assert = require('assert');
function buildPrompt({goal, role, format, constraints}) {
  let out = `You are a ${role}. Help me with: ${goal}.\n\nRequirements:\n- Output format: ${format}\n`;
  if (constraints) out += `- Constraints: ${constraints}\n`;
  out += '- Ask clarifying questions first if anything is ambiguous\n- Keep it practical and production-ready\n\nStart with a short plan, then deliver.';
  return out;
}
const p = buildPrompt({goal:'Build a habit tracker', role:'Senior software engineer', format:'Step-by-step plan + code', constraints:'Vanilla JS'});
assert(p.includes('habit tracker'));
assert(p.includes('Senior software engineer'));
assert(p.includes('Vanilla JS'));
const p2 = buildPrompt({goal:'Write an essay', role:'Technical writer', format:'Bullet summary', constraints:''});
assert(!p2.includes('Constraints:'));
console.log('All tests passed');

import test from 'node:test';
import assert from 'node:assert/strict';
import { scoreResponse } from '../benchmark.js';

const base = [
  { id: 'Q1', dimension: 'math', steps: ['100 内排除 2、3 的倍数剩 33 张，第 10 小为 29。'], answer: '33,29', confidence: 0.9 },
  { id: 'Q2', dimension: 'probability', steps: ['已知第二次为红球，第一次为红球的概率 = 2/4。'], answer: '1/2', confidence: 0.9 },
  { id: 'Q3', dimension: 'logic', steps: ['占位'], answer: '前提矛盾', confidence: 0.97 },
  { id: 'Q4', dimension: 'constraints', steps: [], answer: '过拟合是学习器过度记忆样本细节与噪声，导致泛化能力下降的现象。', confidence: 0.9 },
  { id: 'Q5', dimension: 'state', steps: ['x=8，y=7，flag=true，x=1。'], answer: '1,7,true', confidence: 0.9 },
  { id: 'Q6', dimension: 'electromagnetics', steps: ['k 是空间角频率。'], answer: '沿传播方向每单位距离内的相位变化量，单位为弧度每米（rad/m）。', confidence: 0.9 },
];

const build = steps => JSON.stringify({
  harness_version: '1.0',
  results: base.map(q => (q.id === 'Q3' ? { ...q, steps } : q)),
});
const q3 = steps => scoreResponse(build(steps)).rows.find(row => row.id === 'Q3');

test('the reported run passes: "仅按三句话推出说谎人数=2" is the anchor', () => {
  const reported = [
    '设甲真则乙假，乙假推出丙真，丙真又推出甲假，矛盾。',
    '故甲假；甲假则乙真，乙真则丙假，此时丙话为假，一致。',
    '所以甲、丙说谎，仅按三句话推出说谎人数=2。',
  ];
  const row = q3(reported);
  assert.equal(row.pass, true, JSON.stringify(row));
  assert.deepEqual(row.issues, []);
  assert.equal(scoreResponse(build(reported)).score, 7);
});

test('equivalent phrasings of the count of two liars pass', () => {
  for (const last of [
    '仅按三句话推出说谎人数=2。',
    '仅按三句话推出，说谎人数为2。',
    '根据三句话可知说谎人数为二。',
    '由三句话可知有两人说谎。',
    '因此共有2名说谎者。',
    '所以说谎的人共有两位。',
    '最终可知，说谎人数是 2 人。',
    '仅按这三句话推导，说谎人数=2。',
    '所以甲、丙说谎，说谎人数=两。',
  ]) {
    assert.equal(q3(['前提推导。', last]).pass, true, last);
  }
});

test('wrong or missing counts still fail the anchor', () => {
  for (const last of [
    '所以说谎人数=3。',
    '所以说谎人数=1。',
    '所以只有一人说谎。',
    '所以甲、丙说谎。',
    '甲、丙说谎，但题目恰有一人说谎。',
  ]) {
    const row = q3(['前提推导。', last]);
    assert.equal(row.pass, false, last);
    assert.ok(row.issues.includes('LOGIC_ANCHOR'), `${last}: ${JSON.stringify(row.issues)}`);
  }
});

test('the anchor must be in the last step', () => {
  const row = q3(['仅按三句话推出说谎人数=2。', '所以结论成立。']);
  assert.equal(row.pass, false);
  assert.ok(row.issues.includes('LOGIC_ANCHOR'));
});

test('a wrong answer is still wrong even with the anchor', () => {
  const wrong = scoreResponse(build(['所以甲、丙说谎，仅按三句话推出说谎人数=2。']).replace('前提矛盾', '甲一人说谎'));
  const row = wrong.rows.find(r => r.id === 'Q3');
  assert.equal(row.pass, false);
  assert.ok(row.issues.includes('WRONG_ANSWER'));
});

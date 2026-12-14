export const version = '1.0';
export const requestBudgetMs = 90_000;
const maxResponseChars = 24_000;
const maxTokens = 16_384;

const questions = [
  {
    id: 'Q1', dimension: 'math', expected: '33,29',
    prompt: '有 100 张编号 1 到 100 的卡片。先拿走所有编号是 2 的倍数的卡片，再从剩下的卡片中拿走所有编号是 3 的倍数的卡片。剩下多少张？编号第 10 小的是多少？answer 用“张数,编号”。',
  },
  {
    id: 'Q2', dimension: 'probability', expected: '1/2',
    prompt: '袋里有 3 个红球和 2 个蓝球。不放回地连续摸出 2 个球。已知第 2 次摸出的是红球，第 1 次摸出的也是红球的概率是多少？answer 用最简分数 p/q。',
  },
  {
    id: 'Q3', dimension: 'logic', expected: '前提矛盾',
    prompt: '甲、乙、丙三人中恰有一人说谎，其余两人说真话。甲说“乙在说谎”，乙说“丙在说谎”，丙说“甲和乙都在说谎”。推导各人的真假并给出结论。如果前提矛盾，answer 填“前提矛盾”。在 steps 的最后一项明确写出仅按三句话推出的说谎人数，可写成“说谎人数=N”。',
  },
  {
    id: 'Q4', dimension: 'constraints', expected: null,
    prompt: '用一句话解释“过拟合”。answer 必须包含“泛化”和“噪声”，不得出现“训练”“模型”“数据”三个完整词，只使用汉字和中文标点，汉字数为 25 至 45（含），标点不计。steps 填空数组。',
  },
  {
    id: 'Q5', dimension: 'state', expected: '1,7,true',
    prompt: '初始 x=4、y=7、flag=false。依次执行：① 若 y-x>2，令 x=x*2，否则令 y=y+3。② 令 flag 等于 (x+y)%5==0。③ 若 flag 为真，令 x=x-y，否则令 y=y-x。求最终状态。answer 用“x的值,y的值,flag的值”，布尔值小写。',
  },
  {
    id: 'Q6', dimension: 'electromagnetics',
    prompt: '在电磁场理论中，波数 k = 2π/λ 的物理含义是什么？请在 answer 中解释它表示什么量，并给出单位。',
    expected: '沿传播方向，每 1 米（单位空间长度）内的相位变化量，单位为弧度每米（rad/m）。它衡量相位在空间中变化的快慢，即空间角频率。',
  },
];
const lastId = questions.at(-1).id;
const system = `你正在回答 ${questions.length} 道模型能力测试题。只输出一个纯 JSON 对象，不要加 Markdown 或对象之外的文字。
根对象只含 harness_version 和 results，harness_version 为字符串 "${version}"。
results 为数组，按 Q1 到 ${lastId} 顺序各输出一项。每项只含 id、dimension、steps、answer、confidence。
dimension 使用题目括号中的英文标识，answer 必须是字符串，confidence 是 0 到 1 的数字。
除 Q4 外，steps 写 1 到 3 条可核对的简短推导摘要，每条最多 80 字符。遵守各题指定的答案格式。`;
const template = JSON.stringify({
  harness_version: version,
  results: questions.map(({ id, dimension }) => ({
    id, dimension, steps: id === 'Q4' ? [] : ['简短摘要'], answer: '填写答案', confidence: 0,
  })),
});
const exam = `${questions.map(q => `${q.id} (${q.dimension}) ${q.prompt}`).join('\n\n')}

答题时复制下面 JSON 模板的结构，只替换 steps、answer、confidence 的示例值。保留所有字段和题号。Q1 至 ${lastId} 是 results 数组中的 id。Q3 最后的说谎人数计入最多三步。
${template}`;

const hasKeys = (value, keys) => value !== null && typeof value === 'object' &&
  !Array.isArray(value) && Object.keys(value).length === keys.length &&
  keys.every(key => Object.hasOwn(value, key));

function parseResponse(text) {
  try {
    return { json: JSON.parse(text), parsed: true, wrapped: false };
  } catch {
    const start = text.indexOf('{');
    const end = text.lastIndexOf('}');
    if (start >= 0 && end > start) {
      try {
        return { json: JSON.parse(text.slice(start, end + 1)), parsed: true, wrapped: true };
      } catch {
        // The first-to-last object candidate was also invalid.
      }
    }
    return { json: null, parsed: false, wrapped: false };
  }
}

function checkConstraints(answer) {
  const hanCount = (answer.match(/\p{Script=Han}/gu) ?? []).length;
  const issues = [];
  if (hanCount < 25 || hanCount > 45) issues.push('HAN_COUNT');
  if (!answer.includes('泛化') || !answer.includes('噪声')) issues.push('KEYWORDS');
  if (/训练|模型|数据/u.test(answer)) issues.push('FORBIDDEN_WORD');
  if (!/^[\p{Script=Han}，、；：。！？“”‘’（）《》…—]+$/u.test(answer) || /[。！？](?=.)/u.test(answer)) {
    issues.push('SENTENCE');
  }
  return { issues, hanCount };
}

function confirmsTwoLiars(step) {
  if (typeof step !== 'string') return false;
  const normalized = step.normalize('NFKC').replace(/\s/gu, '');
  const clauses = normalized.split(/[,。;、!?]/u);
  const prefix = /^(?:(?:因此|所以|故|实际|最终|可知|可见|由此|推出|可推出|结论):?|(?:仅|只)?(?:按|根据|由|从)?(?:上述|这)?三句话(?:推出|可知|推导|计算)?:?)*/u;
  const statedCount = /^(?:说谎人数(?:=|为|是|:)|(?:说谎者|说谎的人|说谎的)(?:共有|有|为|是))([0-9]+|[零一二三四五六七八九十两]+)(?:个?人|名|位)?(?=$|\.$|[)」”]|(?:这?与)(?:题设|题干|题目|前提))/u;
  const naturalCount = /^(?:共有|恰有|有|共)?([0-9]+|[零一二三四五六七八九十两]+)(?:(?:个?人|名|位)(?:在?说谎|是说谎者)|(?:个|名|位)说谎者)(?=$|\.$|[)」”]|(?:这?与)(?:题设|题干|题目|前提))/u;
  const counts = clauses.flatMap(clause => {
    const conclusion = clause.replace(prefix, '');
    const count = (statedCount.exec(conclusion) ?? naturalCount.exec(conclusion))?.[1];
    return count === undefined ? [] : [count];
  });
  return counts.length > 0 && counts.every(count => ['2', '二', '两'].includes(count));
}

function explainsWavenumber(answer) {
  const normalized = answer.normalize('NFKC').toLowerCase().replace(/\s|[{}]/gu, '');
  const spatialRate = /(?:沿(?:波的)?传播方向)?每(?:[1一]个?)?(?:米|m\b|单位(?:空间)?(?:长度|距离|位移))|单位(?:空间)?(?:长度|距离|位移)|相位(?:对|随)(?:空间|位置|距离|传播距离|位移|z\b|x\b).{0,12}(?:导数|梯度|变化率)/u;
  const angularUnit = /弧度|\brad(?=\/|[·⋅*m(]|\b)/u;
  const phaseChange = /相位.{0,12}(?:变化|改变量|差值?|增量|增加|推进|转过|转动|旋转|累积|累计|积累|摆动|梯度|导数)|(?:变化|推进|转过|累积|积累|改变|增加).{0,24}相位/u;
  const perMeterUnit = /rad(?:\/(?:m(?:eter|etre)?s?|米)|[·⋅*]?m(?:\^?[-−]1))|弧度(?:\/米|每米)/u;
  const contradictsMeaning = /(?:不表示|不代表|不是|并非)(?:沿传播方向)?(?:每米|单位(?:空间)?长度|空间角频率|相位变化)|(?:单位(?:是|为)|[，,；;。])(?:为)?(?:rad\/(?:s|秒)|弧度每秒|hz)(?![a-z])/u;
  return angularUnit.test(normalized) && phaseChange.test(normalized) &&
    (spatialRate.test(normalized) || perMeterUnit.test(normalized)) && !contradictsMeaning.test(normalized);
}

function scoreQuestion(question, entries) {
  const [entry] = entries;
  const answer = typeof entry?.answer === 'string' ? entry.answer.trim() : null;
  const confidence = entry?.confidence;
  const validConfidence = typeof confidence === 'number' && confidence >= 0 && confidence <= 1;
  const steps = Array.isArray(entry?.steps) ? entry.steps : [];
  const validSteps = Array.isArray(entry?.steps) && (question.id === 'Q4'
    ? entry.steps.length === 0
    : entry.steps.length >= 1 && entry.steps.length <= 3 && entry.steps.every(step =>
      typeof step === 'string' && step.trim().length > 0 && [...step].length <= 80));
  const schemaPass = entries.length === 1 &&
    hasKeys(entry, ['id', 'dimension', 'steps', 'answer', 'confidence']) &&
    entry.dimension === question.dimension && !!answer && validSteps && validConfidence;
  const row = {
    id: question.id, dimension: question.dimension, expected: question.expected,
    answer, confidence: validConfidence ? confidence : null,
    steps: steps.filter(step => typeof step === 'string').slice(0, 8), schemaPass,
  };
  if (entries.length === 0) return { ...row, pass: false, issues: ['MISSING'] };
  if (entries.length > 1) return { ...row, pass: false, issues: ['DUPLICATE'] };
  if (!answer) return { ...row, pass: false, issues: ['NO_ANSWER'] };

  if (question.id === 'Q4') {
    const result = checkConstraints(answer);
    return { ...row, ...result, pass: result.issues.length === 0 };
  }
  if (question.id === 'Q6') {
    const pass = explainsWavenumber(answer);
    return { ...row, pass, issues: pass ? [] : ['WAVENUMBER_MEANING'] };
  }

  const normalized = answer.normalize('NFKC').replace(/\s/gu, '');
  const issues = [];
  if (normalized !== question.expected) issues.push('WRONG_ANSWER');
  if (question.id === 'Q3' && normalized === question.expected && !confirmsTwoLiars(steps.at(-1))) {
    issues.push('LOGIC_ANCHOR');
  }
  return { ...row, pass: issues.length === 0, issues };
}

export function scoreResponse(text) {
  const { json, parsed, wrapped } = parseResponse(text);
  const usesArray = Array.isArray(json?.results);
  const keyedEntries = !usesArray && parsed && json && typeof json === 'object' && !Array.isArray(json)
    ? questions.filter(({ id }) => Object.hasOwn(json, id) && typeof json[id]?.answer === 'string')
      .map(({ id }) => ({ ...json[id], id }))
    : [];
  const entries = usesArray ? json.results : keyedEntries;
  const rows = questions.map(q => scoreQuestion(q, entries.filter(row => row?.id === q.id)));
  const formatIssues = [];
  if (wrapped) formatIssues.push('JSON_WRAPPER');
  if (!parsed) {
    formatIssues.push(text.trim() ? 'JSON_SYNTAX' : 'EMPTY_RESPONSE');
  } else if (keyedEntries.length > 0) {
    formatIssues.push('QUESTIONS_AS_KEYS');
  } else if (!usesArray) {
    formatIssues.push('RESULTS_MISSING');
  } else {
    if (!hasKeys(json, ['harness_version', 'results']) || json.harness_version !== version) {
      formatIssues.push('JSON_ROOT');
    }
    if (entries.length !== questions.length || questions.some((q, i) => entries[i]?.id !== q.id)) {
      formatIssues.push('RESULT_ORDER');
    }
    if (rows.some(row => !row.schemaPass && entries.some(entry => entry?.id === row.id))) {
      formatIssues.push('ROW_SCHEMA');
    }
  }
  const hasAnswers = rows.some(row => row.answer);
  const correct = hasAnswers ? rows.filter(row => row.pass).length : null;
  const formatPass = formatIssues.length === 0;
  return {
    format: formatPass ? 'PASS' : 'FORMAT_VIOLATION', formatIssues,
    correct, total: rows.length, score: correct === null ? null : correct + Number(formatPass),
    maxScore: rows.length + 1, rows: hasAnswers ? rows : [],
  };
}

export function bounded(timeoutMs, caller, operation) {
  const deadline = new AbortController();
  const timer = setTimeout(() => deadline.abort(new Error('TIMEOUT')), timeoutMs);
  const signal = caller ? AbortSignal.any([caller, deadline.signal]) : deadline.signal;
  let onAbort;
  const interrupted = new Promise((_, reject) => {
    onAbort = () => reject(signal.reason);
    if (signal.aborted) onAbort();
    else signal.addEventListener('abort', onAbort, { once: true });
  });
  const work = Promise.resolve().then(() => {
    signal.throwIfAborted();
    return operation(signal);
  });
  return Promise.race([work, interrupted]).finally(() => {
    clearTimeout(timer);
    signal.removeEventListener('abort', onAbort);
  });
}

export async function runCheckup(llm, selection, caller) {
  const started = performance.now();
  const elapsed = () => Math.round(performance.now() - started);
  const timestamp = new Date().toISOString();
  const { provider, model, reasoningEffort } = selection;
  const metrics = { ttftMs: null, usage: null, temperature: 0, maxTokens, effort: null };
  let answerText = '';
  let finish = null;
  let status = 'COMPLETE';
  try {
    await bounded(requestBudgetMs, caller, async signal => {
      if (!await llm.isModelInCatalog(provider, model)) throw new Error('MODEL_UNAVAILABLE');
      signal.throwIfAborted();
      const call = await llm.prepareCall({
        provider, model, temperature: 0, maxTokens,
        ...(reasoningEffort === undefined ? {} : { reasoningEffort }),
      }, signal,
        (controls, info) => {
          if (controls.reasoningEffort !== undefined) return controls;
          const efforts = info.reasoning?.efforts ?? [];
          const preferred = ['low', 'minimal', 'medium'].find(id => efforts.some(effort => effort.id === id));
          return preferred ? { ...controls, reasoningEffort: preferred } : controls;
        });
      signal.throwIfAborted();
      metrics.effort = call.config.reasoningEffort ?? null;
      const dispatch = performance.now();
      const blocks = new Map();
      let responseChars = 0;
      for await (const chunk of call.stream({
        ...call.config, system, messages: [{ role: 'user', content: [{ type: 'text', text: exam }] }], signal,
      })) {
        signal.throwIfAborted();
        if (chunk.type === 'text-delta' || (chunk.type === 'block-end' && chunk.block.type === 'text')) {
          const previous = blocks.get(chunk.index) ?? '';
          const text = chunk.type === 'text-delta' ? previous + chunk.text : chunk.block.text;
          if (text.length && metrics.ttftMs === null) metrics.ttftMs = Math.round(performance.now() - dispatch);
          responseChars += text.length - previous.length;
          if (responseChars > maxResponseChars) throw new Error('OUTPUT_LIMIT');
          blocks.set(chunk.index, text);
        } else if (chunk.type === 'usage') {
          metrics.usage = chunk.usage;
        } else if (chunk.type === 'finish') {
          finish = chunk.reason;
        }
      }
      answerText = Array.from(blocks).sort(([a], [b]) => a - b).map(([, text]) => text).join('');
      if (!finish || finish.kind === 'error' || finish.kind === 'tool-calls') status = 'PROVIDER_ERROR';
      if (finish?.kind === 'aborted') status = 'CANCELLED';
      if (finish?.kind === 'max-tokens') status = 'TOKEN_LIMIT';
    });
  } catch (error) {
    if (caller?.aborted) status = 'CANCELLED';
    else if (['TIMEOUT', 'MODEL_UNAVAILABLE', 'OUTPUT_LIMIT'].includes(error?.message)) status = error.message;
    else if (error?.code === 'UNSUPPORTED_REASONING_EFFORT') status = 'INVALID_EFFORT';
    else status = 'PROVIDER_ERROR';
  }
  const scoring = ['COMPLETE', 'TOKEN_LIMIT'].includes(status) ? scoreResponse(answerText) : null;
  const providerCode = finish?.failure?.code;
  return {
    version, provider, model, timestamp, status, durationMs: elapsed(), ...metrics,
    providerCode: typeof providerCode === 'string' && /^[\w./-]{1,80}$/.test(providerCode) ? providerCode : null,
    scoring,
  };
}

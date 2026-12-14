window.__ModuleLoader__.load({
  id: '@local/dsh-model-checkup',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const namespace = 'local-model-checkup';
    const endpoint = '/local-model-checkup';
    const storageKey = 'dsh.local-model-checkup.history.v1';
    const historyLimit = 5;
    const en = {
      tab: 'Model checkup', intro: 'Test connected models on six text questions. The model request has a 90-second time limit.',
      model: 'Model to test', choose: 'Choose a model', start: 'Start checkup', reload: 'Refresh models', cancel: 'Cancel',
      discovering: 'Loading connected models…', noModels: 'No connected models were found. Add one in Harness settings and refresh.',
      catalogFailed: 'Some model catalogs could not be loaded. Refresh to try again.', catalogError: 'The model catalog could not be loaded.',
      running: 'Waiting for the model', waiting: 'Checkup in progress', requestError: 'Harness did not return a checkup result. Try again.',
      historyError: 'Browser storage is unavailable. Reports are available until this tab reloads.', compare: 'Compare runs',
      result: 'Selected report', items: 'Question accuracy', score: 'Overall score', format: 'JSON format',
      duration: 'Total time', ttft: 'First answer text', input: 'Input tokens', output: 'Output tokens',
      allTokens: 'Total tokens', reasoning: 'Reasoning effort', defaultEffort: 'Provider default',
      autoEffort: 'Automatic', pickModelFirst: 'Choose a model first', noEfforts: 'No selectable efforts',
      INVALID_EFFORT: 'This reasoning effort is unavailable. Refresh models and choose again.',
      date: 'Time', status: 'Status', view: 'View report', current: 'Selected',
      passed: 'Pass', failed: 'Fail', passFormat: 'Pass', failFormat: 'Format violation',
      answer: 'Model answer', expected: 'Expected answer', confidence: 'Confidence', steps: 'Reasoning summary',
      hanCount: 'Chinese characters', tokenLimit: 'The response reached the token limit. Scores reflect the text received.',
      COMPLETE: 'Completed', TOKEN_LIMIT: 'Token limit', TIMEOUT: 'Timed out', CANCELLED: 'Cancelled',
      MODEL_UNAVAILABLE: 'Model is no longer available', PROVIDER_ERROR: 'Model request failed', OUTPUT_LIMIT: 'Response too large',
      VISUAL_IMAGE_UNAVAILABLE: 'Could not load the visual question image',
      BUSY: 'Another checkup is in progress. Try again when it finishes.', DEADLINE: 'Harness did not return a report within 100 seconds.',
      math: 'Combinatorics', probability: 'Conditional probability', logic: 'Deductive logic',
      constraints: 'Instruction following', state: 'State tracking', visual: 'Visual reasoning',
      WRONG_ANSWER: 'Answer differs from the reference.', LOGIC_ANCHOR: 'The last step must state that two people lied.',
      HAN_COUNT: 'Use 25 to 45 Chinese characters.', KEYWORDS: 'Required terms are missing.', FORBIDDEN_WORD: 'A forbidden term appears.',
      SENTENCE: 'Use one sentence with Chinese characters and Chinese punctuation.', MISSING: 'Question missing.',
      DUPLICATE: 'Question appears more than once.', NO_ANSWER: 'Answer missing.',
      JSON_WRAPPER: 'Extra text around the JSON object.', JSON_ROOT: 'Invalid JSON object or version.',
      EMPTY_RESPONSE: 'No visible answer text was received.', JSON_SYNTAX: 'The answer could not be parsed as JSON.',
      RESULTS_MISSING: 'The JSON has no results array.', unscored: 'Not scored',
      QUESTIONS_AS_KEYS: 'The model used question IDs as JSON keys. The answers were recovered and scored. The format point was lost.',
      RESULT_ORDER: 'Each assigned question ID must appear once, in order.', ROW_SCHEMA: 'One or more result objects violate the field contract.',
      q4Note: 'Q4 checks observable language constraints. The meaning of the explanation is available for review in the report.',
      q4Question: 'Question: Explain overfitting in one sentence. Include “泛化” and “噪声”, omit “训练”, “模型”, and “数据”, and use 25–45 Chinese characters.',
      electromagnetics: 'Electromagnetic theory',
      q6Question: 'Question: What is the physical meaning of the wavenumber k = 2π/λ? Explain what it measures and give its unit.',
      WAVENUMBER_MEANING: 'Explain the change in phase in radians per unit of distance.',
    };
    const zh = {
      tab: '模型体检', intro: '体检包含六道文字题。模型请求限时 90 秒。',
      model: '待测模型', choose: '请选择模型', start: '开始体检', reload: '刷新模型', cancel: '取消',
      discovering: '正在读取已接入的模型…', noModels: '未找到已接入的模型。请在 Harness 设置中添加模型后刷新。',
      catalogFailed: '部分服务商的模型列表加载失败，可以刷新重试。', catalogError: '无法读取模型列表。',
      running: '正在等待模型作答', waiting: '体检进行中', requestError: 'Harness 未返回体检结果，请重试。',
      historyError: '浏览器存储不可用，报告会保留到本页面刷新。', compare: '历史对比',
      result: '体检报告', items: '答题准确率', score: '总分', format: 'JSON 格式',
      duration: '总耗时', ttft: '首字延迟', input: '输入 Token', output: '输出 Token',
      allTokens: '总 Token', reasoning: '推理档位', defaultEffort: '服务商默认',
      autoEffort: '自动选择', pickModelFirst: '请先选择模型', noEfforts: '无可选档位',
      INVALID_EFFORT: '所选推理档位不可用，请刷新模型并重新选择。',
      date: '时间', status: '状态', view: '查看报告', current: '当前报告',
      passed: '通过', failed: '未通过', passFormat: '通过', failFormat: '格式违规',
      answer: '模型答案', expected: '标准答案', confidence: '模型自评置信度', steps: '推导摘要',
      hanCount: '汉字数', tokenLimit: '模型返回达到 Token 上限，评分依据已收到的文本。',
      COMPLETE: '已完成', TOKEN_LIMIT: '达到 Token 上限', TIMEOUT: '模型响应超时', CANCELLED: '已取消',
      MODEL_UNAVAILABLE: '所选模型已不可用', PROVIDER_ERROR: '模型请求失败', OUTPUT_LIMIT: '响应过长',
      VISUAL_IMAGE_UNAVAILABLE: '无法加载图形推理题的图片',
      BUSY: '另一次体检正在进行，结束后可重试。', DEADLINE: 'Harness 未在 100 秒内返回报告。',
      math: '组合与模运算', probability: '条件概率', logic: '演绎逻辑',
      constraints: '指令遵循', state: '状态追踪', visual: '图形推理',
      WRONG_ANSWER: '与标准答案不符。', LOGIC_ANCHOR: '最后一步应明确写出有两人说谎。',
      HAN_COUNT: '汉字数须为 25 至 45。', KEYWORDS: '缺少必含词。', FORBIDDEN_WORD: '出现禁用词。',
      SENTENCE: '须用汉字和中文标点写一句话。', MISSING: '缺少此题。', DUPLICATE: '此题重复出现。',
      NO_ANSWER: '缺少答案。', JSON_WRAPPER: 'JSON 对象外含多余文本。', JSON_ROOT: 'JSON 对象或版本无效。',
      EMPTY_RESPONSE: '未收到可见作答文本。', JSON_SYNTAX: '作答文本无法解析为 JSON。',
      RESULTS_MISSING: 'JSON 缺少 results 数组。', unscored: '未能判分',
      QUESTIONS_AS_KEYS: '模型把题号写成了 JSON 的字段。已读取答案并逐题判分，JSON 格式项失分。',
      RESULT_ORDER: '本次题号须各出现一次且顺序固定。', ROW_SCHEMA: '至少一题的对象字段不合规范。',
      q4Note: 'Q4 自动检查可量化的文字约束，解释是否准确可在下方查看原答案。',
      q4Question: '题目：一句话解释“过拟合”，包含“泛化”和“噪声”，禁用“训练”、“模型”、“数据”，25–45 个汉字。',
      electromagnetics: '电磁场理论',
      q6Question: '题目：在电磁场理论中，波数 k = 2π/λ 的物理含义是什么？请解释它表示什么量，并给出单位。',
      WAVENUMBER_MEANING: '请说明每单位距离内的相位变化量，以弧度计。',
    };

    const css = `
      .dsh-checkup{max-width:1080px;margin-inline:auto;padding:24px;line-height:1.55;color:var(--dsw-alias-label-primary)}
      .dsh-checkup p{margin:0 0 12px}.dsh-checkup h2{font-size:1.1rem;margin:0 0 12px}
      .dsh-checkup section{margin-top:26px}.dsh-checkup .muted{color:var(--dsw-alias-label-secondary)}
      .dsh-checkup .controls{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:6px}
      .dsh-checkup .selectors{display:flex;gap:12px;flex-wrap:wrap}
      .dsh-checkup .model-field{flex: 0 1 440px;min-width:0}
      .dsh-checkup .effort-field{flex: 0 1 220px;min-width:0}
      .dsh-checkup .selectors label{display:block;margin-bottom:6px}
      .dsh-checkup select,.dsh-checkup button{font:inherit;color:inherit;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l2);border-radius:8px;padding:6px 10px;min-height:36px}
      .dsh-checkup select{width:100%;color-scheme:light dark}
      .dsh-checkup button{cursor:pointer}.dsh-checkup button:disabled{cursor:default;opacity:.55}
      .dsh-checkup .primary{color:var(--dsw-alias-brand-primary);border-color:currentColor;font-weight:600}
      .dsh-checkup :is(button,select,summary):focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
      .dsh-checkup .notice{margin-top:10px}.dsh-checkup .good{color:var(--dsw-alias-state-success-primary)}
      .dsh-checkup .bad{color:var(--dsw-alias-state-error-primary)}.dsh-checkup progress{width:min(100%,440px);accent-color:var(--dsw-alias-brand-primary)}
      .dsh-checkup dl.metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:8px;margin:12px 0}
      .dsh-checkup .metrics div{background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:8px;padding:8px 10px}
      .dsh-checkup .metrics dd{font-weight:650;margin:2px 0 0;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
      .dsh-checkup .metrics dt{font-size:.84rem;color:var(--dsw-alias-label-secondary)}
      .dsh-checkup .table-scroll{overflow-x:auto;border:1px solid var(--dsw-alias-border-l1);border-radius:8px}
      .dsh-checkup table{border-collapse:collapse;width:100%;text-align:start;font-variant-numeric:tabular-nums}
      .dsh-checkup :is(td,th){padding:8px 10px;border-bottom:1px solid var(--dsw-alias-border-l1);text-align:start}
      .dsh-checkup th{font-weight:600;white-space:nowrap;color:var(--dsw-alias-label-secondary)}.dsh-checkup tr:last-child td{border-bottom:0}
      .dsh-checkup tr[data-current=true]{background:var(--dsw-alias-bg-layer-1)}
      .dsh-checkup details{border-bottom:1px solid var(--dsw-alias-border-l1);padding:8px 0;overflow-wrap:anywhere}
      .dsh-checkup summary{cursor:pointer}.dsh-checkup .details-body{padding:8px 0 0 16px}.dsh-checkup ol{padding-inline-start:22px}
      .dsh-checkup .report-id{overflow-wrap:anywhere}.dsh-checkup .status{margin-inline-start:12px}
      @media(max-width:600px){.dsh-checkup{padding:16px}}
    `;

    const routeKey = model => JSON.stringify([model.provider, model.id]);
    const seconds = value => Number.isFinite(value) ? `${(value / 1000).toFixed(2)} s` : '—';
    const accuracy = (score, t) => !score ? '—' : score.correct === null ? t('unscored') :
      `${Math.round(score.correct * 100 / score.total)}% (${score.correct}/${score.total})`;
    const effortLabel = (report, t) => report.effort ??
      (['COMPLETE', 'TOKEN_LIMIT'].includes(report.status) ? t('defaultEffort') : '—');

    function latestHistory(records) {
      const distinct = new Map();
      for (const record of records) {
        if (typeof record?.key === 'string' && typeof record.timestamp === 'string' && !distinct.has(record.key)) {
          distinct.set(record.key, record);
        }
      }
      return Array.from(distinct.values())
        .sort((a, b) => b.timestamp.localeCompare(a.timestamp)).slice(0, historyLimit);
    }

    function readSavedHistory() {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
      return Array.isArray(saved) ? saved : [];
    }

    function readHistory() {
      try {
        return latestHistory(readSavedHistory());
      } catch {
        return [];
      }
    }

    function trimSavedHistory() {
      try {
        const saved = readSavedHistory();
        if (saved.length > historyLimit) {
          localStorage.setItem(storageKey, JSON.stringify(latestHistory(saved)));
        }
        return true;
      } catch {
        return false;
      }
    }

    function Report({ report, t }) {
      const scoring = report.scoring;
      const usage = report.usage;
      const totalTokens = usage?.totalTokens ?? (usage ? usage.inputTokens + usage.outputTokens : null);
      const fields = [
        ['items', accuracy(scoring, t)], ['score', scoring?.score != null ? `${scoring.score}/${scoring.maxScore}` : '—'],
        ['format', scoring ? t(scoring.format === 'PASS' ? 'passFormat' : 'failFormat') : '—'],
        ['duration', seconds(report.durationMs)], ['ttft', seconds(report.ttftMs)], ['reasoning', effortLabel(report, t)],
        ['input', usage?.inputTokens ?? '—'], ['output', usage?.outputTokens ?? '—'], ['allTokens', totalTokens ?? '—'],
      ];
      return h('section', { 'aria-labelledby': 'dsh-checkup-report' },
        h('h2', { id: 'dsh-checkup-report' }, t('result')),
        h('p', { className: 'report-id' }, h('strong', null, report.label),
          h('span', { className: `status ${report.status === 'COMPLETE' ? 'good' : 'bad'}` }, t(report.status)),
          report.providerCode && h('span', { className: 'status muted' }, report.providerCode)),
        h('dl', { className: 'metrics' }, fields.map(([key, value]) =>
          h('div', { key }, h('dt', null, t(key)), h('dd', null, value)))),
        report.status === 'TOKEN_LIMIT' && h('p', null, t('tokenLimit')),
        (scoring?.formatIssues.length > 0) && h('p', { className: 'bad' }, scoring.formatIssues.map(t).join(' ')),
        scoring?.rows.length > 0 && h('p', { className: 'muted' }, t('q4Note')),
        scoring?.rows.map(row => h('details', { key: row.id },
          h('summary', null, `${row.id} · ${t(row.dimension)}`,
            h('span', { className: `status ${row.pass ? 'good' : 'bad'}` }, t(row.pass ? 'passed' : 'failed'))),
          h('div', { className: 'details-body' },
            row.id === 'Q4' && h('p', null, t('q4Question')),
            row.id === 'Q6' && row.dimension === 'electromagnetics' && h('p', null, t('q6Question')),
            h('p', null, `${t('answer')} · ${row.answer ?? '—'}`),
            row.expected && h('p', null, `${t('expected')} · ${row.expected}`),
            row.hanCount !== undefined && h('p', null, `${t('hanCount')} · ${row.hanCount}`),
            row.confidence !== null && h('p', null, `${t('confidence')} · ${Math.round(row.confidence * 100)}%`),
            row.issues.length > 0 && h('p', { className: 'bad' }, row.issues.map(t).join(' ')),
            row.steps.length > 0 && h(React.Fragment, null, t('steps'),
              h('ol', null, row.steps.map((step, index) => h('li', { key: index }, step))))))));
    }

    return {
      inject: ['slots', 'locale', 'connection'],
      apply(ctx) {
        const localeService = ctx.get('locale');
        const connection = ctx.get('connection');
        const historyTrimmed = trimSavedHistory();
        ctx.effect(() => localeService.register(namespace, { en, zh }));
        const t = localeService.bind(namespace);
        const subscribeLocale = listener => localeService.subscribe(listener);
        const getLocale = () => localeService.getSnapshot();
        const subscribeConnection = listener => connection.state.subscribe(listener);
        const getConnection = () => connection.state.getSnapshot();

        async function request(method, signal, payload = {}) {
          const result = await connection.rpc.call(endpoint, method, payload, signal);
          if (!result.ok) throw new Error(result.error.code);
          return result.value;
        }

        function Page({ standalone = false } = {}) {
          const locale = React.useSyncExternalStore(subscribeLocale, getLocale);
          const connected = React.useSyncExternalStore(subscribeConnection, getConnection) === 'connected';
          const [catalog, setCatalog] = React.useState(null);
          const [refresh, setRefresh] = React.useState(0);
          const [choice, setChoice] = React.useState('');
          const [effortChoice, setEffortChoice] = React.useState('');
          const [history, setHistory] = React.useState(readHistory);
          const [selected, setSelected] = React.useState(null);
          const [notice, setNotice] = React.useState('');
          const [storageError, setStorageError] = React.useState(!historyTrimmed);
          const [started, setStarted] = React.useState(null);
          const [elapsed, setElapsed] = React.useState(0);
          const operation = React.useRef(null);

          React.useEffect(() => {
            const controller = new AbortController();
            setCatalog(null);
            setEffortChoice('');
            if (!connected) return;
            request('models', AbortSignal.any([controller.signal, AbortSignal.timeout(12_000)]))
              .then(value => { if (!controller.signal.aborted) setCatalog(value); })
              .catch(() => { if (!controller.signal.aborted) setCatalog({ models: [], error: true }); });
            return () => controller.abort();
          }, [connected, refresh]);

          React.useEffect(() => () => {
            operation.current?.abort();
            operation.current = null;
          }, []);

          React.useEffect(() => {
            if (started === null) return;
            const timer = setInterval(() => setElapsed(Math.floor((performance.now() - started) / 1000)), 250);
            return () => clearInterval(timer);
          }, [started]);

          const model = catalog?.models.find(candidate => routeKey(candidate) === choice);
          const efforts = model?.efforts ?? [];
          const effort = efforts.find(candidate => candidate.id === effortChoice);
          const report = history.find(record => record.key === selected) ?? history[0];
          const formatDate = timestamp => new Date(timestamp).toLocaleString(locale.active);

          async function start(event) {
            event.preventDefault();
            if (!connected || !model || operation.current) return;
            const controller = new AbortController();
            const deadline = AbortSignal.timeout(100_000);
            operation.current = controller;
            setNotice('');
            setElapsed(0);
            setStarted(performance.now());
            try {
              const value = await request('run', AbortSignal.any([controller.signal, deadline]), {
                provider: model.provider, model: model.id,
                ...(effort ? { reasoningEffort: effort.id } : {}),
              });
              if (controller.signal.aborted) return;
              const record = { ...value, key: `${value.timestamp}:${choice}`, label: `${model.name} · ${model.providerName}` };
              const nextHistory = latestHistory([record, ...readHistory(), ...history]);
              try {
                localStorage.setItem(storageKey, JSON.stringify(nextHistory));
                setStorageError(false);
              } catch {
                setStorageError(true);
              }
              setHistory(nextHistory);
              setSelected(record.key);
            } catch (error) {
              if (!controller.signal.aborted) {
                const knownError = ['BUSY', 'INVALID_EFFORT'].includes(error.message);
                setNotice(deadline.aborted ? 'DEADLINE' : knownError ? error.message : 'requestError');
              }
            } finally {
              if (operation.current === controller) {
                operation.current = null;
                setStarted(null);
              }
            }
          }

          return h('main', { className: 'dsh-checkup' },
            h('style', null, css),
            standalone && h('h1', { style: { fontSize: '1.5rem', margin: '0 0 12px' } }, t('tab')),
            h('p', { className: 'muted' }, t('intro')),
            h('form', { onSubmit: start },
              h('div', { className: 'selectors' },
                h('div', { className: 'model-field' },
                  h('label', { htmlFor: 'dsh-checkup-model' }, t('model')),
                  h('select', {
                    id: 'dsh-checkup-model', value: model ? choice : '', disabled: !catalog?.models.length || started !== null,
                    onChange: event => {
                      setChoice(event.target.value);
                      setEffortChoice('');
                    },
                  },
                  h('option', { value: '' }, t('choose')),
                  catalog?.models.map(candidate => h('option', { key: routeKey(candidate), value: routeKey(candidate) },
                    `${candidate.name} · ${candidate.providerName}${candidate.name === candidate.id ? '' : ` (${candidate.id})`}`)))),
                h('div', { className: 'effort-field' },
                  h('label', { htmlFor: 'dsh-checkup-effort' }, t('reasoning')),
                  h('select', {
                    id: 'dsh-checkup-effort', value: effort?.id ?? '', disabled: !efforts.length || started !== null,
                    onChange: event => setEffortChoice(event.target.value),
                  },
                  h('option', { value: '' }, t(!model ? 'pickModelFirst' : efforts.length ? 'autoEffort' : 'noEfforts')),
                  efforts.map(({ id, name }) => h('option', { key: id, value: id }, name))))),
              h('div', { className: 'controls' },
                started === null
                  ? h('button', { className: 'primary', type: 'submit', disabled: !model || !connected }, t('start'))
                  : h('button', { type: 'button', onClick: () => {
                    operation.current?.abort();
                    setNotice('CANCELLED');
                  } }, t('cancel')),
                h('button', { type: 'button', onClick: () => setRefresh(refresh + 1), disabled: !catalog || started !== null }, t('reload')))),
            !catalog && h('p', { className: 'notice muted', role: 'status' }, t('discovering')),
            catalog?.error && h('p', { className: 'notice bad', role: 'status' }, t('catalogError')),
            catalog?.failed && h('p', { className: 'notice bad', role: 'status' }, t('catalogFailed')),
            catalog && !catalog.error && !catalog.failed && !catalog.models.length && h('p', { className: 'notice', role: 'status' }, t('noModels')),
            started !== null && h('div', { className: 'notice' },
              h('p', { role: 'status' }, t('running'), h('span', { 'aria-hidden': true }, ` · ${elapsed} s`)),
              h('progress', { 'aria-label': t('waiting') })),
            notice && h('p', { className: 'notice bad', role: 'alert' }, t(notice)),
            storageError && h('p', { className: 'notice muted', role: 'status' }, t('historyError')),
            report && h(Report, { report, t, key: report.key }),
            history.length > 0 && h('section', { 'aria-labelledby': 'dsh-checkup-history' },
              h('h2', { id: 'dsh-checkup-history' }, t('compare')),
              h('div', { className: 'table-scroll', tabIndex: 0, role: 'region', 'aria-label': t('compare') },
                h('table', null,
                  h('thead', null, h('tr', null, ['model', 'reasoning', 'date', 'items', 'format', 'duration', 'ttft', 'status', 'result']
                    .map(key => h('th', { key, scope: 'col' }, t(key))))),
                  h('tbody', null, history.map(record => h('tr', { key: record.key, 'data-current': record.key === report?.key },
                    h('td', null, record.label), h('td', null, effortLabel(record, t)), h('td', null, formatDate(record.timestamp)),
                    h('td', null, accuracy(record.scoring, t)),
                    h('td', null, record.scoring ? t(record.scoring.format === 'PASS' ? 'passFormat' : 'failFormat') : '—'),
                    h('td', null, seconds(record.durationMs)), h('td', null, seconds(record.ttftMs)), h('td', null, t(record.status)),
                    h('td', null, h('button', { type: 'button', onClick: () => setSelected(record.key), 'aria-pressed': record.key === report?.key },
                      t(record.key === report?.key ? 'current' : 'view'))))))))));
        }

        ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: namespace }, () =>
          h('div', { style: { width: '100%', height: '100%', minHeight: 0, overflow: 'auto' } },
            h(Page, { standalone: true }))));
        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist', id: namespace, order: 2, label: () => t('tab'),
        }, ({ size }) => h('svg', {
          width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
          strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true,
        }, h('circle', { cx: 12, cy: 12, r: 9 }), h('path', { d: 'M5.5 12H9l2-4.5 2.5 9 2-4.5h3' }))));
        ctx.slots.inject('plugins.tab', () => ctx.slots.register({
          name: 'plugins.tab', id: namespace, order: 15, label: () => t('tab'),
        }, Page));
      },
    };
  },
});

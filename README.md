# 模型体检

在 DeepSeek Harness 的「插件 → 模型体检」中选择已接入的模型，再点「开始体检」。单次体检使用一个流式请求。报告显示各题判分、总耗时、首字延迟和服务商返回的 Token 用量。当前浏览器的本地存储只保留最近 5 份报告供横向对比，较旧的报告会自动删除。

- 六道文字题覆盖组合与模运算、条件概率、演绎逻辑、指令遵循、状态追踪和电磁场理论。每题 1 分，纯 JSON 和字段契约合格另计 1 分，满分 7 分。能从包装文字或以题号为字段的 JSON 中恢复的答案照常判分，JSON 格式项失分。没有可读取的答案时显示「未能判分」。
- Q3 以「前提矛盾」和由三句话推出的说谎人数为判分锚点。Q4 计 25 至 45 个汉字，检查一句话、必含词和三个禁用词。解释原文保留供人工查看。
- 选定模型后，可从「推理档位」选择该模型声明支持的档位。「自动选择」依次尝试 `low`、`minimal`、`medium`，没有匹配项时由服务商适配器决定。报告和历史对比显示请求使用的档位。
- Host 请求限时 90 秒。界面最多等待 100 秒，为接收超时报告留出时间。请求使用 `temperature=0` 和 16,384 Token 的输出上限。实际参数是否生效取决于服务商适配器。
- 首字延迟从派发流式请求到第一段可见作答文本。总耗时包括模型目录校验、流式请求和评分。服务商未返回用量时，界面显示「—」。

## Model checkup

Open **Plugins → Model checkup**, choose a connected model and a supported reasoning effort, then start a run. Automatic mode tries `low`, `minimal`, and `medium` in that order before deferring to the provider adapter. The browser keeps the latest five reports. The test gives one point per correct answer across six text questions and one for strict JSON and schema compliance, for a maximum of seven points. The requested output limit is 16,384 tokens. The Host request has a 90-second limit. The interface waits up to 100 seconds to allow time for the timeout report to arrive.

## Compatibility

Version 1.2.8 adapts to DSH `0.2.3-alpha.4`: the Host model list now comes from `ctx.modelController.catalog()` (the `sessionController.modelCatalog()` method is gone in alpha.4). `engines.dsh` is `^0.2.3-alpha.4`. The Client page and the `llm.isModelInCatalog` / `llm.prepareCall` streaming API used by the run path are unchanged in alpha.4.

Version 1.2.9 fixes the Q3 logic anchor: the last step of Q3 may lead with count phrasing such as `仅按三句话推出` / `根据三句话可知` before `说谎人数=2` (previously the anchor regex only accepted `由三句话推出` and marked a correct run as failed). `npm test` runs the Q3 anchor regression tests in `tests/q3-anchor.test.mjs`.

Version 1.2.10 adapts to DSH `0.3.0-rc.2`: `engines.dsh` is `^0.3.0-rc.2`. The Host model list (`ctx.modelController.catalog()`), the `ctx.connection.rpc` channel, and the `llm.isModelInCatalog` / `llm.prepareCall` streaming path are verified against 0.3.0-rc.2.

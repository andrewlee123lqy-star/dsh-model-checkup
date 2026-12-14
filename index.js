import { bounded, runCheckup } from './benchmark.js';

export const inject = ['connection', 'webServer', 'llm', 'modelController'];

const success = value => ({ ok: true, value });
const failure = (code, message) => ({ ok: false, error: { code, message, details: {} } });
const routePart = value => typeof value === 'string' && value.trim().length > 0 && value.length <= 512;

export function apply(ctx) {
  const llm = ctx.llm;
  const modelController = ctx.modelController;
  let activeRun;

  ctx.effect(() => () => activeRun?.abort());

  ctx.connection.rpc.handle('/local-model-checkup', async (method, payload, signal, peer) => {
    if (peer.principal.kind !== 'owner') return failure('FORBIDDEN', 'Harness owner access is required.');
    if (method === 'models') {
      try {
        const catalog = await bounded(10_000, signal, () => modelController.catalog());
        const models = catalog.groups.flatMap(group => group.models.map(({ id, name, reasoning }) => ({
          id, name, provider: group.id, providerName: group.name,
          efforts: reasoning?.efforts.map(({ id, name }) => ({ id, name })) ?? [],
        })));
        return success({ models, failed: catalog.failures.length > 0 });
      } catch {
        return failure('CATALOG_ERROR', 'Could not list connected models.');
      }
    }
    if (method !== 'run') return failure('BAD_METHOD', 'Unknown checkup action.');
    if (!routePart(payload?.provider) || !routePart(payload?.model)) {
      return failure('BAD_SELECTION', 'Choose a connected model.');
    }
    const { provider, model, reasoningEffort } = payload;
    if (reasoningEffort !== undefined && !routePart(reasoningEffort)) {
      return failure('INVALID_EFFORT', 'Choose an available reasoning effort.');
    }
    if (activeRun) return failure('BUSY', 'A checkup is already in progress.');
    activeRun = new AbortController();
    try {
      return success(await runCheckup(llm, { provider, model, reasoningEffort },
        AbortSignal.any([signal, activeRun.signal])));
    } finally {
      activeRun = undefined;
    }
  });
}

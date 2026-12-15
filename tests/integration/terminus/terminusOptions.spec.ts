import jsLogger from '@map-colonies/js-logger';
import { DependencyContainer } from 'tsyringe';
import { SERVICES } from '../../../src/common/constants';
import { tracing } from '../../../src/common/tracing';
import { CATALOG_SYNC_MANAGER, registerExternalValues } from '../../../src/containerConfig';
import { getTerminusOptions } from '../../../src/terminusOptions';

describe('terminus options', function () {
  const stopCatalogSync = jest.fn();
  let container: DependencyContainer;

  beforeAll(async function () {
    container = await registerExternalValues({
      override: [
        { token: SERVICES.LOGGER, provider: { useValue: jsLogger({ enabled: false }) } },
        {
          token: CATALOG_SYNC_MANAGER,
          provider: { useValue: { start: (): void => undefined, stop: stopCatalogSync, isReady: (): boolean => true } },
        },
      ],
    });
  });

  it('should register only the health check paths', function () {
    const options = getTerminusOptions(container);

    expect(Object.keys(options.healthChecks ?? {})).toEqual(['/liveness', '/readiness']);
  });

  it('should stop the catalog sync and tracing when terminus calls onSignal', async function () {
    const stopTracing = jest.spyOn(tracing, 'stop').mockResolvedValue(undefined);
    const options = getTerminusOptions(container);

    await options.onSignal?.();

    expect(stopCatalogSync).toHaveBeenCalledTimes(1);
    expect(stopTracing).toHaveBeenCalledTimes(1);
  });
});

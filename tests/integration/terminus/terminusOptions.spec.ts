import jsLogger from '@map-colonies/js-logger';
import { DependencyContainer } from 'tsyringe';
import { SERVICES } from '../../../src/common/constants';
import { tracing } from '../../../src/common/tracing';
import { CATALOG_SYNC_MANAGER, registerExternalValues } from '../../../src/containerConfig';
import { getTerminusOptions } from '../../../src/terminusOptions';

describe('terminus options', function () {
  const stopCatalogSync = jest.fn();
  const isReady = jest.fn<boolean, []>();
  let container: DependencyContainer;

  beforeAll(async function () {
    container = await registerExternalValues({
      override: [
        { token: SERVICES.LOGGER, provider: { useValue: jsLogger({ enabled: false }) } },
        {
          token: CATALOG_SYNC_MANAGER,
          provider: { useValue: { start: (): void => undefined, stop: stopCatalogSync, isReady } },
        },
      ],
    });
  });

  it('should register only the health check paths', function () {
    const options = getTerminusOptions(container);

    expect(Object.keys(options.healthChecks ?? {})).toEqual(['/liveness', '/readiness']);
  });

  it('should reject the readiness check while the catalog is not loaded', async function () {
    isReady.mockReturnValue(false);
    const readinessCheck = getTerminusOptions(container).healthChecks?.['/readiness'] as () => Promise<void>;

    await expect(readinessCheck()).rejects.toThrow('catalog not loaded');
  });

  it('should resolve the readiness check once the catalog is loaded', async function () {
    isReady.mockReturnValue(true);
    const readinessCheck = getTerminusOptions(container).healthChecks?.['/readiness'] as () => Promise<void>;

    await expect(readinessCheck()).resolves.toBeUndefined();
  });

  it('should stop the catalog sync and tracing when terminus calls onSignal', async function () {
    const stopTracing = jest.spyOn(tracing, 'stop').mockResolvedValue(undefined);
    const options = getTerminusOptions(container);

    await options.onSignal?.();

    expect(stopCatalogSync).toHaveBeenCalledTimes(1);
    expect(stopTracing).toHaveBeenCalledTimes(1);
  });
});

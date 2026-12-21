import config from 'config';
import jsLogger from '@map-colonies/js-logger';
import { PycswDemCatalogRecord } from '@map-colonies/mc-model-types';
import { CswClientWrapper } from '../../../../src/common/csw/cswClientWrapper';
import { CatalogSyncManager } from '../../../../src/heights/models/catalogSyncManager';
import { CatalogRecords } from '../../../../src/heights/models/catalogRecords';
import DEMTerrainCacheManager from '../../../../src/heights/models/DEMTerrainCacheManager';
import { syncRetryDelay } from '../../../../src/heights/utilities';

const RECORDS = [{ id: 'r1', links: [{ protocol: 'GEOTIFF', url: 'https://gw/cogs/r1.tif' }] }] as unknown as PycswDemCatalogRecord[];

function makeCacheManager(missingProviders = false): {
  cacheManager: DEMTerrainCacheManager;
  initProviders: jest.Mock;
  openMissingProviders: jest.Mock;
} {
  const initProviders = jest.fn().mockResolvedValue(undefined);
  const openMissingProviders = jest.fn().mockResolvedValue(undefined);
  const hasMissingProviders = jest.fn().mockReturnValue(missingProviders);
  return {
    cacheManager: { initProviders, openMissingProviders, hasMissingProviders, heightProviders: {} } as unknown as DEMTerrainCacheManager,
    initProviders,
    openMissingProviders,
  };
}

describe('CatalogSyncManager', () => {
  let manager: CatalogSyncManager | undefined;

  afterEach(() => {
    manager?.stop();
    manager = undefined;
    jest.restoreAllMocks();
    jest.useRealTimers();
  });

  it('fetches records, updates the cache, and rebuilds providers on first run', async () => {
    jest.spyOn(CswClientWrapper.prototype, 'getRecords').mockResolvedValue(RECORDS);
    const catalogRecords = new CatalogRecords();
    const { cacheManager, initProviders } = makeCacheManager();

    manager = new CatalogSyncManager(config, jsLogger({ enabled: false }));
    manager.start(catalogRecords, cacheManager);
    await new Promise((resolve) => setImmediate(resolve));

    expect(Object.keys(catalogRecords.getValue())).toEqual(['r1']);
    expect(initProviders).toHaveBeenCalledWith(RECORDS);
  });

  it('does not rebuild providers when the fetched records are unchanged', async () => {
    jest.spyOn(CswClientWrapper.prototype, 'getRecords').mockResolvedValue(RECORDS);
    const catalogRecords = new CatalogRecords();
    catalogRecords.setValue(Object.fromEntries(RECORDS.map((r) => [r.id as string, r])));
    const { cacheManager, initProviders } = makeCacheManager();

    manager = new CatalogSyncManager(config, jsLogger({ enabled: false }));
    manager.start(catalogRecords, cacheManager);
    await new Promise((resolve) => setImmediate(resolve));

    expect(initProviders).not.toHaveBeenCalled();
  });

  it('logs and survives a fetch error without throwing', async () => {
    jest.spyOn(CswClientWrapper.prototype, 'getRecords').mockRejectedValue(new Error('csw down'));
    const logger = jsLogger({ enabled: false });
    const errorSpy = jest.spyOn(logger, 'error');
    const { cacheManager, initProviders } = makeCacheManager();

    manager = new CatalogSyncManager(config, logger);
    manager.start(new CatalogRecords(), cacheManager);
    await new Promise((resolve) => setImmediate(resolve));

    expect(errorSpy).toHaveBeenCalled();
    expect(initProviders).not.toHaveBeenCalled();
  });

  it('schedules the next run with the configured interval after a cycle completes', async () => {
    const setTimeoutSpy = jest.spyOn(global, 'setTimeout');
    jest.spyOn(CswClientWrapper.prototype, 'getRecords').mockResolvedValue(RECORDS);
    const interval = config.get<number>('synchRecordsInterval');

    manager = new CatalogSyncManager(config, jsLogger({ enabled: false }));
    manager.start(new CatalogRecords(), makeCacheManager().cacheManager);
    await new Promise((resolve) => setImmediate(resolve));

    const scheduledWithInterval = setTimeoutSpy.mock.calls.filter((call) => call[1] === interval);
    expect(scheduledWithInterval.length).toBeGreaterThanOrEqual(1);
  });

  it('stop() clears the pending timer so no further run is scheduled', async () => {
    jest.spyOn(CswClientWrapper.prototype, 'getRecords').mockResolvedValue(RECORDS);
    const clearTimeoutSpy = jest.spyOn(global, 'clearTimeout');

    manager = new CatalogSyncManager(config, jsLogger({ enabled: false }));
    manager.start(new CatalogRecords(), makeCacheManager().cacheManager);
    await new Promise((resolve) => setImmediate(resolve));
    manager.stop();

    expect(clearTimeoutSpy).toHaveBeenCalled();
  });

  it('retries a failed fetch with backoff instead of the full interval', async () => {
    const setTimeoutSpy = jest.spyOn(global, 'setTimeout');
    jest.spyOn(CswClientWrapper.prototype, 'getRecords').mockRejectedValue(new Error('csw down'));
    const interval = config.get<number>('synchRecordsInterval');

    manager = new CatalogSyncManager(config, jsLogger({ enabled: false }));
    manager.start(new CatalogRecords(), makeCacheManager().cacheManager);
    await new Promise((resolve) => setImmediate(resolve));

    expect(setTimeoutSpy).toHaveBeenLastCalledWith(expect.any(Function), syncRetryDelay(1, interval));
  });

  it('returns to the configured interval after a failed fetch succeeds', async () => {
    // run the retry immediately so the test doesn't wait for the real backoff
    const setTimeoutSpy = jest.spyOn(global, 'setTimeout').mockImplementationOnce((callback: () => void) => {
      callback();
      return undefined as unknown as NodeJS.Timeout;
    });
    jest.spyOn(CswClientWrapper.prototype, 'getRecords').mockRejectedValueOnce(new Error('csw down')).mockResolvedValue(RECORDS);
    const interval = config.get<number>('synchRecordsInterval');

    manager = new CatalogSyncManager(config, jsLogger({ enabled: false }));
    manager.start(new CatalogRecords(), makeCacheManager().cacheManager);
    await new Promise((resolve) => setImmediate(resolve));

    expect(setTimeoutSpy).toHaveBeenNthCalledWith(1, expect.any(Function), syncRetryDelay(1, interval));

    expect(setTimeoutSpy).toHaveBeenLastCalledWith(expect.any(Function), interval);
  });

  it('does not rebuild providers when the same records return in a different order', async () => {
    const twoRecords = [
      { id: 'a', links: [{ protocol: 'GEOTIFF', url: 'https://gw/cogs/a.tif' }] },
      { id: 'b', links: [{ protocol: 'GEOTIFF', url: 'https://gw/cogs/b.tif' }] },
    ] as unknown as PycswDemCatalogRecord[];
    jest.spyOn(CswClientWrapper.prototype, 'getRecords').mockResolvedValue([twoRecords[1], twoRecords[0]]);
    const catalogRecords = new CatalogRecords();
    catalogRecords.setValue(Object.fromEntries(twoRecords.map((record) => [record.id as string, record])));
    const { cacheManager, initProviders } = makeCacheManager();

    manager = new CatalogSyncManager(config, jsLogger({ enabled: false }));
    manager.start(catalogRecords, cacheManager);
    await new Promise((resolve) => setImmediate(resolve));

    expect(initProviders).not.toHaveBeenCalled();
  });

  it('rebuilds providers before publishing the new catalog', async () => {
    jest.spyOn(CswClientWrapper.prototype, 'getRecords').mockResolvedValue(RECORDS);
    const catalogRecords = new CatalogRecords();
    const initProviders = jest.fn().mockImplementation(async () => {
      // the new catalog must not be visible while providers are still being (re)built
      expect(Object.keys(catalogRecords.getValue())).toEqual([]);
      await Promise.resolve();
    });
    const cacheManager = { initProviders, hasMissingProviders: () => false } as unknown as DEMTerrainCacheManager;

    manager = new CatalogSyncManager(config, jsLogger({ enabled: false }));
    manager.start(catalogRecords, cacheManager);
    await new Promise((resolve) => setImmediate(resolve));

    expect(initProviders).toHaveBeenCalledWith(RECORDS);
    expect(Object.keys(catalogRecords.getValue())).toEqual(['r1']);
  });

  it('opens only the missing providers for an unchanged catalog, without a full rebuild', async () => {
    jest.spyOn(CswClientWrapper.prototype, 'getRecords').mockResolvedValue(RECORDS);
    const catalogRecords = new CatalogRecords();
    catalogRecords.setValue(Object.fromEntries(RECORDS.map((r) => [r.id as string, r])));
    const { cacheManager, initProviders, openMissingProviders } = makeCacheManager(true);

    manager = new CatalogSyncManager(config, jsLogger({ enabled: false }));
    manager.start(catalogRecords, cacheManager);
    await new Promise((resolve) => setImmediate(resolve));

    expect(openMissingProviders).toHaveBeenCalledWith(RECORDS);
    expect(initProviders).not.toHaveBeenCalled();
  });

  it('does a full rebuild when the catalog changed, even with providers missing', async () => {
    jest.spyOn(CswClientWrapper.prototype, 'getRecords').mockResolvedValue(RECORDS);
    const { cacheManager, initProviders, openMissingProviders } = makeCacheManager(true);

    manager = new CatalogSyncManager(config, jsLogger({ enabled: false }));
    manager.start(new CatalogRecords(), cacheManager);
    await new Promise((resolve) => setImmediate(resolve));

    expect(initProviders).toHaveBeenCalledWith(RECORDS);
    expect(openMissingProviders).not.toHaveBeenCalled();
  });

  it('retries with backoff while providers are still missing after a rebuild', async () => {
    const setTimeoutSpy = jest.spyOn(global, 'setTimeout');
    jest.spyOn(CswClientWrapper.prototype, 'getRecords').mockResolvedValue(RECORDS);
    const interval = config.get<number>('synchRecordsInterval');

    manager = new CatalogSyncManager(config, jsLogger({ enabled: false }));
    manager.start(new CatalogRecords(), makeCacheManager(true).cacheManager);
    await new Promise((resolve) => setImmediate(resolve));

    expect(setTimeoutSpy).toHaveBeenLastCalledWith(expect.any(Function), syncRetryDelay(1, interval));
  });

  it('returns to the configured interval once the missing providers open', async () => {
    // run the retry immediately so the test doesn't wait for the real backoff
    const setTimeoutSpy = jest.spyOn(global, 'setTimeout').mockImplementationOnce((callback: () => void) => {
      callback();
      return undefined as unknown as NodeJS.Timeout;
    });
    jest.spyOn(CswClientWrapper.prototype, 'getRecords').mockResolvedValue(RECORDS);
    const interval = config.get<number>('synchRecordsInterval');
    let providersMissing = true;
    const openMissingProviders = jest.fn().mockImplementation(async () => {
      providersMissing = false;
      await Promise.resolve();
    });
    const cacheManager = {
      initProviders: jest.fn().mockResolvedValue(undefined),
      openMissingProviders,
      hasMissingProviders: () => providersMissing,
    } as unknown as DEMTerrainCacheManager;

    manager = new CatalogSyncManager(config, jsLogger({ enabled: false }));
    manager.start(new CatalogRecords(), cacheManager);
    await new Promise((resolve) => setImmediate(resolve));

    expect(setTimeoutSpy).toHaveBeenNthCalledWith(1, expect.any(Function), syncRetryDelay(1, interval));
    expect(openMissingProviders).toHaveBeenCalledTimes(1);
    expect(setTimeoutSpy).toHaveBeenLastCalledWith(expect.any(Function), interval);
  });

  describe('isReady', () => {
    it('is false before the first sync', () => {
      jest.spyOn(CswClientWrapper.prototype, 'getRecords').mockReturnValue(new Promise(() => undefined));
      manager = new CatalogSyncManager(config, jsLogger({ enabled: false }));
      expect(manager.isReady()).toBe(false);
      manager.start(new CatalogRecords(), makeCacheManager().cacheManager);
      expect(manager.isReady()).toBe(false);
    });

    it('is false while the catalog fetch keeps failing', async () => {
      jest.spyOn(CswClientWrapper.prototype, 'getRecords').mockRejectedValue(new Error('csw down'));

      manager = new CatalogSyncManager(config, jsLogger({ enabled: false }));
      manager.start(new CatalogRecords(), makeCacheManager().cacheManager);
      await new Promise((resolve) => setImmediate(resolve));

      expect(manager.isReady()).toBe(false);
    });

    it('is true after a successful fetch even when no provider opened', async () => {
      jest.spyOn(CswClientWrapper.prototype, 'getRecords').mockResolvedValue(RECORDS);

      manager = new CatalogSyncManager(config, jsLogger({ enabled: false }));
      manager.start(new CatalogRecords(), makeCacheManager(true).cacheManager);
      await new Promise((resolve) => setImmediate(resolve));

      expect(manager.isReady()).toBe(true);
    });

    it('is true after a successful fetch of an empty catalog', async () => {
      jest.spyOn(CswClientWrapper.prototype, 'getRecords').mockResolvedValue([]);

      manager = new CatalogSyncManager(config, jsLogger({ enabled: false }));
      manager.start(new CatalogRecords(), makeCacheManager().cacheManager);
      await new Promise((resolve) => setImmediate(resolve));

      expect(manager.isReady()).toBe(true);
    });

    it('stays true when a later fetch fails', async () => {
      // run the retry immediately so the second fetch happens within the test
      jest.spyOn(global, 'setTimeout').mockImplementationOnce((callback: () => void) => {
        callback();
        return undefined as unknown as NodeJS.Timeout;
      });
      const getRecords = jest.spyOn(CswClientWrapper.prototype, 'getRecords');
      getRecords.mockResolvedValueOnce(RECORDS).mockRejectedValue(new Error('csw down'));

      manager = new CatalogSyncManager(config, jsLogger({ enabled: false }));
      manager.start(new CatalogRecords(), makeCacheManager().cacheManager);
      await new Promise((resolve) => setImmediate(resolve));

      expect(getRecords).toHaveBeenCalledTimes(2);
      expect(manager.isReady()).toBe(true);
    });
  });
});

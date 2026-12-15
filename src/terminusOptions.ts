import { TerminusOptions } from '@godaddy/terminus';
import { DependencyContainer } from 'tsyringe';
import { CATALOG_SYNC_MANAGER } from './containerConfig';
import { CatalogSyncManager } from './heights/models/catalogSyncManager';

export const getTerminusOptions = (container: DependencyContainer): TerminusOptions => {
  const stubHealthcheck = async (): Promise<void> => Promise.resolve();
  const catalogSyncManager = container.resolve<CatalogSyncManager>(CATALOG_SYNC_MANAGER);
  const readinessCheck = async (): Promise<void> => {
    if (!catalogSyncManager.isReady()) {
      throw new Error('catalog not loaded');
    }
    return Promise.resolve();
  };

  return {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    healthChecks: { '/liveness': stubHealthcheck, '/readiness': readinessCheck },
    onSignal: container.resolve('onSignal'),
  };
};

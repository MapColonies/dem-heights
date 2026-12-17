import { TerminusOptions } from '@godaddy/terminus';
import { DependencyContainer } from 'tsyringe';
import { LIVENESS_PATH, READINESS_PATH } from './common/constants';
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
    healthChecks: { [LIVENESS_PATH]: stubHealthcheck, [READINESS_PATH]: readinessCheck },
    onSignal: container.resolve('onSignal'),
  };
};

import { Application } from 'express';
import httpStatusCodes from 'http-status-codes';
import jsLogger from '@map-colonies/js-logger';
import * as supertest from 'supertest';
import { getApp } from '../../../src/app';
import { SERVICES } from '../../../src/common/constants';
import { CATALOG_SYNC_MANAGER } from '../../../src/containerConfig';

describe('readiness', function () {
  let app: Application;
  let catalogReady: boolean;

  beforeAll(async function () {
    app = (await getApp({
      override: [
        { token: SERVICES.LOGGER, provider: { useValue: jsLogger({ enabled: false }) } },
        {
          token: CATALOG_SYNC_MANAGER,
          provider: { useValue: { start: (): void => undefined, stop: (): void => undefined, isReady: (): boolean => catalogReady } },
        },
      ],
    })) as Application;
  });

  it.each(['/readiness', '/readiness?token=some-token', '/readiness/'])(
    'should return 200 for GET %s when the catalog is loaded',
    async function (path) {
      catalogReady = true;

      const response = await supertest.agent(app).get(path);

      expect(response.status).toBe(httpStatusCodes.OK);
      expect(response.body).toEqual({ status: 'ok' });
    }
  );

  it('should return 503 for GET /readiness?token=some-token when the catalog is not loaded', async function () {
    catalogReady = false;

    const response = await supertest.agent(app).get('/readiness?token=some-token');

    expect(response.status).toBe(httpStatusCodes.SERVICE_UNAVAILABLE);
    expect(response.body).toEqual({ status: 'error' });
  });
});

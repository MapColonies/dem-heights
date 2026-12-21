import { Application } from 'express';
import httpStatusCodes from 'http-status-codes';
import jsLogger from '@map-colonies/js-logger';
import * as supertest from 'supertest';
import { getApp } from '../../../src/app';
import { SERVICES } from '../../../src/common/constants';
import { CATALOG_SYNC_MANAGER } from '../../../src/containerConfig';

describe('liveness', function () {
  let app: Application;

  beforeAll(async function () {
    app = (await getApp({
      override: [
        { token: SERVICES.LOGGER, provider: { useValue: jsLogger({ enabled: false }) } },
        { token: CATALOG_SYNC_MANAGER, provider: { useValue: { start: (): void => undefined, stop: (): void => undefined } } },
      ],
    })) as Application;
  });

  it.each(['/liveness', '/liveness?token=some-token', '/liveness/'])('should return 200 for GET %s', async function (path) {
    const response = await supertest.agent(app).get(path);

    expect(response.status).toBe(httpStatusCodes.OK);
    expect(response.body).toEqual({ status: 'ok' });
  });
});

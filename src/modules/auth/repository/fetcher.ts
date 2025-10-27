import {
  createAxios,
  type ICreation,
  requestInterceptor as reqInterceptor,
  responseInterceptor as resInterceptor,
} from '@/utils/fetcher/lib/axios/index.ts';

import {
  IRequestLogin,
} from '@/domain/auth/entity.js';

import { logger } from '@/shared/utils/common';
import {FetcherAdapter} from "@/utils/fetcher/index.js";

export default class AuthFetcher extends FetcherAdapter {
  constructor() {
    super();
  }

  setFetcherInstance(baseURL: string, context: { eventName: string }, headers?: any) {
    const creation: ICreation = {
      baseURL: baseURL,
      requestInterceptor: reqInterceptor(context, logger),
      responseInterceptor: resInterceptor(context, logger),
    };
    const fetcher = createAxios(creation);
    fetcher.setHeaders({
      ...headers,
    });
    return this.setFetcher(fetcher.instance);
  }

  async requestLogin(data: IRequestLogin) {
    try {
      this.setFetcherInstance(process.env.LOCAL_BASE_URL!, {
        eventName: '[Linkage - Local API] Request Login Challange',
      });
      this.setData(data);
      this.setUrl('/api/login/linkage');
      return await this.post();
    } catch (error) {
      throw error;
    }
  }
}

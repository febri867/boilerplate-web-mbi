/*
In this library provided the AxiosFetch & Builder
AxiosFetch is the main function to create your axios instance implement BaseFetch from Fetcher standard. This instance can be injected to FetcherAdapter
AxiosHelper is helper to facilitate the create axios instance form AxiosFetch library
*/

import { AxiosError, AxiosRequestConfig, AxiosResponse } from "axios";

export { AxiosFetcher } from "./fetcher.js";
export {
  createAxios,
  clientErrorHandler,
  maskingError,
  maskingConfig,
} from "./helper.js";
export { requestInterceptor, responseInterceptor } from "./interceptor.js";
export type {
  IRequestInterceptor,
  IResponseInterceptor,
  ICreation,
} from "./types.js";
export type { AxiosError, AxiosRequestConfig, AxiosResponse };

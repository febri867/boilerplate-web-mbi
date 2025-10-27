/*
This is the Standar Types for the AxiosFetcher library
*/

import { AxiosError, AxiosRequestConfig, AxiosResponse } from "axios";

// The request interceptor must be at least implement this interface
export interface IRequestInterceptor {
  success: (config: AxiosRequestConfig, context: any) => AxiosRequestConfig;
  error: (error: AxiosError, context: any) => Promise<AxiosError>;
}

// The response interceptor must be at least implement this interface
export interface IResponseInterceptor {
  success: (response: AxiosResponse, context: any) => AxiosResponse;
  error: (error: AxiosError, context: any) => Promise<AxiosError>;
}

// The axios creation parameter must be at least implement this interface
export interface ICreation {
  baseURL: string;
  auth?: string;
  requestInterceptor?: IRequestInterceptor;
  responseInterceptor?: IResponseInterceptor;
  timeout?: number;
}

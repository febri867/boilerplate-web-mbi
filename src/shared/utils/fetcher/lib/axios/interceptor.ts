import { AxiosError, AxiosRequestConfig, AxiosResponse } from "axios";
import type { ILogger } from "@projectaltair/gemini-logger";

import { IRequestInterceptor, IResponseInterceptor } from "./types.js";
import { maskingConfig, maskingError } from "./helper.js";

// Request Interceptor
const onRequest = (
  config: AxiosRequestConfig,
  context: any,
  logger?: ILogger
): AxiosRequestConfig => {
  const maskedConfig = maskingConfig(JSON.parse(JSON.stringify(config)));
  const data = {
    domain: maskedConfig.baseURL,
    path: maskedConfig.url,
    header: maskedConfig.headers,
    body: maskedConfig.data,
  };
  context = {
    ...context,
    eventName: `Request :: ${context.eventName} :: Success`,
  };
  if (logger) {
    logger.info({ ...data, ...context });
  }
  return config;
};

const onRequestError = (
  error: AxiosError,
  context: any,
  logger?: ILogger
): Promise<AxiosError> => {
  const maskedError = maskingError(JSON.parse(JSON.stringify(error)));
  context = {
    ...context,
    eventName: `Request :: ${context.eventName} :: Error`,
  };
  if (logger) {
    logger.error({ ...maskedError, ...context });
  }
  return Promise.reject(error);
};

const requestInterceptor = (
  context?: any,
  logger?: ILogger
): IRequestInterceptor => {
  return {
    success: (config: AxiosRequestConfig) => onRequest(config, context, logger),
    error: (error: AxiosError) => onRequestError(error, context, logger),
  };
};

// Response Interceptor
const onResponse = (
  response: AxiosResponse,
  context: any,
  logger?: ILogger
): AxiosResponse => {
  const config = response.config;
  const data = {
    domain: config.baseURL,
    path: config.url,
    status: response.status,
    body: response.data,
  };
  context = {
    ...context,
    eventName: `Response :: ${context.eventName} :: Success`,
  };
  if (logger) {
    logger.info({ ...data, ...context });
  }
  if (response.data !== undefined) {
    return response.data;
  }
  return response;
};

const onResponseError = (
  error: AxiosError,
  context: any,
  logger?: ILogger
): Promise<AxiosError> => {
  context = {
    ...context,
    eventName: `Response :: ${context.eventName} :: Error`,
  };

  if (error.response && logger) {
    logger.error({
      ...maskingConfig(error.response.config),
      ...context,
      error_data: error.response.data,
    });
  } else if (!error.response && logger) {
    logger.error({
      ...maskingConfig(error.config),
      ...context,
      error_data: error,
    });
  }

  if (error.response) {
    return Promise.reject(error.response);
  }
  return Promise.reject(error);
};

const responseInterceptor = (
  context?: any,
  logger?: ILogger
): IResponseInterceptor => {
  return {
    success: (response: AxiosResponse) => onResponse(response, context, logger),
    error: (error: AxiosError) => onResponseError(error, context, logger),
  };
};

export { requestInterceptor, responseInterceptor };

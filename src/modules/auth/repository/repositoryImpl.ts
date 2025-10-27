import Fetcher from './fetcher.ts';
import {
  type IRequestLogin
} from '@/domain/auth/entity.ts';
import type {IResponseLogin} from "@/domain/auth/entity.js";
import type AuthRepository from "@/domain/auth/repository.js";

export default class AuthRepositoryImpl implements AuthRepository {
  private fetcher: Fetcher;

  constructor(fetcher: Fetcher) {
    this.fetcher = fetcher;
  }

  async requestLogin(payload: IRequestLogin): Promise<IResponseLogin> {
    try {
      return await this.fetcher.requestLogin(payload);
    } catch (error) {
      throw error;
    }
  }
}

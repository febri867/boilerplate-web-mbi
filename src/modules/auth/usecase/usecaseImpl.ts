import {
  type IRequestLogin,
} from '@/domain/auth/entity.js';
import type AuthUseCase from "@/domain/auth/usecase.js";
import type AuthRepository from "@/domain/auth/repository.js";
import type {IResponseLogin} from "@/domain/auth/entity.js";

export default class AuthUseCaseImpl implements AuthUseCase{
  private repository: AuthRepository;

  constructor(repository: AuthRepository) {
    this.repository = repository;
  }

  async requestLogin(payload: IRequestLogin): Promise<IResponseLogin> {
    return await this.repository.requestLogin(payload);
  }
}

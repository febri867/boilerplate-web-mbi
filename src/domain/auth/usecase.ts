import {
  type IRequestLogin, type IResponseLogin,
} from './entity.ts';

export default interface AuthUseCase {
  requestLogin: (payload: IRequestLogin) => Promise<IResponseLogin>;
}

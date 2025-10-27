import type {IRequestLogin,IResponseLogin} from "@/domain/auth/entity.js";

export default interface AuthRepository {
  requestLogin: (payload: IRequestLogin) => Promise<IResponseLogin>;
}

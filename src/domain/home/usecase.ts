import {
 type IResponseUserDetail,
} from './entity.ts';

export default interface HomeUseCase {
  requestUserDetails: () => Promise<IResponseUserDetail>;
}

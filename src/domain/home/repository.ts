import type {IResponseUserDetail} from "@/domain/home/entity.js";

export default interface HomeRepository {
  requestUserDetails: () => Promise<IResponseUserDetail>;
}

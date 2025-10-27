import AuthUseCaseImpl from '@/modules/auth/usecase/usecaseImpl.ts';
import AuthRepositoryImpl from '@/modules/auth/repository/repositoryImpl.ts';
import AuthFetcher from '@/modules/auth/repository/fetcher.ts';

export const fetcher = new AuthFetcher();
export const repository = new AuthRepositoryImpl(fetcher);
export const usecase = new AuthUseCaseImpl(repository);

import { loadable } from '@/utils/loadable/index.js';
import {Route} from "@tanstack/react-router";
import rootRoute from '@/utils/pages/base-layout/index.js';

const LoginPage = loadable(() => import('./index.js'));

const Login = new Route({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: () => <LoginPage/>,
})

export default Login;

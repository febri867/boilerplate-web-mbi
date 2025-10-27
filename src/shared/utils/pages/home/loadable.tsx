import { loadable } from '@/utils/loadable';
import {Route} from "@tanstack/react-router";
import rootRoute from '@/utils/pages/base-layout';

const HomePage = loadable(() => import('./index.js'));

const Home = new Route({
  getParentRoute: () => rootRoute,
  path: '/home',
  component: () => <HomePage/>,
})

export default Home;

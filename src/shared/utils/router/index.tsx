import { RootRoute, Route, Router } from '@tanstack/react-router'
import Home from "@/utils/pages/home/loadable.js";
import Login from "@/utils/pages/login/loadable.js";
import rootRoute from "@/utils/pages/base-layout/index.js";

const publicRoute = [
    Login,
]

const privateRoute = [ Home]

// Create route tree
const routeTree = rootRoute.addChildren([...privateRoute, ...publicRoute])

// Create router
export const router = new Router({ routeTree })

// Required type augmentation
declare module '@tanstack/react-router' {
    interface Register {
        router: typeof router
    }
}

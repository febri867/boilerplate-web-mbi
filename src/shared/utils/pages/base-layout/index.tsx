import {RootRoute} from "@tanstack/react-router";
import { Outlet } from '@tanstack/react-router'
import PageWrapper from "../../../ui-kit/page-wrapper/index.js";
import {Wrapper} from "../../../ui-kit/page-wrapper/style.js";
import {Box, Container} from "@mui/material";

const rootRoute = new RootRoute({
    component: () => (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
            }}
        >
            <Outlet/>
        </Box>
    ),
})

export default rootRoute
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from '@tanstack/react-router'
import { router } from '@/utils/router/index.js'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import {ThemeProvider} from "./shared/ui-kit/theme/index.js";
import PageWrapper from "./shared/ui-kit/page-wrapper/index.js";

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <ThemeProvider>
          <PageWrapper>
              <RouterProvider router={router} />
          </PageWrapper>
      </ThemeProvider>
  </StrictMode>,
)

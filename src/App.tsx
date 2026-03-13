import { App as AntdApp, ConfigProvider, Flex, Spin, theme } from 'antd'
import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import NotFoundPage from './features/not-found/NotFoundPage.tsx'
import ShoppingListPage from './features/shopping-list/ShoppingListPage.tsx'
import { usePersistedTheme } from './hooks/usePersistedTheme'

const ReportsPage = lazy(() => import('./features/reports/ReportsPage.tsx'))

function App() {
  const { darkMode, setDarkMode } = usePersistedTheme()

  return (
    <ConfigProvider
      theme={{
        algorithm: darkMode ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: {
          borderRadius: 6,
          colorPrimary: '#1677ff',
        },
      }}
    >
      <AntdApp>
        <BrowserRouter>
          <Suspense
            fallback={
              <Flex vertical align="center" justify="center" gap={12} className="route-loader">
                <Spin size="large" />
                <span>Loading page...</span>
              </Flex>
            }
          >
            <Routes>
              <Route
                path="/"
                element={<ShoppingListPage darkMode={darkMode} onDarkModeChange={setDarkMode} />}
              />
              <Route
                path="/reports"
                element={<ReportsPage darkMode={darkMode} onDarkModeChange={setDarkMode} />}
              />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </AntdApp>
    </ConfigProvider>
  )
}

export default App

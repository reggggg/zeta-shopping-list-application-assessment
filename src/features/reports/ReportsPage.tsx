import { CloseOutlined } from '@ant-design/icons'
import { Button, Flex, Layout, Spin, Typography } from 'antd'
import { useNavigate } from 'react-router-dom'
import ReportSummaryCards from './components/ReportSummaryCards'
import SalesReportChart from './components/SalesReportChart'
import { useReportData } from './hooks/useReportData'
import TopBar from '../shopping-list/components/TopBar'
import { useShoppingItems } from '../shopping-list/data/useShoppingItems'
import './reports.css'

const { Content } = Layout

type ReportsPageProps = {
  darkMode: boolean
  onDarkModeChange: (checked: boolean) => void
}

function ReportsPage({ darkMode, onDarkModeChange }: ReportsPageProps) {
  const navigate = useNavigate()
  const { items, loading } = useShoppingItems()
  const { totalSpending, highestCostItem, averageCost, chartData, chartOptions } = useReportData({
    items,
    darkMode,
  })

  return (
    <Layout className={`app-shell shopping-list-page ${darkMode ? 'theme-dark' : 'theme-light'}`}>
      <TopBar darkMode={darkMode} onDarkModeChange={onDarkModeChange} />
      <Content className="shopping-list-content">
        <section className="content-width report-container">
          <Flex justify="space-between" align="center" className="report-top">
            <Typography.Title level={4}>Report</Typography.Title>
            <Button type="text" icon={<CloseOutlined />} onClick={() => navigate('/')} />
          </Flex>

          {loading ? (
            <Flex justify="center" className="report-loading">
              <Spin />
            </Flex>
          ) : (
            <>
              <ReportSummaryCards
                itemsCount={items.length}
                totalSpending={totalSpending}
                highestCostItem={highestCostItem}
                averageCost={averageCost}
              />
              <SalesReportChart data={chartData} options={chartOptions} />
            </>
          )}
        </section>
      </Content>
    </Layout>
  )
}

export default ReportsPage

import { Card, Typography } from 'antd'
import type { ShoppingItem } from '../../shopping-list/types'
import { formatCurrency } from '../../shopping-list/utils/formatters'

type ReportSummaryCardsProps = {
  itemsCount: number
  totalSpending: number
  highestCostItem: ShoppingItem | null
  averageCost: number
}

function ReportSummaryCards({
  itemsCount,
  totalSpending,
  highestCostItem,
  averageCost,
}: ReportSummaryCardsProps) {
  return (
    <div className="report-metrics-grid">
      <Card className="report-metric-card">
        <Typography.Title level={4}>Total Spending</Typography.Title>
        <Typography.Title level={2} className="metric-value">
          {formatCurrency(totalSpending)}
        </Typography.Title>
        <Typography.Text>{itemsCount} Items in total</Typography.Text>
      </Card>

      <Card className="report-metric-card">
        <Typography.Title level={4}>Highest Cost Item</Typography.Title>
        <Typography.Title level={2} className="metric-value">
          {formatCurrency(highestCostItem ? highestCostItem.quantity * highestCostItem.price : 0)}
        </Typography.Title>
        <Typography.Text>
          {highestCostItem ? `${highestCostItem.name} (${highestCostItem.quantity} Unit)` : 'N/A'}
        </Typography.Text>
      </Card>

      <Card className="report-metric-card">
        <Typography.Title level={4}>Average Cost</Typography.Title>
        <Typography.Title level={2} className="metric-value">
          {formatCurrency(averageCost)}
        </Typography.Title>
        <Typography.Text>Per Item</Typography.Text>
      </Card>
    </div>
  )
}

export default ReportSummaryCards

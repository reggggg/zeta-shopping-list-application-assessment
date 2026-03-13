import type { ChartData, ChartOptions } from 'chart.js'
import type { ShoppingItem } from '../shopping-list/types'

export type ReportMetrics = {
  totalSpending: number
  highestCostItem: ShoppingItem | null
  averageCost: number
}

export type ReportChartConfig = {
  data: ChartData<'bar'>
  options: ChartOptions<'bar'>
}

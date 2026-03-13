import { Typography } from 'antd'
import type { ChartData, ChartOptions } from 'chart.js'
import { Bar } from 'react-chartjs-2'

type SalesReportChartProps = {
  data: ChartData<'bar'>
  options: ChartOptions<'bar'>
}

function SalesReportChart({ data, options }: SalesReportChartProps) {
  return (
    <>
      <Typography.Title level={3} className="sales-report-title">
        Sales Report
      </Typography.Title>
      <div className="sales-chart-wrap">
        <Bar data={data} options={options} />
      </div>
    </>
  )
}

export default SalesReportChart

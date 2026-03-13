import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
  type ChartData,
  type ChartOptions,
} from 'chart.js'
import { useMemo } from 'react'
import type { ShoppingItem } from '../../shopping-list/types'

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend)

type UseReportDataParams = {
  items: ShoppingItem[]
  darkMode: boolean
}

export function useReportData({ items, darkMode }: UseReportDataParams) {
  const totalSpending = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity * item.price, 0),
    [items],
  )

  const highestCostItem = useMemo(() => {
    if (items.length === 0) return null
    return items.reduce((highest, current) =>
      current.quantity * current.price > highest.quantity * highest.price ? current : highest,
    )
  }, [items])

  const averageCost = useMemo(() => {
    if (items.length === 0) return 0
    const totalPrice = items.reduce((sum, item) => sum + item.price, 0)
    return totalPrice / items.length
  }, [items])

  const chartData: ChartData<'bar'> = useMemo(() => {
    const salesBySubCategory = new Map<string, number>()

    items.forEach((item) => {
      const currentSales = salesBySubCategory.get(item.subCategory) ?? 0
      salesBySubCategory.set(item.subCategory, currentSales + item.quantity * item.price)
    })

    return {
      labels: Array.from(salesBySubCategory.keys()),
      datasets: [
        {
          label: 'Sales',
          data: Array.from(salesBySubCategory.values()),
          backgroundColor: '#91CAFF',
          borderRadius: 4,
          maxBarThickness: 34,
        },
      ],
    }
  }, [items])

  const chartOptions: ChartOptions<'bar'> = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false,
        },
      },
      scales: {
        x: {
          grid: {
            display: false,
          },
          ticks: {
            color: darkMode ? 'gray' : 'black',
          },
        },
        y: {
          min: 0,
          beginAtZero: true,
          ticks: {
            stepSize: 10,
            color: darkMode ? 'gray' : 'black',
            callback: (value) => `$${value}`,
          },
          grid: {
            color: darkMode ? '#ffffff05' : '#00000005',
          },
        },
      },
    }),
    [darkMode],
  )

  return {
    totalSpending,
    highestCostItem,
    averageCost,
    chartData,
    chartOptions,
  }
}

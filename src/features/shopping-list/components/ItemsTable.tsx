import { Table, Tag } from 'antd'
import type { TableProps } from 'antd'
import { memo, useMemo } from 'react'
import type { ShoppingItem } from '../types'
import { formatCurrency, formatDate } from '../utils/formatters'

type ItemsTableProps = {
  items: ShoppingItem[]
  loading: boolean
}

function ItemsTable({ items, loading }: ItemsTableProps) {
  const columns: TableProps<ShoppingItem>['columns'] = useMemo(
    () => [
      {
        title: 'Item Name',
        dataIndex: 'name',
        key: 'name',
        sorter: (a, b) => a.name.localeCompare(b.name),
        render: (value: string, _, index) => (
          <>
            {value}
            {index < 2 && (
              <Tag color="blue" className="new-tag">
                New
              </Tag>
            )}
          </>
        ),
      },
      {
        title: 'Category',
        dataIndex: 'category',
        key: 'category',
        sorter: (a, b) => a.category.localeCompare(b.category),
      },
      {
        title: 'Sub Category',
        dataIndex: 'subCategory',
        key: 'subCategory',
        sorter: (a, b) => a.subCategory.localeCompare(b.subCategory),
      },
      {
        title: 'Quantity',
        dataIndex: 'quantity',
        key: 'quantity',
        sorter: (a, b) => a.quantity - b.quantity,
      },
      {
        title: 'Price',
        dataIndex: 'price',
        key: 'price',
        sorter: (a, b) => a.price - b.price,
        render: (value: number) => formatCurrency(value),
      },
      {
        title: 'Total',
        key: 'total',
        sorter: (a, b) => a.quantity * a.price - b.quantity * b.price,
        render: (_, record) => formatCurrency(record.quantity * record.price),
      },
      {
        title: 'Date',
        dataIndex: 'date',
        key: 'date',
        sorter: (a, b) => a.date.localeCompare(b.date),
        render: (value: string) => formatDate(value),
      },
    ],
    [],
  )

  return (
    <section className="content-width table-wrap">
      <Table<ShoppingItem>
        columns={columns}
        dataSource={items}
        loading={loading}
        pagination={{ pageSize: 8 }}
        scroll={{ x: 980 }}
      />
    </section>
  )
}

export default memo(ItemsTable)

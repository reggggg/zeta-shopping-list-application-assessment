import { DownloadOutlined } from '@ant-design/icons'
import { Button, Flex, Input, Select, Typography } from 'antd'
import { memo } from 'react'

type FilterBarProps = {
  totalItems: number
  categories: string[]
  subCategories: string[]
  selectedCategory?: string
  selectedSubCategory?: string
  searchText: string
  onCategoryChange: (value?: string) => void
  onSubCategoryChange: (value?: string) => void
  onSearchTextChange: (value: string) => void
  onExportData: () => void
}

function FilterBar({
  totalItems,
  categories,
  subCategories,
  selectedCategory,
  selectedSubCategory,
  searchText,
  onCategoryChange,
  onSubCategoryChange,
  onSearchTextChange,
  onExportData,
}: FilterBarProps) {
  return (
    <Flex justify="space-between" align="center" gap={12} wrap className="content-width filter-bar">
      <Typography.Title level={4} className="items-count">
        {totalItems} Items
      </Typography.Title>
      <Flex align="center" gap={10} wrap>
        <Typography.Text type="secondary">Filter By</Typography.Text>
        <Select
          placeholder="Select Category"
          options={categories.map((value) => ({ label: value, value }))}
          className="filter-select"
          value={selectedCategory}
          allowClear
          onChange={(value) => onCategoryChange(value)}
        />
        <Select
          placeholder="Select Sub Category"
          options={subCategories.map((value) => ({ label: value, value }))}
          className="filter-select"
          value={selectedSubCategory}
          allowClear
          disabled={!selectedCategory}
          onChange={(value) => onSubCategoryChange(value)}
        />
        <Input
          placeholder="Search"
          className="search-input"
          value={searchText}
          allowClear
          onChange={(event) => onSearchTextChange(event.target.value)}
        />
        <Button icon={<DownloadOutlined className="toolbar-button-icon" />} onClick={onExportData}>
          Export Data
        </Button>
      </Flex>
    </Flex>
  )
}

export default memo(FilterBar)

import { App as AntdApp, Divider, Layout } from 'antd'
import { useCallback, useMemo, useState } from 'react'
import AddItemForm from './components/AddItemForm'
import FilterBar from './components/FilterBar'
import ItemsTable from './components/ItemsTable'
import PageToolbar from './components/PageToolbar'
import TopBar from './components/TopBar'
import { useShoppingItems } from './data/useShoppingItems'
import { useShoppingListFilters } from './hooks/useShoppingListFilters'
import type { NewShoppingItem, ShoppingItem } from './types'
import { exportToJson } from '../../utils/export-to-json'
import './shopping-list.css'

const { Content } = Layout

type ShoppingListPageProps = {
  darkMode: boolean
  onDarkModeChange: (checked: boolean) => void
}

function ShoppingListPage({ darkMode, onDarkModeChange }: ShoppingListPageProps) {
  const { message } = AntdApp.useApp()
  const { items, loading } = useShoppingItems()
  const [addedItems, setAddedItems] = useState<ShoppingItem[]>([])

  const allItems = useMemo(() => [...addedItems, ...items], [addedItems, items])
  const {
    categories,
    subCategories,
    subCategoriesByCategory,
    filteredItems,
    selectedCategory,
    selectedSubCategory,
    searchText,
    onCategoryChange,
    onSubCategoryChange,
    onSearchTextChange,
  } = useShoppingListFilters({
    items: allItems,
    loading,
  })

  const handleAddItem = useCallback((newItem: NewShoppingItem) => {
    const item: ShoppingItem = {
      ...newItem,
      key: `added-${Date.now()}-${Math.random()}`,
    }
    setAddedItems((previousItems) => [item, ...previousItems])
    message.success('Item added successfully')
  }, [message])

  const handleExportData = useCallback(() => {
    if (filteredItems.length === 0) {
      message.warning('No items to export')
      return
    }

    const payload = filteredItems.map((item) => ({
      name: item.name,
      category: item.category,
      subCategory: item.subCategory,
      quantity: item.quantity,
      price: item.price,
      date: item.date,
    }))
    const fileName = `shopping-list-${new Date().toISOString().slice(0, 10)}.json`
    exportToJson(payload, fileName)
    message.success('Exported filtered data')
  }, [filteredItems, message])

  return (
    <Layout className={`app-shell shopping-list-page ${darkMode ? 'theme-dark' : 'theme-light'}`}>
      <TopBar darkMode={darkMode} onDarkModeChange={onDarkModeChange} />
      <Content className="shopping-list-content">
        <PageToolbar />
        <Divider className="page-divider" />
        <AddItemForm
          categories={categories}
          subCategoriesByCategory={subCategoriesByCategory}
          onAddItem={handleAddItem}
        />
        <FilterBar
          totalItems={filteredItems.length}
          categories={categories}
          subCategories={subCategories}
          selectedCategory={selectedCategory}
          selectedSubCategory={selectedSubCategory}
          searchText={searchText}
          onCategoryChange={onCategoryChange}
          onSubCategoryChange={onSubCategoryChange}
          onSearchTextChange={onSearchTextChange}
          onExportData={handleExportData}
        />
        <ItemsTable items={filteredItems} loading={loading} />
      </Content>
    </Layout>
  )
}

export default ShoppingListPage

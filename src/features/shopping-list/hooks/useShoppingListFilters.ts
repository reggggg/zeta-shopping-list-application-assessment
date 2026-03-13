import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ShoppingItem } from '../types'

type FiltersState = {
  category: string
  subCategory: string
  search: string
}

type UseShoppingListFiltersParams = {
  items: ShoppingItem[]
  loading: boolean
}

type UseShoppingListFiltersResult = {
  categories: string[]
  subCategories: string[]
  subCategoriesByCategory: Record<string, string[]>
  filteredItems: ShoppingItem[]
  selectedCategory?: string
  selectedSubCategory?: string
  searchText: string
  onCategoryChange: (value?: string) => void
  onSubCategoryChange: (value?: string) => void
  onSearchTextChange: (value: string) => void
}

const EMPTY_FILTERS: FiltersState = {
  category: '',
  subCategory: '',
  search: '',
}

function getFiltersFromSearchParams(): FiltersState {
  if (typeof window === 'undefined') {
    return EMPTY_FILTERS
  }

  const params = new URLSearchParams(window.location.search)
  return {
    category: params.get('category') ?? '',
    subCategory: params.get('subCategory') ?? '',
    search: params.get('search') ?? '',
  }
}

function setSearchParamsFromFilters(filters: FiltersState) {
  if (typeof window === 'undefined') {
    return
  }

  const params = new URLSearchParams(window.location.search)
  if (filters.category) params.set('category', filters.category)
  else params.delete('category')

  if (filters.subCategory) params.set('subCategory', filters.subCategory)
  else params.delete('subCategory')

  if (filters.search) params.set('search', filters.search)
  else params.delete('search')

  const nextSearch = params.toString()
  const nextUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${window.location.hash}`
  const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`

  if (nextUrl !== currentUrl) {
    window.history.replaceState({}, '', nextUrl)
  }
}

function areFiltersEqual(left: FiltersState, right: FiltersState) {
  return (
    left.category === right.category &&
    left.subCategory === right.subCategory &&
    left.search === right.search
  )
}

export function useShoppingListFilters({
  items,
  loading,
}: UseShoppingListFiltersParams): UseShoppingListFiltersResult {
  const [filters, setFilters] = useState<FiltersState>(getFiltersFromSearchParams)
  const [searchInput, setSearchInput] = useState(filters.search)

  const categories = useMemo(() => Array.from(new Set(items.map((item) => item.category))), [items])

  const subCategoriesByCategory = useMemo(() => {
    const map = new Map<string, Set<string>>()
    items.forEach((item) => {
      if (!map.has(item.category)) {
        map.set(item.category, new Set())
      }
      map.get(item.category)?.add(item.subCategory)
    })

    return Object.fromEntries(
      Array.from(map.entries()).map(([category, subCategorySet]) => [category, Array.from(subCategorySet)]),
    )
  }, [items])

  const effectiveFilters = useMemo(() => {
    if (loading) {
      return filters
    }

    const nextCategory = filters.category && categories.includes(filters.category) ? filters.category : ''
    const allowedSubCategories = nextCategory ? (subCategoriesByCategory[nextCategory] ?? []) : []
    const nextSubCategory =
      filters.subCategory && allowedSubCategories.includes(filters.subCategory) ? filters.subCategory : ''

    return {
      ...filters,
      category: nextCategory,
      subCategory: nextSubCategory,
    }
  }, [categories, filters, loading, subCategoriesByCategory])

  const subCategories = useMemo(() => {
    if (effectiveFilters.category) {
      return subCategoriesByCategory[effectiveFilters.category] ?? []
    }
    return Array.from(new Set(items.map((item) => item.subCategory)))
  }, [effectiveFilters.category, items, subCategoriesByCategory])

  const filteredItems = useMemo(() => {
    const searchText = effectiveFilters.search.trim().toLowerCase()
    return items.filter((item) => {
      const matchCategory = effectiveFilters.category ? item.category === effectiveFilters.category : true
      const matchSubCategory = effectiveFilters.subCategory
        ? item.subCategory === effectiveFilters.subCategory
        : true
      const matchSearch = searchText
        ? [item.name, item.category, item.subCategory].some((value) =>
            value.toLowerCase().includes(searchText),
          )
        : true

      return matchCategory && matchSubCategory && matchSearch
    })
  }, [effectiveFilters.category, effectiveFilters.search, effectiveFilters.subCategory, items])

  const updateFilters = useCallback((updater: (previous: FiltersState) => FiltersState) => {
    setFilters((previous) => {
      const next = updater(previous)
      setSearchParamsFromFilters(next)
      return next
    })
  }, [])

  const onCategoryChange = useCallback(
    (value?: string) => {
      updateFilters((previous) => ({
        ...previous,
        category: value ?? '',
        subCategory: '',
      }))
    },
    [updateFilters],
  )

  const onSubCategoryChange = useCallback(
    (value?: string) => {
      updateFilters((previous) => ({
        ...previous,
        subCategory: value ?? '',
      }))
    },
    [updateFilters],
  )

  const onSearchTextChange = useCallback((value: string) => {
    setSearchInput(value)
  }, [])

  useEffect(() => {
    const onPopState = () => {
      const nextFilters = getFiltersFromSearchParams()
      setFilters(nextFilters)
      setSearchInput(nextFilters.search)
    }

    window.addEventListener('popstate', onPopState)
    return () => {
      window.removeEventListener('popstate', onPopState)
    }
  }, [])

  useEffect(() => {
    if (!areFiltersEqual(filters, effectiveFilters)) {
      setSearchParamsFromFilters(effectiveFilters)
    }
  }, [effectiveFilters, filters])

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      if (searchInput !== filters.search) {
        updateFilters((previous) => ({
          ...previous,
          search: searchInput,
        }))
      }
    }, 250)

    return () => {
      window.clearTimeout(timeout)
    }
  }, [filters.search, searchInput, updateFilters])

  return {
    categories,
    subCategories,
    subCategoriesByCategory,
    filteredItems,
    selectedCategory: effectiveFilters.category || undefined,
    selectedSubCategory: effectiveFilters.subCategory || undefined,
    searchText: searchInput,
    onCategoryChange,
    onSubCategoryChange,
    onSearchTextChange,
  }
}

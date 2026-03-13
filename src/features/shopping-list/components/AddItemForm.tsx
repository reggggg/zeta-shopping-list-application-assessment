import { zodResolver } from '@hookform/resolvers/zod'
import { Button, DatePicker, Flex, Input, InputNumber, Select, Space, Typography } from 'antd'
import dayjs from 'dayjs'
import { memo, useEffect, useMemo } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import type { NewShoppingItem } from '../types'
import { addItemSchema, type AddItemFormInput, type AddItemFormValues } from '../schema/add-item-schema'

type AddItemFormProps = {
  categories: string[]
  subCategoriesByCategory: Record<string, string[]>
  onAddItem: (item: NewShoppingItem) => void
}

function AddItemForm({ categories, subCategoriesByCategory, onAddItem }: AddItemFormProps) {
  const {
    control,
    getValues,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<AddItemFormInput, unknown, AddItemFormValues>({
    resolver: zodResolver(addItemSchema),
    defaultValues: {
      name: '',
      category: undefined,
      subCategory: undefined,
      quantity: undefined,
      price: undefined,
      date: '',
    },
  })

  const categoryOptions = categories.map((value) => ({ label: value, value }))
  const selectedCategory = useWatch({ control, name: 'category' }) as string | undefined
  const subCategoryOptions = useMemo(
    () =>
      (selectedCategory ? (subCategoriesByCategory[selectedCategory] ?? []) : []).map((value: string) => ({
        label: value,
        value,
      })),
    [selectedCategory, subCategoriesByCategory],
  )
  const getPopupContainer = (trigger: HTMLElement) => trigger.parentElement ?? trigger

  useEffect(() => {
    const selectedSubCategory = getValues('subCategory') as string | undefined
    if (!selectedCategory) {
      if (selectedSubCategory) {
        setValue('subCategory', undefined)
      }
      return
    }

    const allowedSubCategories = subCategoriesByCategory[selectedCategory] ?? []
    if (selectedSubCategory && !allowedSubCategories.includes(selectedSubCategory)) {
      setValue('subCategory', undefined)
    }
  }, [selectedCategory, subCategoriesByCategory, getValues, setValue])

  const onSubmit = (values: AddItemFormValues) => {
    onAddItem({
      name: values.name.trim(),
      category: values.category,
      subCategory: values.subCategory,
      quantity: values.quantity,
      price: values.price,
      date: values.date,
    })
    reset()
  }

  return (
    <section className="content-width row-card">
      <form onSubmit={handleSubmit(onSubmit)}>
        <Flex gap={12} align="end" wrap className="add-item-row">
          <div className="field item-name">
            <Typography.Text className="field-label">Add New Item</Typography.Text>
            <Controller
              control={control}
              name="name"
              render={({ field }) => (
                <Input
                  placeholder="Enter Item Name"
                  status={errors.name ? 'error' : ''}
                  value={field.value ?? ''}
                  onChange={(event) => field.onChange(event.target.value)}
                  onBlur={field.onBlur}
                />
              )}
            />
            <Typography.Text className="field-error">{errors.name?.message ?? '\u00A0'}</Typography.Text>
          </div>
          <div className="field">
            <Typography.Text className="field-label">Category</Typography.Text>
            <Controller
              control={control}
              name="category"
              render={({ field }) => (
                <Select
                placeholder={<Typography.Text>Select</Typography.Text>}
                  options={categoryOptions}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  getPopupContainer={getPopupContainer}
                  status={errors.category ? 'error' : ''}
                />
              )}
            />
            <Typography.Text className="field-error">{errors.category?.message ?? '\u00A0'}</Typography.Text>
          </div>
          <div className="field">
            <Typography.Text className="field-label">Sub Category</Typography.Text>
            <Controller
              control={control}
              name="subCategory"
              render={({ field }) => (
                <Select
                  placeholder={<Typography.Text>Select</Typography.Text>}
                  options={subCategoryOptions}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  getPopupContainer={getPopupContainer}
                  classNames={{ popup: { root: 'add-item-select-dropdown' } }}
                  disabled={!selectedCategory}
                  status={errors.subCategory ? 'error' : ''}
                />
              )}
            />
            <Typography.Text className="field-error">{errors.subCategory?.message ?? '\u00A0'}</Typography.Text>
          </div>
          <div className="field number-field">
            <Typography.Text className="field-label">Quantity</Typography.Text>
            <Controller
              control={control}
              name="quantity"
              render={({ field }) => (
                <InputNumber
                  placeholder="0"
                  min={0}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  status={errors.quantity ? 'error' : ''}
                />
              )}
            />
            <Typography.Text className="field-error">{errors.quantity?.message ?? '\u00A0'}</Typography.Text>
          </div>
          <div className="field number-field">
            <Typography.Text className="field-label">Price</Typography.Text>
            <Space.Compact block>
              <Controller
                control={control}
                name="price"
                render={({ field }) => (
                  <InputNumber
                    placeholder="0"
                    min={0}
                    className="price-input"
                    value={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    status={errors.price ? 'error' : ''}
                  />
                )}
              />
              <Select
                defaultValue="$"
                className="currency-select"
                options={[{ label: '$', value: '$' }]}
                disabled
              />
            </Space.Compact>
            <Typography.Text className="field-error">{errors.price?.message ?? '\u00A0'}</Typography.Text>
          </div>
          <div className="field date-field">
            <Typography.Text className="field-label">Date</Typography.Text>
            <Controller
              control={control}
              name="date"
              render={({ field }) => (
                <DatePicker
                  placeholder="Select date"
                  className="full-width"
                  value={field.value ? dayjs(field.value) : null}
                  onChange={(_, dateString) => {
                    field.onChange(typeof dateString === 'string' ? dateString : '')
                  }}
                  status={errors.date ? 'error' : ''}
                />
              )}
            />
            <Typography.Text className="field-error">{errors.date?.message ?? '\u00A0'}</Typography.Text>
          </div>
          <Button type="primary" className="add-btn" htmlType="submit" loading={isSubmitting}>
            + Add Item
          </Button>
        </Flex>
      </form>
    </section>
  )
}

export default memo(AddItemForm)

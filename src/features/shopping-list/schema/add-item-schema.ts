import { z } from 'zod'

const requiredText = 'This field is required'

const requiredString = () =>
  z.preprocess(
    (value) => {
      if (value === null || value === undefined) {
        return ''
      }
      return value
    },
    z.string().trim().min(1, requiredText),
  )

const numberFromInput = (label: string) =>
  z.preprocess(
    (value) => {
      if (value === '' || value === null || value === undefined) {
        return undefined
      }
      return Number(value)
    },
    z.number({ error: `${label} is required` }).min(0.01, `${label} must be greater than 0`),
  )

export const addItemSchema = z.object({
  name: z.string().trim().min(1, requiredText),
  category: requiredString(),
  subCategory: requiredString(),
  quantity: numberFromInput('Quantity'),
  price: numberFromInput('Price'),
  date: z.string().trim().min(1, requiredText),
})

export type AddItemFormInput = z.input<typeof addItemSchema>
export type AddItemFormValues = z.output<typeof addItemSchema>

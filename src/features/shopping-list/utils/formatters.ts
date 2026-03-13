export const formatCurrency = (value: number) => `$${value.toFixed(2)}`

export const formatDate = (value: string) =>
  new Date(value).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })

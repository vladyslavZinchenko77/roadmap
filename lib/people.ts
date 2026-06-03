export type Person = {
  id: string
  name: string
  role: string
  color: string
}

export type Category = 'managers' | 'developers'

export const people: Record<Category, Person[]> = {
  managers: [
    { id: 'daria', name: 'Daria Kochenko', role: 'Project Manager', color: 'bg-rose-500' },
    { id: 'svitlana', name: 'Svitlana Cherepanova', role: 'Account Manager', color: 'bg-amber-500' },
  ],
  developers: [
    { id: 'vladyslav', name: 'Vladyslav Zinchenko', role: 'Shopify Developer', color: 'bg-sky-500' },
    { id: 'denis', name: 'Denis Sysoyev', role: 'Shopify Developer', color: 'bg-emerald-500' },
  ],
}

export const categoryLabels: Record<Category, string> = {
  managers: 'Менеджери',
  developers: 'Розробники',
}

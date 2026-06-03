export type Person = {
  id: string
  name: string
  role: string
  color: string
}

export type Category = 'managers' | 'developers'

export const people: Record<Category, Person[]> = {
  managers: [
    { id: 'olena', name: 'Olena Bondarenko', role: 'Project Manager', color: 'bg-rose-500' },
    { id: 'iryna', name: 'Iryna Tkachuk', role: 'Account Manager', color: 'bg-amber-500' },
    { id: 'andriy', name: 'Andriy Lysenko', role: 'Tech Lead', color: 'bg-emerald-500' },
  ],
  developers: [
    { id: 'vladyslav', name: 'Vladyslav Zinchenko', role: 'Shopify Developer', color: 'bg-sky-500' },
    { id: 'oleksandr', name: 'Oleksandr Petrov', role: 'Senior Developer', color: 'bg-violet-500' },
    { id: 'maryna', name: 'Maryna Shevchenko', role: 'Frontend Developer', color: 'bg-fuchsia-500' },
    { id: 'dmytro', name: 'Dmytro Kovalenko', role: 'Junior Developer', color: 'bg-indigo-500' },
    { id: 'yuliia', name: 'Yuliia Marchuk', role: 'QA Engineer', color: 'bg-teal-500' },
  ],
}

export const categoryLabels: Record<Category, string> = {
  managers: 'Менеджери',
  developers: 'Розробники',
}

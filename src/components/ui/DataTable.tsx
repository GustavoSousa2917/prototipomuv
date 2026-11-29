import type { ReactNode } from 'react'

export default function DataTable({ caption, columns, rows }: {
  caption: string
  columns: readonly string[]
  rows: readonly { id: string; cells: readonly ReactNode[] }[]
}) {
  return <table className="w-full table-fixed text-left text-muv-small [overflow-wrap:anywhere]">
    <caption className="pb-3 text-left font-semibold text-foreground">{caption}</caption>
    <thead className="border-b border-border bg-background">
      <tr>{columns.map((column) => <th key={column} scope="col" className="px-2 py-2">{column}</th>)}</tr>
    </thead>
    <tbody className="divide-y divide-border">
      {rows.map(({ id, cells }) => <tr key={id}>
        <th scope="row" className="px-2 py-3 align-top font-semibold">{cells[0]}</th>
        {cells.slice(1).map((cell, index) => <td key={columns[index + 1]} className="px-2 py-3 align-top">{cell}</td>)}
      </tr>)}
    </tbody>
  </table>
}

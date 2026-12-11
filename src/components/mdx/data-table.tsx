interface DataTableProps {
  /** Shown above the table and read out by screen readers. */
  caption: string;
  columns: string[];
  /** One array per row; the first cell is the row's header. */
  rows: string[][];
}

/**
 * A small table for case studies. MDX has no Markdown tables without
 * remark-gfm, so tables are written as props:
 * <DataTable caption="…" columns={["Test", "Result"]} rows={[["…", "…"]]} />
 */
export function DataTable({ caption, columns, rows }: DataTableProps) {
  return (
    <div className="my-8 overflow-x-auto rounded-xl border border-border">
      <table className="w-full border-collapse text-left text-sm">
        <caption className="border-b border-border bg-surface-2 px-4 py-3 text-left font-mono text-xs text-muted">
          {caption}
        </caption>
        <thead>
          <tr className="border-b border-border">
            {columns.map((column) => (
              <th
                key={column}
                scope="col"
                className="px-4 py-3 font-mono text-xs font-semibold text-text"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([header, ...cells]) => (
            <tr
              key={header}
              className="border-b border-border align-top last:border-0"
            >
              <th scope="row" className="px-4 py-3 font-medium text-text">
                {header}
              </th>
              {cells.map((cell) => (
                <td key={cell} className="px-4 py-3 text-muted">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

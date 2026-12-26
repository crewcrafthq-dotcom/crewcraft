/** A real <table> that restacks into cards on phones instead of scrolling sideways. */
export function CompareTable({
  caption,
  columns,
  rows,
}: {
  caption: string;
  /** The first column labels the row; the rest head the cells. */
  columns: string[];
  rows: string[][];
}) {
  return (
    <table className="block w-full border-separate border-spacing-0 text-left text-sm md:table md:overflow-hidden md:rounded-2xl md:border md:border-hairline md:bg-paper-800 md:shadow-card">
      <caption className="sr-only">{caption}</caption>
      <thead className="sr-only md:not-sr-only md:table-header-group">
        <tr>
          {columns.map((c) => (
            <th key={c} scope="col" className="bg-paper-750 px-4 py-3 font-semibold text-ink">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="block space-y-4 md:table-row-group">
        {rows.map(([head, ...cells]) => (
          <tr
            key={head}
            className="block rounded-2xl border border-hairline bg-paper-800 p-4 shadow-card md:table-row md:rounded-none md:border-0 md:shadow-none"
          >
            <th
              scope="row"
              className="block pb-1 text-base font-bold text-ink md:table-cell md:border-t md:border-hairline md:px-4 md:py-4 md:align-top md:text-sm"
            >
              {head}
            </th>
            {cells.map((cell, i) => (
              <td
                key={columns[i + 1]}
                className="block pt-2 leading-relaxed text-ink-soft md:table-cell md:border-t md:border-hairline md:px-4 md:py-4 md:align-top"
              >
                <span aria-hidden className="block text-xs font-semibold text-ink-mute md:hidden">
                  {columns[i + 1]}
                </span>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

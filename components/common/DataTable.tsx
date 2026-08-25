'use client';

import React, { useState } from 'react';
import { Search, ChevronDown, ChevronUp, FileQuestion, RotateCcw } from 'lucide-react';

interface Column<T> {
  header: string;
  accessor: keyof T | ((item: T) => React.ReactNode);
  sortable?: boolean;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  searchPlaceholder?: string;
  searchKey?: keyof T;
  title?: string;
  actionButton?: React.ReactNode;
}

export function DataTable<T extends Record<string, any>>({
  data,
  columns,
  searchPlaceholder = 'Search records...',
  searchKey,
  title,
  actionButton,
}: DataTableProps<T>) {
  const [query, setQuery] = useState('');
  const [sortCol, setSortCol] = useState<number | null>(null);
  const [sortAsc, setSortAsc] = useState(true);

  // Filter
  const filteredData = data.filter((item) => {
    if (!query) return true;
    if (searchKey) {
      const val = item[searchKey];
      return String(val).toLowerCase().includes(query.toLowerCase());
    }
    return JSON.stringify(item).toLowerCase().includes(query.toLowerCase());
  });

  // Sort
  const sortedData = [...filteredData].sort((a, b) => {
    if (sortCol === null) return 0;
    const col = columns[sortCol];
    let valA = typeof col.accessor === 'function' ? '' : a[col.accessor];
    let valB = typeof col.accessor === 'function' ? '' : b[col.accessor];

    if (valA < valB) return sortAsc ? -1 : 1;
    if (valA > valB) return sortAsc ? 1 : -1;
    return 0;
  });

  return (
    <div className="bg-white border border-slate-200 shadow-sm rounded-xl p-5 space-y-4">
      {/* Header controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {title && <h3 className="font-semibold text-base text-slate-900">{title}</h3>}

        <div className="flex items-center space-x-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-600 transition-all"
            />
          </div>
          {actionButton}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full text-left text-xs" aria-label={title || 'Data Table'}>
          <thead className="bg-slate-50 text-slate-600 font-semibold text-[11px] uppercase tracking-wider border-b border-slate-200">
            <tr>
              {columns.map((col, idx) => (
                <th
                  key={idx}
                  onClick={() => {
                    if (col.sortable) {
                      if (sortCol === idx) {
                        setSortAsc(!sortAsc);
                      } else {
                        setSortCol(idx);
                        setSortAsc(true);
                      }
                    }
                  }}
                  className={`px-4 py-3 font-semibold ${
                    col.sortable ? 'cursor-pointer select-none hover:text-purple-600' : ''
                  }`}
                  aria-sort={sortCol === idx ? (sortAsc ? 'ascending' : 'descending') : 'none'}
                >
                  <div className="flex items-center space-x-1">
                    <span>{col.header}</span>
                    {col.sortable && sortCol === idx && (
                      sortAsc ? <ChevronUp className="w-3.5 h-3.5 text-purple-600" /> : <ChevronDown className="w-3.5 h-3.5 text-purple-600" />
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {sortedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="text-center py-10 px-4 text-slate-500">
                  <div className="flex flex-col items-center justify-center space-y-2.5 max-w-sm mx-auto">
                    <div className="w-12 h-12 rounded-2xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600">
                      <FileQuestion className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-slate-900">No Matching Records Found</h4>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        {query
                          ? `No entries match your search query "${query}". Try adjusting keywords.`
                          : 'No data records are currently available in this dataset.'}
                      </p>
                    </div>
                    {query && (
                      <button
                        onClick={() => setQuery('')}
                        className="mt-1 px-3 py-1.5 rounded-lg bg-purple-50 hover:bg-purple-100 border border-purple-200 text-purple-700 font-semibold text-xs flex items-center gap-1.5 transition-all"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Clear Search Filter</span>
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ) : (
              sortedData.map((row, rowIdx) => (
                <tr key={rowIdx} className="hover:bg-slate-50 transition-all text-slate-700">
                  {columns.map((col, colIdx) => (
                    <td key={colIdx} className="px-4 py-3">
                      {typeof col.accessor === 'function' ? col.accessor(row) : String(row[col.accessor] ?? '')}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono">
        <span>Showing {sortedData.length} of {data.length} total entries</span>
        <span className="text-purple-600 font-semibold">Status: Synced</span>
      </div>
    </div>
  );
}


/**
 * ScriptTable.jsx
 * Renders a timestamp | spoken line | visual direction table.
 */
import React from 'react';

export default function ScriptTable({ rows }) {
  if (!rows || rows.length === 0) return (
    <p className="text-slate-500 text-sm italic">No script rows available.</p>
  );

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-700">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-slate-900/80 border-b border-slate-700">
            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider w-24 whitespace-nowrap">
              Timestamp
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Spoken Line
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Visual Direction
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {rows.map((row, i) => (
            <tr
              key={i}
              className={`transition-colors ${i % 2 === 0 ? 'bg-slate-800/40' : 'bg-slate-800/20'} hover:bg-slate-700/30`}
            >
              <td className="px-4 py-3 font-mono text-xs text-red-400 font-semibold whitespace-nowrap align-top">
                {row.timestamp}
              </td>
              <td className="px-4 py-3 text-slate-200 leading-relaxed align-top">
                {row.spoken}
              </td>
              <td className="px-4 py-3 text-slate-400 italic text-xs align-top leading-relaxed">
                [{row.visual}]
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

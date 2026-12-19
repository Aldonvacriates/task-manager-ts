import React, { useCallback } from "react";
import { hasActiveFilters, type Query } from "../lib/query";
import { useLanguage } from "../context/LanguageContext";

export const FiltersBar: React.FC<{
  value: Required<Query>;
  onChange: (q: Partial<Query>) => void;
  onReset: () => void;
  total: number;
  shown: number;
}> = ({ value, onChange, onReset, total, shown }) => {
  const { t } = useLanguage();
  const active = hasActiveFilters(value);

  const onInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => onChange({ q: e.target.value }),
    [onChange]
  );

  const onSelect =
    (key: keyof Query) => (e: React.ChangeEvent<HTMLSelectElement>) =>
      onChange({ [key]: e.target.value } as unknown as Partial<Query>);

  return (
    <div className="filters-wrap">
      <div className="filters-grid">
        <input
          className="input"
          aria-label={t.phSearch}
          placeholder={t.phSearch}
          value={value.q}
          onChange={onInput}
        />
        <select
          className="select"
          aria-label={t.fieldStatus}
          value={value.status}
          onChange={onSelect("status")}
        >
          <option value="all">{t.allStatus}</option>
          <option value="todo">{t.statusTodo}</option>
          <option value="in_progress">{t.statusProgress}</option>
          <option value="done">{t.statusDone}</option>
        </select>
        <select
          className="select"
          aria-label={t.fieldPriority}
          value={value.priority}
          onChange={onSelect("priority")}
        >
          <option value="all">{t.allPriority}</option>
          <option value="low">{t.prioLow}</option>
          <option value="medium">{t.prioMedium}</option>
          <option value="high">{t.prioHigh}</option>
        </select>
        <select
          className="select"
          aria-label="Sort by"
          value={value.sort}
          onChange={onSelect("sort")}
        >
          <option value="createdAt">{t.sortCreated}</option>
          <option value="dueDate">{t.sortDue}</option>
          <option value="title">{t.sortTitle}</option>
        </select>
        <select
          className="select"
          aria-label="Sort direction"
          value={value.dir}
          onChange={onSelect("dir")}
        >
          <option value="desc">{t.dirDesc}</option>
          <option value="asc">{t.dirAsc}</option>
        </select>
      </div>

      <div className="filters-foot">
        <span>{t.showingCount(shown, total)}</span>
        {active && (
          <button type="button" className="btn ghost" onClick={onReset}>
            {t.resetFilters}
          </button>
        )}
      </div>
    </div>
  );
};

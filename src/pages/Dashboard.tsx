import React, { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useTasks } from "../context/TaskContext";
import { useLanguage } from "../context/LanguageContext";
import { TaskList } from "../components/TaskList";
import { FiltersBar } from "../components/FiltersBar";
import { filterAndSortTasks, parseQuery, toQueryString } from "../lib/query";
import TaskForm from "../components/TaskForm";
import { TaskErrorBanner } from "../components/TaskErrorBanner";

const Dashboard: React.FC = () => {
  const { tasks, isLoading, storageMode, remove, error, clearError } = useTasks();
  const { t } = useLanguage();
  const [sp, setSp] = useSearchParams();
  const q = useMemo(() => parseQuery(sp), [sp]);

  const filtered = useMemo(() => filterAndSortTasks(tasks, q), [tasks, q]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const todo = tasks.filter((item) => item.status === "todo").length;
    const inProgress = tasks.filter((item) => item.status === "in_progress").length;
    const done = tasks.filter((item) => item.status === "done").length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    return { total, todo, inProgress, done, pct };
  }, [tasks]);

  const onChangeFilters = (patch: Partial<ReturnType<typeof parseQuery>>) => {
    const next = { ...q, ...patch };
    setSp(toQueryString(next));
  };

  const onResetFilters = () => {
    setSp(new URLSearchParams());
  };

  return (
    <div className="container">
      <section className="hero-section" aria-labelledby="dash-heading">
        <div>
          <span className="pill-badge">
            {storageMode === "supabase" ? t.cloudBadge : t.dashBadge}
          </span>
          <h1 id="dash-heading">
            {t.dashTitlePrefix}
            <span className="hero-accent">{t.dashTitleAccent}</span>
          </h1>
          <p className="lead">{t.dashLead}</p>
        </div>

        <aside className="kpi-panel" aria-label="Workspace summary">
          <div className="kpi-grid">
            <div className="kpi-card">
              <span className="kpi-label">{t.statTotal}</span>
              <span className="kpi-value">{stats.total}</span>
            </div>
            <div className="kpi-card">
              <span className="kpi-label">{t.statTodo}</span>
              <span className="kpi-value">{stats.todo}</span>
            </div>
            <div className="kpi-card">
              <span className="kpi-label">{t.statProgress}</span>
              <span className="kpi-value warn">{stats.inProgress}</span>
            </div>
            <div className="kpi-card">
              <span className="kpi-label">{t.statDone}</span>
              <span className="kpi-value accent">{stats.done}</span>
            </div>
          </div>
          <div className="progress-card">
            <div className="progress-meta">
              <span>{t.completionRate}</span>
              <strong>{stats.pct}%</strong>
            </div>
            <div
              className="progress-track"
              role="progressbar"
              aria-valuenow={stats.pct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className="progress-fill" style={{ width: `${stats.pct}%` }} />
            </div>
          </div>
        </aside>
      </section>

      <TaskErrorBanner message={error} onDismiss={clearError} />

      <section className="section-box" aria-labelledby="heading-quick-add">
        <div className="section-head">
          <h2 id="heading-quick-add">{t.secQuickAdd}</h2>
          <p>{storageMode === "supabase" ? t.secQuickAddCloud : t.secQuickAddSub}</p>
        </div>
        <TaskForm />
      </section>

      <section className="section-box" aria-labelledby="heading-board">
        <div className="section-head">
          <h2 id="heading-board">{t.secBoard}</h2>
          <p>{t.secBoardSub}</p>
        </div>
        <FiltersBar
          value={q}
          onChange={onChangeFilters}
          onReset={onResetFilters}
          total={tasks.length}
          shown={filtered.length}
        />
        {isLoading ? (
          <div className="empty-box">{t.loadingTasks}</div>
        ) : (
          <TaskList tasks={filtered} onDelete={remove} />
        )}
      </section>
    </div>
  );
};

export default Dashboard;

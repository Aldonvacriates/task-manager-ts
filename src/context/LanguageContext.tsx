/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type Lang = "en" | "es";

const LANG_KEY = "tm_lang";

export const COPY = {
  en: {
    brandSub: "by Aldo Website LLC",
    navDashboard: "Dashboard",
    navOverview: "Overview",
    navNewTask: "New task",
    navProfile: "Profile",
    navStudio: "Studio",
    demoBadge: "Demo workspace",
    login: "Sign in",
    logout: "Sign out",
    exitDemo: "Exit demo",
    tryDemo: "Try live demo",
    dashBadge: "Aldo Website LLC · Local Demo Mode",
    cloudBadge: "Aldo Website LLC · Synced with Supabase Postgres",
    dashTitlePrefix: "Organize tasks with ",
    dashTitleAccent: "URL-synced clarity.",
    dashLead:
      "Create, prioritize, filter, and sort tasks with strict Zod validation, shareable URL state, and real PostgreSQL persistence backed by Supabase Auth & Row Level Security.",
    statTotal: "Total tasks",
    statTodo: "To do",
    statProgress: "In progress",
    statDone: "Completed",
    completionRate: "Completion rate",
    secQuickAdd: "Create a task",
    secQuickAddSub: "Validated with the shared Zod schema before saving locally.",
    secQuickAddCloud: "Validated with Zod and saved straight to your private Postgres table.",
    secBoard: "Your task queue",
    secBoardSub: "Search, filter, and sort parameters sync directly to the page URL.",
    loadingTasks: "Loading your tasks…",
    fieldTitle: "Task title",
    phTitle: "e.g., Ship sprint release notes",
    fieldStatus: "Status",
    fieldPriority: "Priority",
    fieldDue: "Due date (optional)",
    fieldDesc: "Description (optional)",
    phDesc: "Add notes, acceptance criteria, or next steps.",
    statusTodo: "To do",
    statusProgress: "In progress",
    statusDone: "Done",
    prioLow: "Low",
    prioMedium: "Medium",
    prioHigh: "High",
    btnClear: "Clear",
    btnAddTask: "Add task",
    phSearch: "Search title or description…",
    allStatus: "All status",
    allPriority: "All priority",
    sortCreated: "Sort: Created",
    sortDue: "Sort: Due date",
    sortTitle: "Sort: Title",
    dirDesc: "Newest / Z–A",
    dirAsc: "Oldest / A–Z",
    resetFilters: "Reset filters",
    showingCount: (shown: number, total: number) => `${shown} of ${total} tasks shown`,
    emptyTasks: "No tasks yet. Create your first task above to get started.",
    btnDetails: "Details",
    btnEdit: "Edit",
    btnSave: "Save",
    btnCancel: "Cancel",
    btnDelete: "Delete",
    btnComplete: "Complete",
    btnReopen: "Reopen",
    dueLabel: "Due",
    createdLabel: "Created",
    noDue: "No due date",
    emptyDesc: "No additional notes yet.",
    updatedLabel: "Updated",
    loginBadge: "Supabase Auth + PostgreSQL RLS",
    loginTitlePrefix: "Sign in to your ",
    loginTitleAccent: "typed task workspace.",
    loginLead:
      "Create an account or sign in to sync tasks privately in PostgreSQL with Row Level Security—or launch the one-click local demo right away.",
    footerBuiltPrefix: "Engineered by",
    footerStudioTag: "Software Engineering Studio · Park City, UT",
    footerCaseStudies: "Case studies",
    footerContact: "Contact",
    footerMeta: "MIT License · React 19, TypeScript 5.9, Zod 4 & Supabase.",
  },
  es: {
    brandSub: "por Aldo Website LLC",
    navDashboard: "Panel",
    navOverview: "Resumen",
    navNewTask: "Nueva tarea",
    navProfile: "Perfil",
    navStudio: "Estudio",
    demoBadge: "Modo demo",
    login: "Iniciar sesión",
    logout: "Cerrar sesión",
    exitDemo: "Salir de demo",
    tryDemo: "Probar demo en vivo",
    dashBadge: "Aldo Website LLC · Modo Demo Local",
    cloudBadge: "Aldo Website LLC · Sincronizado con Supabase Postgres",
    dashTitlePrefix: "Organiza tareas con ",
    dashTitleAccent: "claridad en la URL.",
    dashLead:
      "Crea, prioriza, filtra y ordena tareas con validación estricta en Zod, estado compartible en la URL y persistencia real en PostgreSQL con Supabase Auth y RLS.",
    statTotal: "Total",
    statTodo: "Por hacer",
    statProgress: "En progreso",
    statDone: "Completadas",
    completionRate: "Progreso",
    secQuickAdd: "Crear tarea",
    secQuickAddSub: "Validada con el esquema compartido de Zod antes de guardarse localmente.",
    secQuickAddCloud: "Validada con Zod y guardada directamente en tu tabla privada de Postgres.",
    secBoard: "Cola de tareas",
    secBoardSub: "La búsqueda, filtros y orden se sincronizan directamente en la URL.",
    loadingTasks: "Cargando tus tareas…",
    fieldTitle: "Título de la tarea",
    phTitle: "Ej. Publicar notas de la versión",
    fieldStatus: "Estado",
    fieldPriority: "Prioridad",
    fieldDue: "Fecha límite (opcional)",
    fieldDesc: "Descripción (opcional)",
    phDesc: "Agrega notas, criterios de aceptación o siguientes pasos.",
    statusTodo: "Por hacer",
    statusProgress: "En progreso",
    statusDone: "Hecha",
    prioLow: "Baja",
    prioMedium: "Media",
    prioHigh: "Alta",
    btnClear: "Limpiar",
    btnAddTask: "Agregar tarea",
    phSearch: "Buscar por título o descripción…",
    allStatus: "Todos los estados",
    allPriority: "Todas las prioridades",
    sortCreated: "Orden: Creación",
    sortDue: "Orden: Vencimiento",
    sortTitle: "Orden: Título",
    dirDesc: "Recientes / Z–A",
    dirAsc: "Antiguas / A–Z",
    resetFilters: "Limpiar filtros",
    showingCount: (shown: number, total: number) => `Mostrando ${shown} de ${total} tareas`,
    emptyTasks: "Aún no hay tareas. Crea tu primera tarea arriba para comenzar.",
    btnDetails: "Detalles",
    btnEdit: "Editar",
    btnSave: "Guardar",
    btnCancel: "Cancelar",
    btnDelete: "Eliminar",
    btnComplete: "Completar",
    btnReopen: "Reabrir",
    dueLabel: "Vence",
    createdLabel: "Creada",
    noDue: "Sin fecha límite",
    emptyDesc: "Sin notas adicionales.",
    updatedLabel: "Actualizada",
    loginBadge: "Supabase Auth + PostgreSQL RLS",
    loginTitlePrefix: "Inicia sesión en tu ",
    loginTitleAccent: "espacio tipado.",
    loginLead:
      "Crea una cuenta o inicia sesión para guardar tus tareas de forma privada en PostgreSQL con Row Level Security—o abre la demo local en un clic.",
    footerBuiltPrefix: "Desarrollado por",
    footerStudioTag: "Estudio de Ingeniería de Software · Park City, UT",
    footerCaseStudies: "Casos de éxito",
    footerContact: "Contacto",
    footerMeta: "Licencia MIT · React 19, TypeScript 5.9, Zod 4 y Supabase.",
  },
} as const;

export type Copy = (typeof COPY)["en"] | (typeof COPY)["es"];

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Copy;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readInitialLang(): Lang {
  try {
    return localStorage.getItem(LANG_KEY) === "es" ? "es" : "en";
  } catch {
    return "en";
  }
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(readInitialLang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {
      // Ignore restricted storage
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, setLang, t: COPY[lang] }),
    [lang, setLang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}

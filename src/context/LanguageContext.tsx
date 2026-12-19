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
    dashBadge: "Aldo Website LLC · Typed React 19 + TypeScript",
    dashTitlePrefix: "Organize tasks with ",
    dashTitleAccent: "URL-synced clarity.",
    dashLead:
      "Create, prioritize, filter, and sort tasks with strict Zod validation and shareable URL state—persisted locally in your browser or paired with Auth0.",
    statTotal: "Total tasks",
    statTodo: "To do",
    statProgress: "In progress",
    statDone: "Completed",
    completionRate: "Completion rate",
    secQuickAdd: "Create a task",
    secQuickAddSub: "Validated with the shared Zod schema before saving to browser storage.",
    secBoard: "Your task queue",
    secBoardSub: "Search, filter, and sort parameters sync directly to the page URL.",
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
    emptyTasks: "No tasks match your current filters.",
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
    loginBadge: "Auth0 + Instant Demo",
    loginTitlePrefix: "Manage work in a ",
    loginTitleAccent: "typed workspace.",
    loginLead:
      "Sign in with Auth0 for authenticated sessions, or launch the interactive local demo right away with preloaded sample tasks.",
    footerBuiltPrefix: "Engineered by",
    footerStudioTag: "Software Engineering Studio · Park City, UT",
    footerCaseStudies: "Case studies",
    footerContact: "Contact",
    footerMeta: "MIT License · React 19, TypeScript 5.9, Zod 4 & Auth0.",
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
    dashBadge: "Aldo Website LLC · React 19 + TypeScript",
    dashTitlePrefix: "Organiza tareas con ",
    dashTitleAccent: "claridad en la URL.",
    dashLead:
      "Crea, prioriza, filtra y ordena tareas con validación estricta en Zod y filtros sincronizados en la URL—con persistencia local o autenticación Auth0.",
    statTotal: "Total",
    statTodo: "Por hacer",
    statProgress: "En progreso",
    statDone: "Completadas",
    completionRate: "Progreso",
    secQuickAdd: "Crear tarea",
    secQuickAddSub: "Validada con el esquema compartido de Zod antes de guardarse.",
    secBoard: "Cola de tareas",
    secBoardSub: "La búsqueda, filtros y orden se sincronizan directamente en la URL.",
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
    emptyTasks: "No hay tareas que coincidan con los filtros actuales.",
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
    loginBadge: "Auth0 + Demo Instantánea",
    loginTitlePrefix: "Gestiona trabajo en un ",
    loginTitleAccent: "espacio tipado.",
    loginLead:
      "Inicia sesión con Auth0 para sesiones autenticadas o abre la demo local interactiva de inmediato con tareas de ejemplo.",
    footerBuiltPrefix: "Desarrollado por",
    footerStudioTag: "Estudio de Ingeniería de Software · Park City, UT",
    footerCaseStudies: "Casos de éxito",
    footerContact: "Contacto",
    footerMeta: "Licencia MIT · React 19, TypeScript 5.9, Zod 4 y Auth0.",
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

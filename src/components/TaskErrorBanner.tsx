import React from "react";

type Props = {
  message: string | null;
  onDismiss: () => void;
};

export const TaskErrorBanner: React.FC<Props> = ({ message, onDismiss }) => {
  if (!message) return null;

  return (
    <div className="error-banner" role="alert">
      <span>{message}</span>
      <button className="btn ghost" type="button" onClick={onDismiss}>
        Dismiss
      </button>
    </div>
  );
};

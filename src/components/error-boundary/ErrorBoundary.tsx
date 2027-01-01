import React from "react";
import { useTranslation } from "react-i18next";

function DefaultFallback() {
  const { t } = useTranslation("common");
  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h2>{t("error.title")}</h2>
      <p>{t("error.recovery")}</p>
    </div>
  );
}

interface Props {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? <DefaultFallback />;
    }
    return this.props.children;
  }
}

export default ErrorBoundary;

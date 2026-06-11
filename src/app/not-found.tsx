"use client";

import Button from "@/components/Button";

import { useConfig } from "@/hooks/useConfig";
import "@/styles/others/notfound.scss";

export default function NotFound() {
  useConfig({ showBackground: false });
  return (
    <div className="error-page">
      <div className="broken-light" />
      <span className="error-text error-title">Oops!</span>
      <span className="error-text error-subtitle">Pagina niet gevonden</span>
      <div className="error-button">
        <Button href="/" variant="tertiary">
          Terug naar beginscherm
        </Button>
      </div>
    </div>
  );
}

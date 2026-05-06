import * as React from "react";

type Props = {
  filename?: React.ReactNode;
  meta?: React.ReactNode;
  children: React.ReactNode;
  flush?: boolean;
  className?: string;
};

export function Window({ filename, meta, children, flush, className }: Props) {
  return (
    <div className={`window ${className ?? ""}`}>
      {(filename || meta) && (
        <div className="window-bar">
          <div className="dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          {filename && <div className="filename">{filename}</div>}
          {meta && <div className="meta">{meta}</div>}
        </div>
      )}
      <div className={`window-body ${flush ? "flush" : ""}`}>{children}</div>
    </div>
  );
}

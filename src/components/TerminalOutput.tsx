import React from "react";

interface Props {
  content: string;
}

export const TerminalOutput: React.FC<Props> = ({ content }) => {
  // Simple inline color markup: {cyan:text} {yellow:text} etc
  const parsed = content.replace(
    /\{(cyan|yellow|magenta|red|blue|dim|white):([^}]*)\}/g,
    (_, color, text) => `<span class="terminal-${color}">${text}</span>`
  );

  return (
    <pre
      className="whitespace-pre-wrap text-foreground leading-relaxed font-mono text-sm md:text-base"
      dangerouslySetInnerHTML={{ __html: parsed || "&nbsp;" }}
    />
  );
};

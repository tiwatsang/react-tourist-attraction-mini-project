import React from "react";

function ExternalLink({ href, text, className }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={className}
    >
      {text}
    </a>
  );
}

export default ExternalLink;

import { createStepfieldIcon } from "./create-icon";

/**
 * Rounded MCP / AI agent head icon designed on Reicon's 24x24 squircle grid
 * (soft 5.5px corner radius, capsule ears, dual friendly eyes) for Remote MCP views.
 */
export const McpAgent = createStepfieldIcon("McpAgent", {
  Outline: (sw) => (
    <g
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <path d="M12 3.25V6.25" />
      <circle cx="12" cy="2.75" r="1.2" fill="currentColor" stroke="none" />
      <rect x="4.25" y="6.75" width="15.5" height="13" rx="5.25" />
      <path d="M2.25 11.75V14.75" />
      <path d="M21.75 11.75V14.75" />
      <rect x="8.35" y="11.6" width="1.9" height="3.1" rx="0.95" fill="currentColor" stroke="none" />
      <rect x="13.75" y="11.6" width="1.9" height="3.1" rx="0.95" fill="currentColor" stroke="none" />
    </g>
  ),
  Filled: () => (
    <g fill="currentColor">
      <circle cx="12" cy="2.75" r="1.45" />
      <rect x="11.25" y="3.5" width="1.5" height="3.5" rx="0.75" />
      <rect x="1.5" y="10.75" width="2" height="5" rx="1" />
      <rect x="20.5" y="10.75" width="2" height="5" rx="1" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M9.5 6.25H14.5C17.8137 6.25 20.5 8.93629 20.5 12.25V14.25C20.5 17.5637 17.8137 20.25 14.5 20.25H9.5C6.18629 20.25 3.5 17.5637 3.5 14.25V12.25C3.5 8.93629 6.18629 6.25 9.5 6.25ZM9.3 11.4C8.74772 11.4 8.3 11.8477 8.3 12.4V13.85C8.3 14.4023 8.74772 14.85 9.3 14.85C9.85228 14.85 10.3 14.4023 10.3 13.85V12.4C10.3 11.8477 9.85228 11.4 9.3 11.4ZM14.7 11.4C14.1477 11.4 13.7 11.8477 13.7 12.4V13.85C13.7 14.4023 14.1477 14.85 14.7 14.85C15.2523 14.85 15.7 14.4023 15.7 13.85V12.4C15.7 11.8477 15.2523 11.4 14.7 11.4Z"
      />
    </g>
  ),
});

export default McpAgent;

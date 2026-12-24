import { createStepfieldIcon } from "./create-icon";

/**
 * Rounded workflow pipeline icon matching Reicon's 24x24 optical grid.
 */
export const Workflow = createStepfieldIcon("Workflow", {
  Outline: (sw) => (
    <g
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <rect x="3.25" y="3.5" width="7.25" height="7.25" rx="2.2" />
      <rect x="13.5" y="13.25" width="7.25" height="7.25" rx="2.2" />
      <path d="M6.88 10.75V14.1C6.88 15.65 8.13 16.9 9.68 16.9H13.5" />
    </g>
  ),
  Filled: () => (
    <g fill="currentColor">
      <rect x="3" y="3.25" width="7.75" height="7.75" rx="2.4" />
      <rect x="13.25" y="13" width="7.75" height="7.75" rx="2.4" />
      <path d="M6.13 10.25h1.5v3.85c0 1.13.92 2.05 2.05 2.05h4.32v1.5H9.68a3.55 3.55 0 0 1-3.55-3.55v-3.85Z" />
    </g>
  ),
});

export default Workflow;

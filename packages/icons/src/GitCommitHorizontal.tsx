import { createStepfieldIcon } from "./create-icon";

/**
 * Rounded git-commit-horizontal icon matching Reicon's 24x24 optical grid.
 */
export const GitCommitHorizontal = createStepfieldIcon("GitCommitHorizontal", {
  Outline: (sw) => (
    <g
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <circle cx="12" cy="12" r="3.5" />
      <path d="M3 12H8.5" />
      <path d="M15.5 12H21" />
    </g>
  ),
  Filled: () => (
    <g fill="currentColor">
      <path d="M3 11.25H8.56A4.25 4.25 0 0 1 15.44 11.25H21a.75.75 0 0 1 0 1.5h-5.56A4.25 4.25 0 0 1 8.56 12.75H3a.75.75 0 0 1 0-1.5Z" />
    </g>
  ),
});

export default GitCommitHorizontal;

import { createStepfieldIcon } from "./create-icon";

/**
 * Rounded git-pull-request icon matching Reicon's 24x24 optical grid.
 */
export const GitPullRequest = createStepfieldIcon("GitPullRequest", {
  Outline: (sw) => (
    <g
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <circle cx="6.5" cy="6.25" r="2.75" />
      <circle cx="6.5" cy="17.75" r="2.75" />
      <circle cx="17.5" cy="17.75" r="2.75" />
      <path d="M6.5 9V15" />
      <path d="M17.5 15V9.5C17.5 7.7 16.05 6.25 14.25 6.25H12.25" />
      <path d="M14.25 4L11.75 6.25L14.25 8.5" />
    </g>
  ),
  Filled: () => (
    <g fill="currentColor">
      <circle cx="6.5" cy="6.25" r="3.25" />
      <circle cx="6.5" cy="17.75" r="3.25" />
      <circle cx="17.5" cy="17.75" r="3.25" />
      <rect x="5.75" y="8.5" width="1.5" height="7" rx="0.75" />
      <path d="M14.77 3.44a.75.75 0 0 1-.03 1.06l-1.15 1.05h.66c2.21 0 4 1.79 4 4v5.95a.75.75 0 0 1-1.5 0V9.55a2.5 2.5 0 0 0-2.5-2.5h-.66l1.15 1.05a.75.75 0 1 1-1.02 1.1l-2.5-2.25a.75.75 0 0 1 0-1.11l2.5-2.25a.75.75 0 0 1 1.05-.15Z" />
    </g>
  ),
});

export default GitPullRequest;

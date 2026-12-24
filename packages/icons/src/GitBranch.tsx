import { createStepfieldIcon } from "./create-icon";

/**
 * Rounded git-branch icon designed on Reicon's 24x24 optical grid (1.5px stroke,
 * circular nodes, smooth cubic fork) to complement `reicon-react`.
 */
export const GitBranch = createStepfieldIcon("GitBranch", {
  Outline: (sw) => (
    <g
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <circle cx="7" cy="6" r="2.75" />
      <circle cx="7" cy="18" r="2.75" />
      <circle cx="17" cy="7.5" r="2.75" />
      <path d="M7 8.75V15.25" />
      <path d="M17 10.25C17 14.3 11.4 13.75 7.45 16.05" />
    </g>
  ),
  Filled: () => (
    <g fill="currentColor">
      <path d="M7.75 8.55V15.45C9.98 13.98 13.15 13.45 14.95 12.66C15.96 12.22 16.25 11.49 16.25 10.12C16.25 9.71 16.59 9.37 17 9.37C17.41 9.37 17.75 9.71 17.75 10.12C17.75 12.26 16.92 13.45 15.54 14.05C13.75 14.84 10.48 15.26 8.32 16.93C8.08 17.12 7.75 17.14 7.48 17C7.22 16.86 7.05 16.6 7.05 16.3H6.25V8.55H7.75Z" />
      <circle cx="7" cy="6" r="3.25" />
      <circle cx="7" cy="18" r="3.25" />
      <circle cx="17" cy="7.5" r="3.25" />
    </g>
  ),
});

export default GitBranch;

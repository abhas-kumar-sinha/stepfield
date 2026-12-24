import { createStepfieldIcon } from "./create-icon";

/**
 * Rounded newspaper icon matching Reicon's 24x24 optical grid.
 */
export const Newspaper = createStepfieldIcon("Newspaper", {
  Outline: (sw) => (
    <g
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <path d="M18 19.75H6.5C4.57 19.75 3 18.18 3 16.25V6.75C3 5.23 4.23 4 5.75 4H15.25C16.77 4 18 5.23 18 6.75V19.75Z" />
      <path d="M18 9H19.25C20.22 9 21 9.78 21 10.75V16.75C21 18.41 19.66 19.75 18 19.75" />
      <rect x="6.75" y="7.75" width="7.5" height="3.25" rx="1" />
      <path d="M6.75 14H14.25" />
      <path d="M6.75 16.75H11.5" />
    </g>
  ),
  Filled: () => (
    <g fill="currentColor">
      <path d="M18.75 8.5H19.25C20.49 8.5 21.5 9.51 21.5 10.75V16.75C21.5 18.68 19.93 20.25 18 20.25H6.5C4.29 20.25 2.5 18.46 2.5 16.25V6.75C2.5 4.96 3.96 3.5 5.75 3.5H15.25C17.04 3.5 18.5 4.96 18.5 6.75V18.75A1.25 1.25 0 0 0 20 17.5V10.75A.75.75 0 0 0 19.25 10H18.75V8.5Z" />
    </g>
  ),
});

export default Newspaper;

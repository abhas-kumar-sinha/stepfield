import { createStepfieldIcon } from "./create-icon";

/**
 * Rounded file-diff icon matching Reicon's 24x24 optical grid.
 */
export const FileDiff = createStepfieldIcon("FileDiff", {
  Outline: (sw) => (
    <g
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <path d="M14.5 2.75H8.5C6.01 2.75 4 4.76 4 7.25V16.75C4 19.24 6.01 21.25 8.5 21.25H15.5C17.99 21.25 20 19.24 20 16.75V8.25L14.5 2.75Z" />
      <path d="M14 2.75V6.75C14 7.85 14.9 8.75 16 8.75H20" />
      <path d="M12 9.75V14.25" />
      <path d="M9.75 12H14.25" />
      <path d="M9.75 16.75H14.25" />
    </g>
  ),
  Filled: () => (
    <g fill="currentColor">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M8.5 2.25H13.75V6.75C13.75 8.13 14.87 9.25 16.25 9.25H20.5V16.75C20.5 19.51 18.26 21.75 15.5 21.75H8.5C5.74 21.75 3.5 19.51 3.5 16.75V7.25C3.5 4.49 5.74 2.25 8.5 2.25ZM12 9.5a.75.75 0 0 1 .75.75v1.5h1.5a.75.75 0 0 1 0 1.5h-1.5v1.5a.75.75 0 0 1-1.5 0v-1.5h-1.5a.75.75 0 0 1 0-1.5h1.5v-1.5A.75.75 0 0 1 12 9.5ZM9.75 16.25a.75.75 0 0 0 0 1.5h4.5a.75.75 0 0 0 0-1.5h-4.5Z"
      />
      <path d="M15.25 2.56L20.19 7.5H16.25A1 1 0 0 1 15.25 6.5V2.56Z" />
    </g>
  ),
});

export default FileDiff;

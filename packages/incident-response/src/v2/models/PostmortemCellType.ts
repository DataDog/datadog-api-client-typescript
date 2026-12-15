import { UnparsedObject } from "@datadog/datadog-api-client-core";

/**
 * The postmortem cell resource type.
 */
export type PostmortemCellType = typeof NOTEBOOK_CELLS | UnparsedObject;
export const NOTEBOOK_CELLS = "notebook_cells";

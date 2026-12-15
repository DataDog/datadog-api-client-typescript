import { UnparsedObject } from "@datadog/datadog-api-client-core";

import { TimelineCellContentAttributeUpdate } from "./TimelineCellContentAttributeUpdate";
import { TimelineCellContentCaseCreated } from "./TimelineCellContentCaseCreated";
import { TimelineCellContentComment } from "./TimelineCellContentComment";
import { TimelineCellContentCustomAttributeUpdate } from "./TimelineCellContentCustomAttributeUpdate";
import { TimelineCellContentLifecycle } from "./TimelineCellContentLifecycle";

/**
 * The content payload of a timeline cell, varying by cell type. Cell types without a typed payload do not match any of these schemas, so strictly typed clients receive their `cell_content` unparsed.
 */
export type TimelineCellContent =
  | TimelineCellContentComment
  | TimelineCellContentCaseCreated
  | TimelineCellContentLifecycle
  | TimelineCellContentAttributeUpdate
  | TimelineCellContentCustomAttributeUpdate
  | UnparsedObject;

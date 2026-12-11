/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TimelineCellContentAttributeUpdate } from "./TimelineCellContentAttributeUpdate";
import { TimelineCellContentCaseCreated } from "./TimelineCellContentCaseCreated";
import { TimelineCellContentComment } from "./TimelineCellContentComment";
import { TimelineCellContentCustomAttributeUpdate } from "./TimelineCellContentCustomAttributeUpdate";
import { TimelineCellContentLifecycle } from "./TimelineCellContentLifecycle";

import { UnparsedObject } from "../../datadog-api-client-common/util";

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

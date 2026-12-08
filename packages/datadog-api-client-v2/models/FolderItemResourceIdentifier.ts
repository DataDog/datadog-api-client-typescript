/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { FolderNotebookResourceIdentifier } from "./FolderNotebookResourceIdentifier";
import { FolderResourceIdentifier } from "./FolderResourceIdentifier";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * A notebook or nested folder resource identifier.
 */

export type FolderItemResourceIdentifier =
  | FolderNotebookResourceIdentifier
  | FolderResourceIdentifier
  | UnparsedObject;

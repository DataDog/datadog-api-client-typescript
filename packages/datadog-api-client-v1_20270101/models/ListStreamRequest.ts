/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IssueStreamRequest } from "./IssueStreamRequest";
import { ListStreamWidgetRequest } from "./ListStreamWidgetRequest";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * List Stream Request.
 */

export type ListStreamRequest =
  | ListStreamWidgetRequest
  | IssueStreamRequest
  | UnparsedObject;

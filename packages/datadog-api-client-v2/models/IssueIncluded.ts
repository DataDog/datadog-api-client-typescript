/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IssueCase } from "./IssueCase";
import { IssuePullRequest } from "./IssuePullRequest";
import { IssueSample } from "./IssueSample";
import { IssueStateChange } from "./IssueStateChange";
import { IssueTeam } from "./IssueTeam";
import { IssueUser } from "./IssueUser";
import { IssueWatch } from "./IssueWatch";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * An array of related resources, returned when the `include` query parameter is used.
 */

export type IssueIncluded =
  | IssueCase
  | IssueUser
  | IssueTeam
  | IssuePullRequest
  | IssueWatch
  | IssueSample
  | IssueStateChange
  | UnparsedObject;

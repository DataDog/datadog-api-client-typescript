import { UnparsedObject } from "@datadog/datadog-api-client-core";

import { IssueCase } from "./IssueCase";
import { IssuePullRequest } from "./IssuePullRequest";
import { IssueSample } from "./IssueSample";
import { IssueStateChange } from "./IssueStateChange";
import { IssueTeam } from "./IssueTeam";
import { IssueUser } from "./IssueUser";
import { IssueWatch } from "./IssueWatch";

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

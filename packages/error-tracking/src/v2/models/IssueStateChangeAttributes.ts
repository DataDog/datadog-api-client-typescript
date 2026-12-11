import { UnparsedObject } from "@datadog/datadog-api-client-core";

import { IssueStateChangeByAssignmentAttributes } from "./IssueStateChangeByAssignmentAttributes";
import { IssueStateChangeByAutoResolveNaiveAttributes } from "./IssueStateChangeByAutoResolveNaiveAttributes";
import { IssueStateChangeByAutoResolveUndetectedRecommendationsAttributes } from "./IssueStateChangeByAutoResolveUndetectedRecommendationsAttributes";
import { IssueStateChangeByAutoResolveVersionAwareAttributes } from "./IssueStateChangeByAutoResolveVersionAwareAttributes";
import { IssueStateChangeByBitsErrorTrackingAttributes } from "./IssueStateChangeByBitsErrorTrackingAttributes";
import { IssueStateChangeByCaseCreationAttributes } from "./IssueStateChangeByCaseCreationAttributes";
import { IssueStateChangeByCaseSyncAttributes } from "./IssueStateChangeByCaseSyncAttributes";
import { IssueStateChangeByIssueWatchAttributes } from "./IssueStateChangeByIssueWatchAttributes";
import { IssueStateChangeByPublicApiAttributes } from "./IssueStateChangeByPublicApiAttributes";
import { IssueStateChangeByPullRequestLinkAttributes } from "./IssueStateChangeByPullRequestLinkAttributes";
import { IssueStateChangeByRegressionNaiveAttributes } from "./IssueStateChangeByRegressionNaiveAttributes";
import { IssueStateChangeByRegressionVersionAwareAttributes } from "./IssueStateChangeByRegressionVersionAwareAttributes";
import { IssueStateChangeByUnknownAttributes } from "./IssueStateChangeByUnknownAttributes";
import { IssueStateChangeByUserAttributes } from "./IssueStateChangeByUserAttributes";

/**
 * Object containing the information of a state change. Its `reason` explains why the state changed and
 * determines which other attributes are present.
 */
export type IssueStateChangeAttributes =
  | IssueStateChangeByUnknownAttributes
  | IssueStateChangeByUserAttributes
  | IssueStateChangeByPublicApiAttributes
  | IssueStateChangeByBitsErrorTrackingAttributes
  | IssueStateChangeByAssignmentAttributes
  | IssueStateChangeByCaseCreationAttributes
  | IssueStateChangeByCaseSyncAttributes
  | IssueStateChangeByAutoResolveUndetectedRecommendationsAttributes
  | IssueStateChangeByAutoResolveNaiveAttributes
  | IssueStateChangeByAutoResolveVersionAwareAttributes
  | IssueStateChangeByRegressionNaiveAttributes
  | IssueStateChangeByRegressionVersionAwareAttributes
  | IssueStateChangeByIssueWatchAttributes
  | IssueStateChangeByPullRequestLinkAttributes
  | UnparsedObject;

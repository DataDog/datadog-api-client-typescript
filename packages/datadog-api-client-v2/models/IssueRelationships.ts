/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IssueAssigneeRelationship } from "./IssueAssigneeRelationship";
import { IssueBitsInvestigationRelationship } from "./IssueBitsInvestigationRelationship";
import { IssueCaseRelationship } from "./IssueCaseRelationship";
import { IssueLifecycleRelationship } from "./IssueLifecycleRelationship";
import { IssuePullRequestsRelationship } from "./IssuePullRequestsRelationship";
import { IssueSamplesRelationship } from "./IssueSamplesRelationship";
import { IssueTeamOwnersRelationship } from "./IssueTeamOwnersRelationship";
import { IssueWatchesRelationship } from "./IssueWatchesRelationship";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Relationship between the issue and other resources, such as an assignee, case, teams, pull requests, watches, samples, or a Bits AI investigation.
 */
export class IssueRelationships {
  /**
   * Relationship between the issue and assignee.
   */
  "assignee"?: IssueAssigneeRelationship;
  /**
   * Bits AI investigation linked to the issue, returned when `bits_investigation` is requested
   * in the `include` query parameter.
   */
  "bitsInvestigation"?: IssueBitsInvestigationRelationship;
  /**
   * Relationship between the issue and case.
   */
  "_case"?: IssueCaseRelationship;
  /**
   * Relationship between the issue and the events Error Tracking recorded on it.
   * Returned when `lifecycle` is included.
   * Comments and other activity on the issue's case are in the case timeline,
   * `GET /api/v2/cases/{case_id}/timelines`, where `case_id` is the ID in the `case` relationship.
   */
  "lifecycle"?: IssueLifecycleRelationship;
  /**
   * Relationship between the issue and its linked pull requests. Returned when `pull_requests` is included and the issue has linked pull requests.
   */
  "pullRequests"?: IssuePullRequestsRelationship;
  /**
   * Relationship between the issue and its curated error samples.
   */
  "samples"?: IssueSamplesRelationship;
  /**
   * Relationship between the issue and teams.
   */
  "teamOwners"?: IssueTeamOwnersRelationship;
  /**
   * Relationship between the issue and its active watches. Returned when `watches` is included and the issue has an active watch.
   */
  "watches"?: IssueWatchesRelationship;

  /**
   * A container for additional, undeclared properties.
   * This is a holder for any undeclared properties as specified with
   * the 'additionalProperties' keyword in the OAS document.
   */
  "additionalProperties"?: { [key: string]: any };

  /**
   * @ignore
   */
  "_unparsed"?: boolean;

  /**
   * @ignore
   */
  static readonly attributeTypeMap: AttributeTypeMap = {
    assignee: {
      baseName: "assignee",
      type: "IssueAssigneeRelationship",
    },
    bitsInvestigation: {
      baseName: "bits_investigation",
      type: "IssueBitsInvestigationRelationship",
    },
    _case: {
      baseName: "case",
      type: "IssueCaseRelationship",
    },
    lifecycle: {
      baseName: "lifecycle",
      type: "IssueLifecycleRelationship",
    },
    pullRequests: {
      baseName: "pull_requests",
      type: "IssuePullRequestsRelationship",
    },
    samples: {
      baseName: "samples",
      type: "IssueSamplesRelationship",
    },
    teamOwners: {
      baseName: "team_owners",
      type: "IssueTeamOwnersRelationship",
    },
    watches: {
      baseName: "watches",
      type: "IssueWatchesRelationship",
    },
    additionalProperties: {
      baseName: "additionalProperties",
      type: "{ [key: string]: any; }",
    },
  };

  /**
   * @ignore
   */
  static getAttributeTypeMap(): AttributeTypeMap {
    return IssueRelationships.attributeTypeMap;
  }

  public constructor() {}
}

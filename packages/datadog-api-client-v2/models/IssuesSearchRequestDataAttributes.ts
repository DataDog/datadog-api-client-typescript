/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { IssuesSearchRequestDataAttributesOrderBy } from "./IssuesSearchRequestDataAttributesOrderBy";
import { IssuesSearchRequestDataAttributesPersona } from "./IssuesSearchRequestDataAttributesPersona";
import { IssuesSearchRequestDataAttributesTrack } from "./IssuesSearchRequestDataAttributesTrack";
import { IssueState } from "./IssueState";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * Object describing a search issue request.
 */
export class IssuesSearchRequestDataAttributes {
  /**
   * Filter issues by assignee IDs. Multiple values are combined with OR logic.
   */
  "assigneeIds"?: Array<string>;
  /**
   * Start date (inclusive) of the query in milliseconds since the Unix epoch.
   */
  "from": Int64;
  /**
   * The attribute to sort the search results by, in descending order. Defaults to `TOTAL_COUNT`.
   * `IMPACTED_ACCOUNTS` and `IMPACTED_USERS` sort by the number of distinct `account.id` or `usr.id` values in the
   * issue's errors over the time range.
   */
  "orderBy"?: IssuesSearchRequestDataAttributesOrderBy;
  /**
   * Type of application to search errors from: `BROWSER`, `MOBILE`, `BACKEND`, `AGENT` for Agent Observability,
   * or `ALL`. Unlike `track`, `persona` also matches errors sent directly to Error Tracking.
   * Specify `track` or `persona`. If you specify both, the search uses `track`.
   */
  "persona"?: IssuesSearchRequestDataAttributesPersona;
  /**
   * Search query following the event search syntax.
   */
  "query": string;
  /**
   * States to filter issues by. The search returns issues in any of the listed states, and in all states
   * if you omit this field.
   */
  "states"?: Array<IssueState>;
  /**
   * Filter issues by team IDs. Multiple values are combined with OR logic.
   */
  "teamIds"?: Array<string>;
  /**
   * End date (exclusive) of the query in milliseconds since the Unix epoch.
   */
  "to": Int64;
  /**
   * Track of the events to query. Either `track` or `persona` must be specified.
   * If both are specified, `persona` is ignored.
   */
  "track"?: IssuesSearchRequestDataAttributesTrack;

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
    assigneeIds: {
      baseName: "assignee_ids",
      type: "Array<string>",
    },
    from: {
      baseName: "from",
      type: "number",
      required: true,
      format: "int64",
    },
    orderBy: {
      baseName: "order_by",
      type: "IssuesSearchRequestDataAttributesOrderBy",
    },
    persona: {
      baseName: "persona",
      type: "IssuesSearchRequestDataAttributesPersona",
    },
    query: {
      baseName: "query",
      type: "string",
      required: true,
    },
    states: {
      baseName: "states",
      type: "Array<IssueState>",
    },
    teamIds: {
      baseName: "team_ids",
      type: "Array<string>",
    },
    to: {
      baseName: "to",
      type: "number",
      required: true,
      format: "int64",
    },
    track: {
      baseName: "track",
      type: "IssuesSearchRequestDataAttributesTrack",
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
    return IssuesSearchRequestDataAttributes.attributeTypeMap;
  }

  public constructor() {}
}

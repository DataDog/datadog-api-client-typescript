/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { OnCallPageLiveCall } from "./OnCallPageLiveCall";
import { OnCallPageReleaseOrigin } from "./OnCallPageReleaseOrigin";
import { OnCallPageStatus } from "./OnCallPageStatus";
import { PageUrgency } from "./PageUrgency";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * The attributes of an On-Call Page.
 */
export class OnCallPageDataAttributes {
  /**
   * The time when the Page was first acknowledged.
   */
  "acknowledgedAt"?: Date;
  /**
   * The time when the Page was resolved.
   */
  "closedAt"?: Date;
  /**
   * The number of comments on the Page.
   */
  "commentCount"?: Int64;
  /**
   * The time when the Page was created.
   */
  "createdAt": Date;
  /**
   * A short summary of the issue or context.
   */
  "description": string;
  /**
   * The ID of the escalation policy used to route the Page.
   */
  "escalationPolicyUuid"?: string;
  /**
   * An alternative numeric identifier of the Page, as displayed in the Datadog UI.
   */
  "key": string;
  /**
   * Live call information for a Page triggered by a live call route.
   */
  "liveCall"?: OnCallPageLiveCall;
  /**
   * The time when the Page was last modified.
   */
  "modifiedAt"?: Date;
  /**
   * The scheduled release or re-trigger time. Present while the Page has an active support-hours hold, manual snooze, or acknowledgment re-trigger timer; omitted otherwise. Read with `release_origin` to distinguish these cases. This timestamp does not establish notification delivery. A user can release a pending policy before this time.
   */
  "releaseAt"?: Date;
  /**
   * Why the Page has a scheduled release or re-trigger. Read together with `release_at`.
   * Set with `release_at` while a support-hours hold, manual snooze, or acknowledgment re-trigger timer
   * is active in the Page state. Both fields are omitted when none of these states is active.
   *
   * - `team_rules_active_hours`: Execution of the routing rule's policy is held until the next
   *   support-hours window unless a user releases it earlier. Other routing actions can run immediately.
   * - `manual_snooze`: A user snoozed the Page.
   * - `ack_timeout`: An acknowledgment timeout re-triggers the Page. This value does not indicate an
   *   initial support-hours hold or confirm notification delivery.
   */
  "releaseOrigin"?: OnCallPageReleaseOrigin;
  /**
   * The time when responders were first added to the Page.
   */
  "respondersAddedAt"?: Date;
  /**
   * The services associated with the Page.
   */
  "services"?: Array<string>;
  /**
   * The current status of the On-Call Page.
   */
  "status": OnCallPageStatus;
  /**
   * Tags associated with the Page.
   */
  "tags": Array<string>;
  /**
   * The title of the Page.
   */
  "title": string;
  /**
   * On-Call Page urgency level.
   */
  "urgency": PageUrgency;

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
    acknowledgedAt: {
      baseName: "acknowledged_at",
      type: "Date",
      format: "date-time",
    },
    closedAt: {
      baseName: "closed_at",
      type: "Date",
      format: "date-time",
    },
    commentCount: {
      baseName: "comment_count",
      type: "number",
      format: "int64",
    },
    createdAt: {
      baseName: "created_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    description: {
      baseName: "description",
      type: "string",
      required: true,
    },
    escalationPolicyUuid: {
      baseName: "escalation_policy_uuid",
      type: "string",
      format: "uuid",
    },
    key: {
      baseName: "key",
      type: "string",
      required: true,
    },
    liveCall: {
      baseName: "live_call",
      type: "OnCallPageLiveCall",
    },
    modifiedAt: {
      baseName: "modified_at",
      type: "Date",
      format: "date-time",
    },
    releaseAt: {
      baseName: "release_at",
      type: "Date",
      format: "date-time",
    },
    releaseOrigin: {
      baseName: "release_origin",
      type: "OnCallPageReleaseOrigin",
    },
    respondersAddedAt: {
      baseName: "responders_added_at",
      type: "Date",
      format: "date-time",
    },
    services: {
      baseName: "services",
      type: "Array<string>",
    },
    status: {
      baseName: "status",
      type: "OnCallPageStatus",
      required: true,
    },
    tags: {
      baseName: "tags",
      type: "Array<string>",
      required: true,
    },
    title: {
      baseName: "title",
      type: "string",
      required: true,
    },
    urgency: {
      baseName: "urgency",
      type: "PageUrgency",
      required: true,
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
    return OnCallPageDataAttributes.attributeTypeMap;
  }

  public constructor() {}
}

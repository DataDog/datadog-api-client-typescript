/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { CampaignPriority } from "./CampaignPriority";
import { ScorecardPolicyScope } from "./ScorecardPolicyScope";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes for updating a campaign. The update replaces the campaign: `name`, `owner_id`, `status`, `start_date`, and `rule_ids` are required, and an omitted `description`, `guidance`, `policy_scope`, `entity_scope`, `due_date`, or `priority` is cleared.
 * Unknown rule IDs in `rule_ids` return 400.
 */
export class UpdateCampaignRequestAttributes {
  /**
   * The description of the campaign.
   */
  "description"?: string;
  /**
   * The due date of the campaign.
   */
  "dueDate"?: Date;
  /**
   * The legacy entity query that filters the entities of the campaign, up to 2,000 characters. Use `policy_scope` instead.
   */
  "entityScope"?: string;
  /**
   * Guidance for the campaign, up to 20,000 characters.
   */
  "guidance"?: string;
  /**
   * Ignored. The key of a campaign cannot be changed.
   */
  "key"?: string;
  /**
   * The name of the campaign.
   */
  "name": string;
  /**
   * The ID of the team that owns the campaign, a UUID. Datadog checks only the UUID format, not that the team exists.
   */
  "ownerId": string;
  /**
   * The entities a rule or campaign applies to, as one entity query per kind. Replaces `scope_query` on rules and `entity_scope` on campaigns; do not send both.
   */
  "policyScope"?: ScorecardPolicyScope;
  /**
   * The priority of the campaign.
   */
  "priority"?: CampaignPriority;
  /**
   * Array of rule IDs associated with this campaign.
   */
  "ruleIds": Array<string>;
  /**
   * The start date of the campaign.
   */
  "startDate": Date;
  /**
   * The status of the campaign. One of `not_started`, `in_progress`, or `completed`; other values return 400.
   */
  "status": string;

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
    description: {
      baseName: "description",
      type: "string",
    },
    dueDate: {
      baseName: "due_date",
      type: "Date",
      format: "date-time",
    },
    entityScope: {
      baseName: "entity_scope",
      type: "string",
    },
    guidance: {
      baseName: "guidance",
      type: "string",
    },
    key: {
      baseName: "key",
      type: "string",
    },
    name: {
      baseName: "name",
      type: "string",
      required: true,
    },
    ownerId: {
      baseName: "owner_id",
      type: "string",
      required: true,
    },
    policyScope: {
      baseName: "policy_scope",
      type: "ScorecardPolicyScope",
    },
    priority: {
      baseName: "priority",
      type: "CampaignPriority",
    },
    ruleIds: {
      baseName: "rule_ids",
      type: "Array<string>",
      required: true,
    },
    startDate: {
      baseName: "start_date",
      type: "Date",
      required: true,
      format: "date-time",
    },
    status: {
      baseName: "status",
      type: "string",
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
    return UpdateCampaignRequestAttributes.attributeTypeMap;
  }

  public constructor() {}
}

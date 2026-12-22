/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { TeamRemappingStatus } from "./TeamRemappingStatus";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * Attributes of a team handle remapping.
 */
export class TeamRemappingAttributes {
  /**
   * Timestamp when the remapping became active. Omitted when unset.
   */
  "activatedAt"?: Date;
  /**
   * Timestamp when the remapping was created.
   */
  "createdAt": Date;
  /**
   * UUID of the user who created the remapping, if applicable. Omitted when unset.
   */
  "createdById"?: string;
  /**
   * Mechanism that created the remapping. Known values include `handle_change` (created automatically when a team handle changed) and `api` (created via API). New values may be added in the future; clients must accept unknown `created_via` values.
   */
  "createdVia": string;
  /**
   * Handle of the destination team at the time the remapping was created.
   */
  "destHandleAtCreation": string;
  /**
   * Current handle of the destination team.
   */
  "destTeamHandle": string;
  /**
   * UUID of the destination team that receives traffic for the source handle.
   */
  "destTeamId": string;
  /**
   * Timestamp when the remapping ended. Omitted for active remappings or when unset.
   */
  "endedAt"?: Date;
  /**
   * UUID of the user who ended the remapping, if applicable. Omitted when unset.
   */
  "endedById"?: string;
  /**
   * Reason the remapping ended. Omitted while the remapping is active. Known values include `expired` (ended automatically when `expires_at` was reached), `reverted` (the destination team changed its handle back to `source_team_handle`), `dest_deleted` (the destination team was deleted), and `manual` (ended early via the end endpoint). New values may be added in the future; clients must accept unknown `ended_via` values.
   */
  "endedVia"?: string;
  /**
   * Timestamp when the remapping is scheduled to expire automatically. Omitted when unset.
   */
  "expiresAt"?: Date;
  /**
   * Historical team handle being remapped to the destination team.
   */
  "sourceTeamHandle": string;
  /**
   * UUID of the source team, if applicable. Omitted when unset.
   */
  "sourceTeamId"?: string;
  /**
   * Current lifecycle status of a team remapping. Internal pending remappings are never exposed.
   */
  "status": TeamRemappingStatus;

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
    activatedAt: {
      baseName: "activated_at",
      type: "Date",
      format: "date-time",
    },
    createdAt: {
      baseName: "created_at",
      type: "Date",
      required: true,
      format: "date-time",
    },
    createdById: {
      baseName: "created_by_id",
      type: "string",
      format: "uuid",
    },
    createdVia: {
      baseName: "created_via",
      type: "string",
      required: true,
    },
    destHandleAtCreation: {
      baseName: "dest_handle_at_creation",
      type: "string",
      required: true,
    },
    destTeamHandle: {
      baseName: "dest_team_handle",
      type: "string",
      required: true,
    },
    destTeamId: {
      baseName: "dest_team_id",
      type: "string",
      required: true,
      format: "uuid",
    },
    endedAt: {
      baseName: "ended_at",
      type: "Date",
      format: "date-time",
    },
    endedById: {
      baseName: "ended_by_id",
      type: "string",
      format: "uuid",
    },
    endedVia: {
      baseName: "ended_via",
      type: "string",
    },
    expiresAt: {
      baseName: "expires_at",
      type: "Date",
      format: "date-time",
    },
    sourceTeamHandle: {
      baseName: "source_team_handle",
      type: "string",
      required: true,
    },
    sourceTeamId: {
      baseName: "source_team_id",
      type: "string",
      format: "uuid",
    },
    status: {
      baseName: "status",
      type: "TeamRemappingStatus",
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
    return TeamRemappingAttributes.attributeTypeMap;
  }

  public constructor() {}
}

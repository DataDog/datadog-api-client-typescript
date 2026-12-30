/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { OutcomeState } from "./OutcomeState";

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The JSON:API attributes for an outcome.
 */
export class OutcomesBatchResponseAttributes {
  /**
   * Creation time of the rule outcome.
   */
  "createdAt"?: Date;
  /**
   * Time of last rule outcome modification. Can be omitted.
   */
  "modifiedAt"?: Date;
  /**
   * Any remarks regarding the scorecard rule's evaluation, and supports HTML hyperlinks.
   */
  "remarks"?: string;
  /**
   * The unique name for a service in the catalog. Use the `entity` relationship instead.
   */
  "serviceName"?: string;
  /**
   * What wrote the outcome: `dd_evaluator` (a DDSQL rule evaluation), `dd_workflow` (a workflow), `dd_ui`, `dd_sdk` (a Datadog API client), `dd_terraform`, `api`, `user`, or `system`.
   * On writes, it comes from the `DD-Origin` header when it holds a known value, else from the `User-Agent` header; it defaults to `api`.
   */
  "source"?: string;
  /**
   * The state of an outcome. `n/a` means the rule has no data for the entity; it cannot be written.
   */
  "state"?: OutcomeState;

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
    createdAt: {
      baseName: "created_at",
      type: "Date",
      format: "date-time",
    },
    modifiedAt: {
      baseName: "modified_at",
      type: "Date",
      format: "date-time",
    },
    remarks: {
      baseName: "remarks",
      type: "string",
    },
    serviceName: {
      baseName: "service_name",
      type: "string",
    },
    source: {
      baseName: "source",
      type: "string",
    },
    state: {
      baseName: "state",
      type: "OutcomeState",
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
    return OutcomesBatchResponseAttributes.attributeTypeMap;
  }

  public constructor() {}
}

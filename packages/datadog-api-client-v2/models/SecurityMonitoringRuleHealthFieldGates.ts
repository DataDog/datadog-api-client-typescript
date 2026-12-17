/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */

import { AttributeTypeMap } from "../../datadog-api-client-common/util";

/**
 * The drift gates evaluated on the field, each `true` when the gate fired. Only present when
 * `includeFieldGates` is `true`.
 */
export class SecurityMonitoringRuleHealthFieldGates {
  /**
   * The field did not appear in any log of the period.
   */
  "allZero": boolean;
  /**
   * The drift is explained by a day-of-week pattern.
   */
  "dowMisaligned": boolean;
  /**
   * The field's log volume drifted from its baseline.
   */
  "drift": boolean;
  /**
   * The field is too new to have a baseline.
   */
  "fieldTooNew": boolean;
  /**
   * The field has too little activity to detect drift.
   */
  "insufficientActivity": boolean;
  /**
   * The field has no baseline to compare against.
   */
  "noBaseline": boolean;
  /**
   * The whole scope's log volume drifted from its baseline.
   */
  "scopeSelfDrift": boolean;
  /**
   * The scope is too new to have a baseline.
   */
  "scopeSelfTooNew": boolean;
  /**
   * The whole scope stopped receiving logs recently.
   */
  "scopeZeroTrailing": boolean;
  /**
   * The field stopped appearing in recent logs.
   */
  "trailingSilence": boolean;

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
    allZero: {
      baseName: "allZero",
      type: "boolean",
      required: true,
    },
    dowMisaligned: {
      baseName: "dowMisaligned",
      type: "boolean",
      required: true,
    },
    drift: {
      baseName: "drift",
      type: "boolean",
      required: true,
    },
    fieldTooNew: {
      baseName: "fieldTooNew",
      type: "boolean",
      required: true,
    },
    insufficientActivity: {
      baseName: "insufficientActivity",
      type: "boolean",
      required: true,
    },
    noBaseline: {
      baseName: "noBaseline",
      type: "boolean",
      required: true,
    },
    scopeSelfDrift: {
      baseName: "scopeSelfDrift",
      type: "boolean",
      required: true,
    },
    scopeSelfTooNew: {
      baseName: "scopeSelfTooNew",
      type: "boolean",
      required: true,
    },
    scopeZeroTrailing: {
      baseName: "scopeZeroTrailing",
      type: "boolean",
      required: true,
    },
    trailingSilence: {
      baseName: "trailingSilence",
      type: "boolean",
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
    return SecurityMonitoringRuleHealthFieldGates.attributeTypeMap;
  }

  public constructor() {}
}

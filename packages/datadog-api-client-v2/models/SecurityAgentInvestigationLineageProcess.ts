/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { SecurityAgentInvestigationLineageProcessVerdict } from "./SecurityAgentInvestigationLineageProcessVerdict";

import { AttributeTypeMap, Int64 } from "../../datadog-api-client-common/util";

/**
 * A process in a process tree.
 */
export class SecurityAgentInvestigationLineageProcess {
  /**
   * Command line of the process. URLs and email addresses in it are rewritten so they can't be clicked,
   * such as `hxxps://example[.]com`.
   */
  "commandLine"?: string;
  /**
   * Path of the process's executable.
   */
  "imagePath"?: string;
  /**
   * Whether the alert was raised on this process.
   */
  "isAlertProcess": boolean;
  /**
   * ID of the parent process.
   */
  "parentProcessId"?: string;
  /**
   * When the parent process started.
   */
  "parentStartTime"?: string;
  /**
   * Operating system ID of the process.
   */
  "pid"?: Int64;
  /**
   * ID of the process, as the endpoint security product reports it.
   */
  "processId": string;
  /**
   * When the process started.
   */
  "startTime"?: string;
  /**
   * The step that investigated this process, as named in `steps`.
   */
  "step"?: string;
  /**
   * Verdict on the process. Absent when the process has none.
   */
  "verdict"?: SecurityAgentInvestigationLineageProcessVerdict;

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
    commandLine: {
      baseName: "command_line",
      type: "string",
    },
    imagePath: {
      baseName: "image_path",
      type: "string",
    },
    isAlertProcess: {
      baseName: "is_alert_process",
      type: "boolean",
      required: true,
    },
    parentProcessId: {
      baseName: "parent_process_id",
      type: "string",
    },
    parentStartTime: {
      baseName: "parent_start_time",
      type: "string",
    },
    pid: {
      baseName: "pid",
      type: "number",
      format: "int64",
    },
    processId: {
      baseName: "process_id",
      type: "string",
      required: true,
    },
    startTime: {
      baseName: "start_time",
      type: "string",
    },
    step: {
      baseName: "step",
      type: "string",
    },
    verdict: {
      baseName: "verdict",
      type: "SecurityAgentInvestigationLineageProcessVerdict",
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
    return SecurityAgentInvestigationLineageProcess.attributeTypeMap;
  }

  public constructor() {}
}

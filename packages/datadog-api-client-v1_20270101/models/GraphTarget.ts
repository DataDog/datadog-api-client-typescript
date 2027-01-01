/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { GraphTargetNode } from "./GraphTargetNode";
import { GraphTargetPath } from "./GraphTargetPath";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * Targets either a specific step or a path between steps in a funnel analysis for FormulaGraphQuery `compute` or `group_by`.
 *
 * Use this for flexible queries that focus on either individual steps or transitions between them in the graph.
 */

export type GraphTarget = GraphTargetNode | GraphTargetPath | UnparsedObject;

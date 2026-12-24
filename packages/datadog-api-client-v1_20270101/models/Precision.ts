/**
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache-2.0 License.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2020-Present Datadog, Inc.
 */
import { PrecisionEnum } from "./PrecisionEnum";

import { UnparsedObject } from "../../datadog-api-client-common/util";

/**
 * The precision to round to. '*' denotes maximum precision (10).
 * In the Query Table, 'integer' means integers are formatted as strings.
 */

export type Precision = number | PrecisionEnum | UnparsedObject;

import {
  BaseAPIRequestFactory,
  RequiredError,
} from "../../datadog-api-client-common/baseapi";
import {
  Configuration,
  applySecurityAuthentication,
} from "../../datadog-api-client-common/configuration";
import {
  RequestContext,
  HttpMethod,
  ResponseContext,
} from "../../datadog-api-client-common/http/http";

import { logger } from "../../../logger";
import { ObjectSerializer } from "../models/ObjectSerializer";
import { ApiException } from "../../datadog-api-client-common/exception";

import { APIErrorResponse } from "../models/APIErrorResponse";
import { JSONAPIErrorResponse } from "../models/JSONAPIErrorResponse";
import { SensitiveDataScannerConfigRequest } from "../models/SensitiveDataScannerConfigRequest";
import { SensitiveDataScannerCreateGroupResponse } from "../models/SensitiveDataScannerCreateGroupResponse";
import { SensitiveDataScannerCreateRuleResponse } from "../models/SensitiveDataScannerCreateRuleResponse";
import { SensitiveDataScannerGetConfigResponse } from "../models/SensitiveDataScannerGetConfigResponse";
import { SensitiveDataScannerGroupCreateRequest } from "../models/SensitiveDataScannerGroupCreateRequest";
import { SensitiveDataScannerGroupDeleteRequest } from "../models/SensitiveDataScannerGroupDeleteRequest";
import { SensitiveDataScannerGroupDeleteResponse } from "../models/SensitiveDataScannerGroupDeleteResponse";
import { SensitiveDataScannerGroupTargetType } from "../models/SensitiveDataScannerGroupTargetType";
import { SensitiveDataScannerGroupUpdateRequest } from "../models/SensitiveDataScannerGroupUpdateRequest";
import { SensitiveDataScannerGroupUpdateResponse } from "../models/SensitiveDataScannerGroupUpdateResponse";
import { SensitiveDataScannerReorderGroupsResponse } from "../models/SensitiveDataScannerReorderGroupsResponse";
import { SensitiveDataScannerRuleCreateRequest } from "../models/SensitiveDataScannerRuleCreateRequest";
import { SensitiveDataScannerRuleDeleteRequest } from "../models/SensitiveDataScannerRuleDeleteRequest";
import { SensitiveDataScannerRuleDeleteResponse } from "../models/SensitiveDataScannerRuleDeleteResponse";
import { SensitiveDataScannerRuleUpdateRequest } from "../models/SensitiveDataScannerRuleUpdateRequest";
import { SensitiveDataScannerRuleUpdateResponse } from "../models/SensitiveDataScannerRuleUpdateResponse";
import { SensitiveDataScannerStandardPatternsResponseData } from "../models/SensitiveDataScannerStandardPatternsResponseData";
import { SensitiveDataScannerTargetGroupListResponse } from "../models/SensitiveDataScannerTargetGroupListResponse";
import { SensitiveDataScannerTargetGroupResponse } from "../models/SensitiveDataScannerTargetGroupResponse";

export class SensitiveDataScannerApiRequestFactory extends BaseAPIRequestFactory {
  public async createScanningGroup(
    body: SensitiveDataScannerGroupCreateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createScanningGroup");
    }

    // Path Params
    const localVarPath = "/api/v2/sensitive-data-scanner/config/groups";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.SensitiveDataScannerApi.createScanningGroup")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "SensitiveDataScannerGroupCreateRequest",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async createScanningRule(
    body: SensitiveDataScannerRuleCreateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createScanningRule");
    }

    // Path Params
    const localVarPath = "/api/v2/sensitive-data-scanner/config/rules";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.SensitiveDataScannerApi.createScanningRule")
      .makeRequestContext(localVarPath, HttpMethod.POST);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "SensitiveDataScannerRuleCreateRequest",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async deleteScanningGroup(
    groupId: string,
    body: SensitiveDataScannerGroupDeleteRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'groupId' is not null or undefined
    if (groupId === null || groupId === undefined) {
      throw new RequiredError("groupId", "deleteScanningGroup");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "deleteScanningGroup");
    }

    // Path Params
    const localVarPath =
      "/api/v2/sensitive-data-scanner/config/groups/{group_id}".replace(
        "{group_id}",
        encodeURIComponent(String(groupId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.SensitiveDataScannerApi.deleteScanningGroup")
      .makeRequestContext(localVarPath, HttpMethod.DELETE);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "SensitiveDataScannerGroupDeleteRequest",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async deleteScanningRule(
    ruleId: string,
    body: SensitiveDataScannerRuleDeleteRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'ruleId' is not null or undefined
    if (ruleId === null || ruleId === undefined) {
      throw new RequiredError("ruleId", "deleteScanningRule");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "deleteScanningRule");
    }

    // Path Params
    const localVarPath =
      "/api/v2/sensitive-data-scanner/config/rules/{rule_id}".replace(
        "{rule_id}",
        encodeURIComponent(String(ruleId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.SensitiveDataScannerApi.deleteScanningRule")
      .makeRequestContext(localVarPath, HttpMethod.DELETE);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "SensitiveDataScannerRuleDeleteRequest",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async getScanningGroup(
    groupId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'groupId' is not null or undefined
    if (groupId === null || groupId === undefined) {
      throw new RequiredError("groupId", "getScanningGroup");
    }

    // Path Params
    const localVarPath =
      "/api/v2/sensitive-data-scanner/groups/{group_id}".replace(
        "{group_id}",
        encodeURIComponent(String(groupId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.SensitiveDataScannerApi.getScanningGroup")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listScanningGroups(
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath = "/api/v2/sensitive-data-scanner/config";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.SensitiveDataScannerApi.listScanningGroups")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listStandardPatterns(
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // Path Params
    const localVarPath =
      "/api/v2/sensitive-data-scanner/config/standard-patterns";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.SensitiveDataScannerApi.listStandardPatterns")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async listTargetScanningGroups(
    filterTarget: SensitiveDataScannerGroupTargetType,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'filterTarget' is not null or undefined
    if (filterTarget === null || filterTarget === undefined) {
      throw new RequiredError("filterTarget", "listTargetScanningGroups");
    }

    // Path Params
    const localVarPath = "/api/v2/sensitive-data-scanner/groups";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.SensitiveDataScannerApi.listTargetScanningGroups")
      .makeRequestContext(localVarPath, HttpMethod.GET);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Query Params
    if (filterTarget !== undefined) {
      requestContext.setQueryParam(
        "filter[target]",
        ObjectSerializer.serialize(
          filterTarget,
          "SensitiveDataScannerGroupTargetType",
          ""
        ),
        ""
      );
    }

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async reorderScanningGroups(
    body: SensitiveDataScannerConfigRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "reorderScanningGroups");
    }

    // Path Params
    const localVarPath = "/api/v2/sensitive-data-scanner/config";

    // Make Request Context
    const requestContext = _config
      .getServer("v2.SensitiveDataScannerApi.reorderScanningGroups")
      .makeRequestContext(localVarPath, HttpMethod.PATCH);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(body, "SensitiveDataScannerConfigRequest", ""),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async updateScanningGroup(
    groupId: string,
    body: SensitiveDataScannerGroupUpdateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'groupId' is not null or undefined
    if (groupId === null || groupId === undefined) {
      throw new RequiredError("groupId", "updateScanningGroup");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateScanningGroup");
    }

    // Path Params
    const localVarPath =
      "/api/v2/sensitive-data-scanner/config/groups/{group_id}".replace(
        "{group_id}",
        encodeURIComponent(String(groupId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.SensitiveDataScannerApi.updateScanningGroup")
      .makeRequestContext(localVarPath, HttpMethod.PATCH);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "SensitiveDataScannerGroupUpdateRequest",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }

  public async updateScanningRule(
    ruleId: string,
    body: SensitiveDataScannerRuleUpdateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    // verify required parameter 'ruleId' is not null or undefined
    if (ruleId === null || ruleId === undefined) {
      throw new RequiredError("ruleId", "updateScanningRule");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateScanningRule");
    }

    // Path Params
    const localVarPath =
      "/api/v2/sensitive-data-scanner/config/rules/{rule_id}".replace(
        "{rule_id}",
        encodeURIComponent(String(ruleId))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.SensitiveDataScannerApi.updateScanningRule")
      .makeRequestContext(localVarPath, HttpMethod.PATCH);
    requestContext.setHeaderParam("Accept", "application/json");
    requestContext.setHttpConfig(_config.httpConfig);

    // Set IaC header
    if (_config.isIaC) {
      requestContext.setHeaderParam("X-Datadog-Managed-By", "iac");
    }

    // Body Params
    const contentType = ObjectSerializer.getPreferredMediaType([
      "application/json",
    ]);
    requestContext.setHeaderParam("Content-Type", contentType);
    const serializedBody = ObjectSerializer.stringify(
      ObjectSerializer.serialize(
        body,
        "SensitiveDataScannerRuleUpdateRequest",
        ""
      ),
      contentType,
      this.configuration.preserveLargeIntegers
    );
    requestContext.setBody(serializedBody);

    // Apply auth methods
    applySecurityAuthentication(_config, requestContext, [
      "apiKeyAuth",
      "appKeyAuth",
      "AuthZ",
    ]);

    return requestContext;
  }
}

export class SensitiveDataScannerApiResponseProcessor {
  private configuration?: Configuration;

  public constructor(configuration?: Configuration) {
    this.configuration = configuration;
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to createScanningGroup
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createScanningGroup(
    response: ResponseContext
  ): Promise<SensitiveDataScannerCreateGroupResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: SensitiveDataScannerCreateGroupResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SensitiveDataScannerCreateGroupResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SensitiveDataScannerCreateGroupResponse;
      return body;
    }
    if (response.httpStatusCode === 400 || response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 429) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SensitiveDataScannerCreateGroupResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SensitiveDataScannerCreateGroupResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SensitiveDataScannerCreateGroupResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to createScanningRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createScanningRule(
    response: ResponseContext
  ): Promise<SensitiveDataScannerCreateRuleResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: SensitiveDataScannerCreateRuleResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SensitiveDataScannerCreateRuleResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SensitiveDataScannerCreateRuleResponse;
      return body;
    }
    if (response.httpStatusCode === 400 || response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 429) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SensitiveDataScannerCreateRuleResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SensitiveDataScannerCreateRuleResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SensitiveDataScannerCreateRuleResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to deleteScanningGroup
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteScanningGroup(
    response: ResponseContext
  ): Promise<SensitiveDataScannerGroupDeleteResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SensitiveDataScannerGroupDeleteResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SensitiveDataScannerGroupDeleteResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SensitiveDataScannerGroupDeleteResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 429) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SensitiveDataScannerGroupDeleteResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SensitiveDataScannerGroupDeleteResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SensitiveDataScannerGroupDeleteResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to deleteScanningRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteScanningRule(
    response: ResponseContext
  ): Promise<SensitiveDataScannerRuleDeleteResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SensitiveDataScannerRuleDeleteResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SensitiveDataScannerRuleDeleteResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SensitiveDataScannerRuleDeleteResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 429) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SensitiveDataScannerRuleDeleteResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SensitiveDataScannerRuleDeleteResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SensitiveDataScannerRuleDeleteResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to getScanningGroup
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getScanningGroup(
    response: ResponseContext
  ): Promise<SensitiveDataScannerTargetGroupResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SensitiveDataScannerTargetGroupResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SensitiveDataScannerTargetGroupResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SensitiveDataScannerTargetGroupResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SensitiveDataScannerTargetGroupResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SensitiveDataScannerTargetGroupResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SensitiveDataScannerTargetGroupResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listScanningGroups
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listScanningGroups(
    response: ResponseContext
  ): Promise<SensitiveDataScannerGetConfigResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SensitiveDataScannerGetConfigResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SensitiveDataScannerGetConfigResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SensitiveDataScannerGetConfigResponse;
      return body;
    }
    if (response.httpStatusCode === 400 || response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 429) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SensitiveDataScannerGetConfigResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SensitiveDataScannerGetConfigResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SensitiveDataScannerGetConfigResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listStandardPatterns
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listStandardPatterns(
    response: ResponseContext
  ): Promise<SensitiveDataScannerStandardPatternsResponseData> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SensitiveDataScannerStandardPatternsResponseData =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SensitiveDataScannerStandardPatternsResponseData",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SensitiveDataScannerStandardPatternsResponseData;
      return body;
    }
    if (response.httpStatusCode === 400 || response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 429) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SensitiveDataScannerStandardPatternsResponseData =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SensitiveDataScannerStandardPatternsResponseData",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SensitiveDataScannerStandardPatternsResponseData;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to listTargetScanningGroups
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listTargetScanningGroups(
    response: ResponseContext
  ): Promise<SensitiveDataScannerTargetGroupListResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SensitiveDataScannerTargetGroupListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SensitiveDataScannerTargetGroupListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SensitiveDataScannerTargetGroupListResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 429
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SensitiveDataScannerTargetGroupListResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SensitiveDataScannerTargetGroupListResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SensitiveDataScannerTargetGroupListResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to reorderScanningGroups
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async reorderScanningGroups(
    response: ResponseContext
  ): Promise<SensitiveDataScannerReorderGroupsResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SensitiveDataScannerReorderGroupsResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SensitiveDataScannerReorderGroupsResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SensitiveDataScannerReorderGroupsResponse;
      return body;
    }
    if (response.httpStatusCode === 400 || response.httpStatusCode === 403) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 429) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SensitiveDataScannerReorderGroupsResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SensitiveDataScannerReorderGroupsResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SensitiveDataScannerReorderGroupsResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to updateScanningGroup
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateScanningGroup(
    response: ResponseContext
  ): Promise<SensitiveDataScannerGroupUpdateResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SensitiveDataScannerGroupUpdateResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SensitiveDataScannerGroupUpdateResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SensitiveDataScannerGroupUpdateResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 429) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SensitiveDataScannerGroupUpdateResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SensitiveDataScannerGroupUpdateResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SensitiveDataScannerGroupUpdateResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to updateScanningRule
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateScanningRule(
    response: ResponseContext
  ): Promise<SensitiveDataScannerRuleUpdateResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: SensitiveDataScannerRuleUpdateResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SensitiveDataScannerRuleUpdateResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SensitiveDataScannerRuleUpdateResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404
    ) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: APIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "APIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as APIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<APIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<APIErrorResponse>(response.httpStatusCode, body);
    }
    if (response.httpStatusCode === 429) {
      const bodyText = ObjectSerializer.parse(
        await response.body.text(),
        contentType,
        this.configuration?.preserveLargeIntegers
      );
      let body: JSONAPIErrorResponse;
      try {
        body = ObjectSerializer.deserialize(
          bodyText,
          "JSONAPIErrorResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as JSONAPIErrorResponse;
      } catch (error) {
        logger.debug(`Got error deserializing error: ${error}`);
        throw new ApiException<JSONAPIErrorResponse>(
          response.httpStatusCode,
          bodyText
        );
      }
      throw new ApiException<JSONAPIErrorResponse>(
        response.httpStatusCode,
        body
      );
    }

    // Work around for missing responses in specification, e.g. for petstore.yaml
    if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
      const body: SensitiveDataScannerRuleUpdateResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "SensitiveDataScannerRuleUpdateResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as SensitiveDataScannerRuleUpdateResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }
}

export interface SensitiveDataScannerApiCreateScanningGroupRequest {
  /**
   * @type SensitiveDataScannerGroupCreateRequest
   */
  body: SensitiveDataScannerGroupCreateRequest;
}

export interface SensitiveDataScannerApiCreateScanningRuleRequest {
  /**
   * @type SensitiveDataScannerRuleCreateRequest
   */
  body: SensitiveDataScannerRuleCreateRequest;
}

export interface SensitiveDataScannerApiDeleteScanningGroupRequest {
  /**
   * The ID of a group of rules.
   * @type string
   */
  groupId: string;
  /**
   * @type SensitiveDataScannerGroupDeleteRequest
   */
  body: SensitiveDataScannerGroupDeleteRequest;
}

export interface SensitiveDataScannerApiDeleteScanningRuleRequest {
  /**
   * The ID of the rule.
   * @type string
   */
  ruleId: string;
  /**
   * @type SensitiveDataScannerRuleDeleteRequest
   */
  body: SensitiveDataScannerRuleDeleteRequest;
}

export interface SensitiveDataScannerApiGetScanningGroupRequest {
  /**
   * The ID of a group of rules.
   * @type string
   */
  groupId: string;
}

export interface SensitiveDataScannerApiListTargetScanningGroupsRequest {
  /**
   * Target whose scanning groups are listed.
   * @type SensitiveDataScannerGroupTargetType
   */
  filterTarget: SensitiveDataScannerGroupTargetType;
}

export interface SensitiveDataScannerApiReorderScanningGroupsRequest {
  /**
   * @type SensitiveDataScannerConfigRequest
   */
  body: SensitiveDataScannerConfigRequest;
}

export interface SensitiveDataScannerApiUpdateScanningGroupRequest {
  /**
   * The ID of a group of rules.
   * @type string
   */
  groupId: string;
  /**
   * @type SensitiveDataScannerGroupUpdateRequest
   */
  body: SensitiveDataScannerGroupUpdateRequest;
}

export interface SensitiveDataScannerApiUpdateScanningRuleRequest {
  /**
   * The ID of the rule.
   * @type string
   */
  ruleId: string;
  /**
   * @type SensitiveDataScannerRuleUpdateRequest
   */
  body: SensitiveDataScannerRuleUpdateRequest;
}

export class SensitiveDataScannerApi {
  private requestFactory: SensitiveDataScannerApiRequestFactory;
  private responseProcessor: SensitiveDataScannerApiResponseProcessor;
  private configuration: Configuration;

  public constructor(
    configuration: Configuration,
    requestFactory?: SensitiveDataScannerApiRequestFactory,
    responseProcessor?: SensitiveDataScannerApiResponseProcessor
  ) {
    this.configuration = configuration;
    this.requestFactory =
      requestFactory ||
      new SensitiveDataScannerApiRequestFactory(configuration);
    this.responseProcessor =
      responseProcessor ||
      new SensitiveDataScannerApiResponseProcessor(configuration);
  }

  /**
   * Create a scanning group.
   * The request MAY include a configuration relationship.
   * A rules relationship can be omitted entirely, but if it is included it MUST be
   * null or an empty array (rules cannot be created at the same time).
   * The new group will be ordered last within the configuration.
   * @param param The request object
   */
  public createScanningGroup(
    param: SensitiveDataScannerApiCreateScanningGroupRequest,
    options?: Configuration
  ): Promise<SensitiveDataScannerCreateGroupResponse> {
    const requestContextPromise = this.requestFactory.createScanningGroup(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createScanningGroup(responseContext);
        });
    });
  }

  /**
   * Create a scanning rule in a sensitive data scanner group, ordered last.
   * The posted rule MUST include a group relationship.
   * It MUST include either a standard_pattern relationship or a regex attribute, but not both.
   * If included_attributes is empty or missing, we will scan all attributes except
   * excluded_attributes. If both are missing, we will scan the whole event.
   * @param param The request object
   */
  public createScanningRule(
    param: SensitiveDataScannerApiCreateScanningRuleRequest,
    options?: Configuration
  ): Promise<SensitiveDataScannerCreateRuleResponse> {
    const requestContextPromise = this.requestFactory.createScanningRule(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createScanningRule(responseContext);
        });
    });
  }

  /**
   * Delete a given group.
   * @param param The request object
   */
  public deleteScanningGroup(
    param: SensitiveDataScannerApiDeleteScanningGroupRequest,
    options?: Configuration
  ): Promise<SensitiveDataScannerGroupDeleteResponse> {
    const requestContextPromise = this.requestFactory.deleteScanningGroup(
      param.groupId,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteScanningGroup(responseContext);
        });
    });
  }

  /**
   * Delete a given rule.
   * @param param The request object
   */
  public deleteScanningRule(
    param: SensitiveDataScannerApiDeleteScanningRuleRequest,
    options?: Configuration
  ): Promise<SensitiveDataScannerRuleDeleteResponse> {
    const requestContextPromise = this.requestFactory.deleteScanningRule(
      param.ruleId,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteScanningRule(responseContext);
        });
    });
  }

  /**
   * Get an Agent Observability, AI Guard, or Code Security scanning group, with its rules included.
   * Scanning groups of logs, RUM, events, and APM are reported as not found.
   * @param param The request object
   */
  public getScanningGroup(
    param: SensitiveDataScannerApiGetScanningGroupRequest,
    options?: Configuration
  ): Promise<SensitiveDataScannerTargetGroupResponse> {
    const requestContextPromise = this.requestFactory.getScanningGroup(
      param.groupId,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getScanningGroup(responseContext);
        });
    });
  }

  /**
   * List all the Scanning groups in your organization.
   * @param param The request object
   */
  public listScanningGroups(
    options?: Configuration
  ): Promise<SensitiveDataScannerGetConfigResponse> {
    const requestContextPromise =
      this.requestFactory.listScanningGroups(options);
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listScanningGroups(responseContext);
        });
    });
  }

  /**
   * Returns all standard patterns.
   * @param param The request object
   */
  public listStandardPatterns(
    options?: Configuration
  ): Promise<SensitiveDataScannerStandardPatternsResponseData> {
    const requestContextPromise =
      this.requestFactory.listStandardPatterns(options);
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listStandardPatterns(responseContext);
        });
    });
  }

  /**
   * List the scanning groups of a target, such as Agent Observability, AI Guard, or Code Security, with their rules included.
   * The list always includes the default scanning groups of the target.
   * Scanning groups of logs, RUM, events, and APM are listed by the List Scanning Groups endpoint.
   * @param param The request object
   */
  public listTargetScanningGroups(
    param: SensitiveDataScannerApiListTargetScanningGroupsRequest,
    options?: Configuration
  ): Promise<SensitiveDataScannerTargetGroupListResponse> {
    const requestContextPromise = this.requestFactory.listTargetScanningGroups(
      param.filterTarget,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listTargetScanningGroups(
            responseContext
          );
        });
    });
  }

  /**
   * Reorder the list of groups.
   * @param param The request object
   */
  public reorderScanningGroups(
    param: SensitiveDataScannerApiReorderScanningGroupsRequest,
    options?: Configuration
  ): Promise<SensitiveDataScannerReorderGroupsResponse> {
    const requestContextPromise = this.requestFactory.reorderScanningGroups(
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.reorderScanningGroups(responseContext);
        });
    });
  }

  /**
   * Update a group, including the order of the rules.
   * Rules within the group are reordered by including a rules relationship. If the rules
   * relationship is present, its data section MUST contain linkages for all of the rules
   * currently in the group, and MUST NOT contain any others.
   * @param param The request object
   */
  public updateScanningGroup(
    param: SensitiveDataScannerApiUpdateScanningGroupRequest,
    options?: Configuration
  ): Promise<SensitiveDataScannerGroupUpdateResponse> {
    const requestContextPromise = this.requestFactory.updateScanningGroup(
      param.groupId,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateScanningGroup(responseContext);
        });
    });
  }

  /**
   * Update a scanning rule.
   * The request body MUST NOT include a standard_pattern relationship, as that relationship
   * is non-editable. Trying to edit the regex attribute of a rule with a standard_pattern
   * relationship will also result in an error.
   * @param param The request object
   */
  public updateScanningRule(
    param: SensitiveDataScannerApiUpdateScanningRuleRequest,
    options?: Configuration
  ): Promise<SensitiveDataScannerRuleUpdateResponse> {
    const requestContextPromise = this.requestFactory.updateScanningRule(
      param.ruleId,
      param.body,
      options
    );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateScanningRule(responseContext);
        });
    });
  }
}

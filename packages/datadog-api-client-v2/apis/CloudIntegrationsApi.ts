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
import { CloudIntegrationAccountCreateRequest } from "../models/CloudIntegrationAccountCreateRequest";
import { CloudIntegrationAccountResponse } from "../models/CloudIntegrationAccountResponse";
import { CloudIntegrationAccountsResponse } from "../models/CloudIntegrationAccountsResponse";
import { CloudIntegrationAccountUpdateRequest } from "../models/CloudIntegrationAccountUpdateRequest";
import { CloudIntegrationSchemaResponse } from "../models/CloudIntegrationSchemaResponse";
import { JSONAPIErrorResponse } from "../models/JSONAPIErrorResponse";

export class CloudIntegrationsApiRequestFactory extends BaseAPIRequestFactory {
  public async createCloudIntegrationAccount(
    integration: string,
    body: CloudIntegrationAccountCreateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'createCloudIntegrationAccount'");
    if (!_config.unstableOperations["v2.createCloudIntegrationAccount"]) {
      throw new Error(
        "Unstable operation 'createCloudIntegrationAccount' is disabled"
      );
    }

    // verify required parameter 'integration' is not null or undefined
    if (integration === null || integration === undefined) {
      throw new RequiredError("integration", "createCloudIntegrationAccount");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "createCloudIntegrationAccount");
    }

    // Path Params
    const localVarPath =
      "/api/v2/cloud-integration/{integration}/accounts".replace(
        "{integration}",
        encodeURIComponent(String(integration))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.CloudIntegrationsApi.createCloudIntegrationAccount")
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
        "CloudIntegrationAccountCreateRequest",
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

  public async deleteCloudIntegrationAccount(
    integration: string,
    accountId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'deleteCloudIntegrationAccount'");
    if (!_config.unstableOperations["v2.deleteCloudIntegrationAccount"]) {
      throw new Error(
        "Unstable operation 'deleteCloudIntegrationAccount' is disabled"
      );
    }

    // verify required parameter 'integration' is not null or undefined
    if (integration === null || integration === undefined) {
      throw new RequiredError("integration", "deleteCloudIntegrationAccount");
    }

    // verify required parameter 'accountId' is not null or undefined
    if (accountId === null || accountId === undefined) {
      throw new RequiredError("accountId", "deleteCloudIntegrationAccount");
    }

    // Path Params
    const localVarPath =
      "/api/v2/cloud-integration/{integration}/accounts/{account_id}"
        .replace("{integration}", encodeURIComponent(String(integration)))
        .replace("{account_id}", encodeURIComponent(String(accountId)));

    // Make Request Context
    const requestContext = _config
      .getServer("v2.CloudIntegrationsApi.deleteCloudIntegrationAccount")
      .makeRequestContext(localVarPath, HttpMethod.DELETE);
    requestContext.setHeaderParam("Accept", "*/*");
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

  public async getCloudIntegrationAccount(
    integration: string,
    accountId: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'getCloudIntegrationAccount'");
    if (!_config.unstableOperations["v2.getCloudIntegrationAccount"]) {
      throw new Error(
        "Unstable operation 'getCloudIntegrationAccount' is disabled"
      );
    }

    // verify required parameter 'integration' is not null or undefined
    if (integration === null || integration === undefined) {
      throw new RequiredError("integration", "getCloudIntegrationAccount");
    }

    // verify required parameter 'accountId' is not null or undefined
    if (accountId === null || accountId === undefined) {
      throw new RequiredError("accountId", "getCloudIntegrationAccount");
    }

    // Path Params
    const localVarPath =
      "/api/v2/cloud-integration/{integration}/accounts/{account_id}"
        .replace("{integration}", encodeURIComponent(String(integration)))
        .replace("{account_id}", encodeURIComponent(String(accountId)));

    // Make Request Context
    const requestContext = _config
      .getServer("v2.CloudIntegrationsApi.getCloudIntegrationAccount")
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

  public async getCloudIntegrationAccountSchema(
    integration: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'getCloudIntegrationAccountSchema'");
    if (!_config.unstableOperations["v2.getCloudIntegrationAccountSchema"]) {
      throw new Error(
        "Unstable operation 'getCloudIntegrationAccountSchema' is disabled"
      );
    }

    // verify required parameter 'integration' is not null or undefined
    if (integration === null || integration === undefined) {
      throw new RequiredError(
        "integration",
        "getCloudIntegrationAccountSchema"
      );
    }

    // Path Params
    const localVarPath =
      "/api/v2/cloud-integration/{integration}/schema".replace(
        "{integration}",
        encodeURIComponent(String(integration))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.CloudIntegrationsApi.getCloudIntegrationAccountSchema")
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

  public async listCloudIntegrationAccounts(
    integration: string,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'listCloudIntegrationAccounts'");
    if (!_config.unstableOperations["v2.listCloudIntegrationAccounts"]) {
      throw new Error(
        "Unstable operation 'listCloudIntegrationAccounts' is disabled"
      );
    }

    // verify required parameter 'integration' is not null or undefined
    if (integration === null || integration === undefined) {
      throw new RequiredError("integration", "listCloudIntegrationAccounts");
    }

    // Path Params
    const localVarPath =
      "/api/v2/cloud-integration/{integration}/accounts".replace(
        "{integration}",
        encodeURIComponent(String(integration))
      );

    // Make Request Context
    const requestContext = _config
      .getServer("v2.CloudIntegrationsApi.listCloudIntegrationAccounts")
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

  public async updateCloudIntegrationAccount(
    integration: string,
    accountId: string,
    body: CloudIntegrationAccountUpdateRequest,
    _options?: Configuration
  ): Promise<RequestContext> {
    const _config = _options || this.configuration;

    logger.warn("Using unstable operation 'updateCloudIntegrationAccount'");
    if (!_config.unstableOperations["v2.updateCloudIntegrationAccount"]) {
      throw new Error(
        "Unstable operation 'updateCloudIntegrationAccount' is disabled"
      );
    }

    // verify required parameter 'integration' is not null or undefined
    if (integration === null || integration === undefined) {
      throw new RequiredError("integration", "updateCloudIntegrationAccount");
    }

    // verify required parameter 'accountId' is not null or undefined
    if (accountId === null || accountId === undefined) {
      throw new RequiredError("accountId", "updateCloudIntegrationAccount");
    }

    // verify required parameter 'body' is not null or undefined
    if (body === null || body === undefined) {
      throw new RequiredError("body", "updateCloudIntegrationAccount");
    }

    // Path Params
    const localVarPath =
      "/api/v2/cloud-integration/{integration}/accounts/{account_id}"
        .replace("{integration}", encodeURIComponent(String(integration)))
        .replace("{account_id}", encodeURIComponent(String(accountId)));

    // Make Request Context
    const requestContext = _config
      .getServer("v2.CloudIntegrationsApi.updateCloudIntegrationAccount")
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
        "CloudIntegrationAccountUpdateRequest",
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

export class CloudIntegrationsApiResponseProcessor {
  private configuration?: Configuration;

  public constructor(configuration?: Configuration) {
    this.configuration = configuration;
  }

  /**
   * Unwraps the actual response sent by the server from the response context and deserializes the response content
   * to the expected objects
   *
   * @params response Response returned by the server for a request to createCloudIntegrationAccount
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async createCloudIntegrationAccount(
    response: ResponseContext
  ): Promise<CloudIntegrationAccountResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 201) {
      const body: CloudIntegrationAccountResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "CloudIntegrationAccountResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as CloudIntegrationAccountResponse;
      return body;
    }
    if (
      response.httpStatusCode === 400 ||
      response.httpStatusCode === 403 ||
      response.httpStatusCode === 404 ||
      response.httpStatusCode === 409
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
      const body: CloudIntegrationAccountResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "CloudIntegrationAccountResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as CloudIntegrationAccountResponse;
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
   * @params response Response returned by the server for a request to deleteCloudIntegrationAccount
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async deleteCloudIntegrationAccount(
    response: ResponseContext
  ): Promise<void> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      return;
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
      return;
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
   * @params response Response returned by the server for a request to getCloudIntegrationAccount
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getCloudIntegrationAccount(
    response: ResponseContext
  ): Promise<CloudIntegrationAccountResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: CloudIntegrationAccountResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "CloudIntegrationAccountResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as CloudIntegrationAccountResponse;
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
      const body: CloudIntegrationAccountResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "CloudIntegrationAccountResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as CloudIntegrationAccountResponse;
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
   * @params response Response returned by the server for a request to getCloudIntegrationAccountSchema
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async getCloudIntegrationAccountSchema(
    response: ResponseContext
  ): Promise<CloudIntegrationSchemaResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: CloudIntegrationSchemaResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "CloudIntegrationSchemaResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as CloudIntegrationSchemaResponse;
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
      const body: CloudIntegrationSchemaResponse = ObjectSerializer.deserialize(
        ObjectSerializer.parse(
          await response.body.text(),
          contentType,
          this.configuration?.preserveLargeIntegers
        ),
        "CloudIntegrationSchemaResponse",
        "",
        this.configuration?.preserveLargeIntegers
      ) as CloudIntegrationSchemaResponse;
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
   * @params response Response returned by the server for a request to listCloudIntegrationAccounts
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async listCloudIntegrationAccounts(
    response: ResponseContext
  ): Promise<CloudIntegrationAccountsResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: CloudIntegrationAccountsResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "CloudIntegrationAccountsResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as CloudIntegrationAccountsResponse;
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
      const body: CloudIntegrationAccountsResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "CloudIntegrationAccountsResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as CloudIntegrationAccountsResponse;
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
   * @params response Response returned by the server for a request to updateCloudIntegrationAccount
   * @throws ApiException if the response code was not in [200, 299]
   */
  public async updateCloudIntegrationAccount(
    response: ResponseContext
  ): Promise<CloudIntegrationAccountResponse> {
    const contentType = ObjectSerializer.normalizeMediaType(
      response.headers["content-type"]
    );
    if (response.httpStatusCode === 200) {
      const body: CloudIntegrationAccountResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "CloudIntegrationAccountResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as CloudIntegrationAccountResponse;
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
      const body: CloudIntegrationAccountResponse =
        ObjectSerializer.deserialize(
          ObjectSerializer.parse(
            await response.body.text(),
            contentType,
            this.configuration?.preserveLargeIntegers
          ),
          "CloudIntegrationAccountResponse",
          "",
          this.configuration?.preserveLargeIntegers
        ) as CloudIntegrationAccountResponse;
      return body;
    }

    const body = (await response.body.text()) || "";
    throw new ApiException<string>(
      response.httpStatusCode,
      'Unknown API Status Code!\nBody: "' + body + '"'
    );
  }
}

export interface CloudIntegrationsApiCreateCloudIntegrationAccountRequest {
  /**
   * The integration slug the account belongs to, for example `nebius-cloud`.
   * @type string
   */
  integration: string;
  /**
   * @type CloudIntegrationAccountCreateRequest
   */
  body: CloudIntegrationAccountCreateRequest;
}

export interface CloudIntegrationsApiDeleteCloudIntegrationAccountRequest {
  /**
   * The integration slug the account belongs to, for example `nebius-cloud`.
   * @type string
   */
  integration: string;
  /**
   * Unique identifier of the cloud integration account.
   * @type string
   */
  accountId: string;
}

export interface CloudIntegrationsApiGetCloudIntegrationAccountRequest {
  /**
   * The integration slug the account belongs to, for example `nebius-cloud`.
   * @type string
   */
  integration: string;
  /**
   * Unique identifier of the cloud integration account.
   * @type string
   */
  accountId: string;
}

export interface CloudIntegrationsApiGetCloudIntegrationAccountSchemaRequest {
  /**
   * The integration slug the account belongs to, for example `nebius-cloud`.
   * @type string
   */
  integration: string;
}

export interface CloudIntegrationsApiListCloudIntegrationAccountsRequest {
  /**
   * The integration slug the account belongs to, for example `nebius-cloud`.
   * @type string
   */
  integration: string;
}

export interface CloudIntegrationsApiUpdateCloudIntegrationAccountRequest {
  /**
   * The integration slug the account belongs to, for example `nebius-cloud`.
   * @type string
   */
  integration: string;
  /**
   * Unique identifier of the cloud integration account.
   * @type string
   */
  accountId: string;
  /**
   * @type CloudIntegrationAccountUpdateRequest
   */
  body: CloudIntegrationAccountUpdateRequest;
}

export class CloudIntegrationsApi {
  private requestFactory: CloudIntegrationsApiRequestFactory;
  private responseProcessor: CloudIntegrationsApiResponseProcessor;
  private configuration: Configuration;

  public constructor(
    configuration: Configuration,
    requestFactory?: CloudIntegrationsApiRequestFactory,
    responseProcessor?: CloudIntegrationsApiResponseProcessor
  ) {
    this.configuration = configuration;
    this.requestFactory =
      requestFactory || new CloudIntegrationsApiRequestFactory(configuration);
    this.responseProcessor =
      responseProcessor ||
      new CloudIntegrationsApiResponseProcessor(configuration);
  }

  /**
   * Create a cloud integration account.
   * @param param The request object
   */
  public createCloudIntegrationAccount(
    param: CloudIntegrationsApiCreateCloudIntegrationAccountRequest,
    options?: Configuration
  ): Promise<CloudIntegrationAccountResponse> {
    const requestContextPromise =
      this.requestFactory.createCloudIntegrationAccount(
        param.integration,
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.createCloudIntegrationAccount(
            responseContext
          );
        });
    });
  }

  /**
   * Delete a cloud integration account.
   * @param param The request object
   */
  public deleteCloudIntegrationAccount(
    param: CloudIntegrationsApiDeleteCloudIntegrationAccountRequest,
    options?: Configuration
  ): Promise<void> {
    const requestContextPromise =
      this.requestFactory.deleteCloudIntegrationAccount(
        param.integration,
        param.accountId,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.deleteCloudIntegrationAccount(
            responseContext
          );
        });
    });
  }

  /**
   * Get a cloud integration account.
   * @param param The request object
   */
  public getCloudIntegrationAccount(
    param: CloudIntegrationsApiGetCloudIntegrationAccountRequest,
    options?: Configuration
  ): Promise<CloudIntegrationAccountResponse> {
    const requestContextPromise =
      this.requestFactory.getCloudIntegrationAccount(
        param.integration,
        param.accountId,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getCloudIntegrationAccount(
            responseContext
          );
        });
    });
  }

  /**
   * Get the draft-07 JSON schema that drives validation and UI forms for an integration's account settings and secrets.
   * @param param The request object
   */
  public getCloudIntegrationAccountSchema(
    param: CloudIntegrationsApiGetCloudIntegrationAccountSchemaRequest,
    options?: Configuration
  ): Promise<CloudIntegrationSchemaResponse> {
    const requestContextPromise =
      this.requestFactory.getCloudIntegrationAccountSchema(
        param.integration,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.getCloudIntegrationAccountSchema(
            responseContext
          );
        });
    });
  }

  /**
   * List all cloud integration accounts for an integration.
   * @param param The request object
   */
  public listCloudIntegrationAccounts(
    param: CloudIntegrationsApiListCloudIntegrationAccountsRequest,
    options?: Configuration
  ): Promise<CloudIntegrationAccountsResponse> {
    const requestContextPromise =
      this.requestFactory.listCloudIntegrationAccounts(
        param.integration,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.listCloudIntegrationAccounts(
            responseContext
          );
        });
    });
  }

  /**
   * Update a cloud integration account. Only the attributes provided are changed.
   * @param param The request object
   */
  public updateCloudIntegrationAccount(
    param: CloudIntegrationsApiUpdateCloudIntegrationAccountRequest,
    options?: Configuration
  ): Promise<CloudIntegrationAccountResponse> {
    const requestContextPromise =
      this.requestFactory.updateCloudIntegrationAccount(
        param.integration,
        param.accountId,
        param.body,
        options
      );
    return requestContextPromise.then((requestContext) => {
      return this.configuration.httpApi
        .send(requestContext)
        .then((responseContext) => {
          return this.responseProcessor.updateCloudIntegrationAccount(
            responseContext
          );
        });
    });
  }
}

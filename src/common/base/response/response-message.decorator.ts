import { SetMetadata } from "@nestjs/common";

/* Constants */
import { RESPONSE_MESSAGE_KEY } from "./response.constants";

/**
 * 성공 응답의 message를 지정한다.
 * TransformInterceptor가 statusCode와 함께 { success, statusCode, message, data }로 감싼다.
 */
export const ResponseMessage = (message: string) =>
    SetMetadata(RESPONSE_MESSAGE_KEY, message);

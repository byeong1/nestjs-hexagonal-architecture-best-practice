/** @ResponseMessage 메타데이터 키 */
export const RESPONSE_MESSAGE_KEY = "response:message";

/** 성공 응답 문구 */
export const RESPONSE_MESSAGE = {
    FIND_ALL: "목록 조회 성공",
    FIND_ONE: "상세 조회 성공",
    CREATE: "생성 성공",
    UPDATE: "수정 성공",
    DELETE: "삭제 성공",
} as const;

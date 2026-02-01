import { Injectable } from "@nestjs/common";
import { IResponse, IFindAllResponse } from "./base-response.interface";

@Injectable()
export class BaseResponse {
    findAllSuccess<T>(
        data: IFindAllResponse<T>,
    ): IResponse<IFindAllResponse<T>> {
        return {
            success: true,
            statusCode: 200,
            message: "목록 조회 성공",
            data,
        };
    }

    findOneSuccess<T>(data: T): IResponse<T> {
        return {
            success: true,
            statusCode: 200,
            message: "상세 조회 성공",
            data,
        };
    }

    createSuccess<T>(data: T): IResponse<T> {
        return {
            success: true,
            statusCode: 201,
            message: "생성 성공",
            data,
        };
    }

    updateSuccess<T>(data: T): IResponse<T> {
        return {
            success: true,
            statusCode: 200,
            message: "수정 성공",
            data,
        };
    }

    deleteSuccess<T>(data: T): IResponse<T> {
        return {
            success: true,
            statusCode: 200,
            message: "삭제 성공",
            data,
        };
    }
}

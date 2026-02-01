import { ObjectLiteral } from "typeorm";
import {
    IResponse,
    IFindAllResponse,
} from "../response/base-response.interface";
import { BaseResponse } from "../response/base.response";
import {
    BaseFindInboundPort,
    BaseCreateInboundPort,
    BaseUpdateInboundPort,
    BaseDeleteInboundPort,
    IFindAllParams,
    IFindOneParams,
} from "../port/base-inbound.port";

/**
 * Inbound Adapter(Controller) 기본 클래스
 * CRUD 메서드 및 응답 포맷팅 제공
 */
export abstract class BaseInboundAdapter<
    T extends ObjectLiteral,
    TCreateInput = Partial<T>,
    TUpdateInput extends { id: number } = { id: number } & Partial<T>,
> {
    protected abstract readonly findInboundPort: BaseFindInboundPort<T>;
    protected abstract readonly createInboundPort: BaseCreateInboundPort<
        T,
        TCreateInput
    >;
    protected abstract readonly updateInboundPort: BaseUpdateInboundPort<
        T,
        TUpdateInput
    >;
    protected abstract readonly deleteInboundPort: BaseDeleteInboundPort<T>;

    constructor(
        protected readonly response: BaseResponse,
        protected readonly RESPONSE_CODE_PREFIX: string,
    ) {}

    protected async findAll(
        params?: IFindAllParams<T>,
    ): Promise<IResponse<IFindAllResponse<T>>> {
        const result = await this.findInboundPort.findAll(params);
        return this.response.findAllSuccess(result);
    }

    protected async findOne(params: IFindOneParams<T>): Promise<IResponse<T>> {
        const data = await this.findInboundPort.findOne(params);
        return this.response.findOneSuccess(data);
    }

    protected async create(input: TCreateInput): Promise<IResponse<T>> {
        const data = await this.createInboundPort.create(input);
        return this.response.createSuccess(data);
    }

    protected async update(input: TUpdateInput): Promise<IResponse<T>> {
        const data = await this.updateInboundPort.update(input);
        return this.response.updateSuccess(data);
    }

    protected async delete(id: number): Promise<IResponse<T>> {
        const data = await this.deleteInboundPort.delete(id);
        return this.response.deleteSuccess(data);
    }
}

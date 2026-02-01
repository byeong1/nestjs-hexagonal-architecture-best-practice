/* THIRD PARTY */
import { Injectable } from "@nestjs/common";
import { Request, Response, NextFunction } from "express";
/* LOCAL */
import { BaseMiddleware } from "#common/middlewares/base.middleware";

/**
 * Middleware to test the member route
 *
 * @description
 * This middleware is used to test the member route
 */
@Injectable()
export class PostMiddleware extends BaseMiddleware {
    use(req: Request, res: Response, next: NextFunction) {
        next();
    }
}

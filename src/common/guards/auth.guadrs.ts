import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from "@nestjs/common";
import { Request } from "express";

@Injectable()
export class AuthGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest<Request>();
        const token = this.extractTokenForHeader(request);
        if (!token) {
            throw new UnauthorizedException('Unauthorized');
        }
        return true;
    }

    private extractTokenForHeader(request: Request): string | null {
        const [type, token] = request.headers.authorization?.split(' ') || [];
        if (type !== 'Bearer' || !token) {
            return null;
        }

        if (token != 'token') {
            return null;
        }
        
        return token;
    }
}

import { Injectable, CanActivate, ExecutionContext,UnauthorizedException } from "@nestjs/common";
import { ExecutionContextHost } from "@nestjs/core/helpers/execution-context-host";

@Injectable
export class AuthGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
        
        canActivate(context: ExecutionContext):boolean {
            const request = context.swicthToHttp().getRequest<Request>();
            const token = this.extractTokenForHeader(request);
            if(!token){
                throw new UnauthorizedException('Unauthorized');
            }
        }
        return true
    }
    private extractTokenForHeader(request: Request): string | null {
    const [type, token]= request.headers.authorization?.split(' ') || [];
    if (type !== 'Bearer' || !token) {
        return null;
    }
    return token;
}
} 


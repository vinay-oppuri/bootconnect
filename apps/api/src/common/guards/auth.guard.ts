import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';
import { auth } from '@repo/auth/server';

@Injectable()
export class AuthGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();

    try {
      const session = await auth.api.getSession({
        headers: request.headers as unknown as Headers,
      });

      if (!session || !session.user) {
        throw new UnauthorizedException('Invalid or missing session');
      }

      // Attach user to the request so it can be picked up by the @CurrentUser() decorator
      request['user'] = session.user;
      return true;
    } catch {
      throw new UnauthorizedException('Authentication failed');
    }
  }
}

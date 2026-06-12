import { All, Controller, Req, Res } from '@nestjs/common';
import type { Request, Response } from 'express';
import { auth } from '@repo/auth/server';
import { toNodeHandler } from 'better-auth/node';
import type { IncomingMessage, ServerResponse } from 'http';

@Controller('api/auth')
export class AuthController {
  @All('/*')
  async betterAuthHandler(@Req() req: Request, @Res() res: Response) {
    return toNodeHandler(auth)(
      req as unknown as IncomingMessage,
      res as unknown as ServerResponse,
    );
  }
}

import { Request, Response } from 'express';
import { AuthenticateUserService } from '../services/AuthenticateUserService';

class AuthenticateUserController {
  async handle(request: Request, response: Response) {
    // Defesa em profundidade: o code termina no primeiro '&' (o GitHub anexa
    // parâmetros como &iss=... ao redirect, RFC 9207).
    const code = typeof request.body?.code === 'string'
      ? request.body.code.split('&')[0]
      : request.body?.code;

    const service = new AuthenticateUserService();

    try {
      const result = await service.execute(code);
      return response.json(result);
    } catch (error) {
      return response.json({ error: error.message });
    }
    
  }
}

export { AuthenticateUserController }

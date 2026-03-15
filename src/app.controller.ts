import { Controller, Get, Req } from '@nestjs/common';
import { AppService } from './app.service';
import express from 'express';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get()
  getHello(@Req() req: express.Request) {
    return req['customerData'] = {
      time: new Date(),
      userAgent: req.headers['user-agent'],
      ip: req.ip,
      method: req.method,
      url: req.url,
      headers: req.headers,
    }
  }
}

import { Controller, Get, Post, Body } from '@nestjs/common';
import { ContactService } from './contact.service';

@Controller('contact')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Get()
  getAll() {
    return this.contactService.findAll();
  }

  @Post()
  create(@Body() body: { name: string; email: string; message: string }) {
    return this.contactService.create(body);
  }
}
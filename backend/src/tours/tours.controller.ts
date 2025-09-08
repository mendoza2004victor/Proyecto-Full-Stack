import { Controller, Post, Get, Patch, Delete, Body, Param } from '@nestjs/common';
import { ToursService } from './tours.service';

@Controller('tours')
export class ToursController {
  constructor(private svc: ToursService) {}

  @Post() create(@Body() body) { return this.svc.create(body); }
  @Get() findAll() { return this.svc.findAll(); }
  @Patch(':id') update(@Param('id') id: string, @Body() body) { return this.svc.update(+id, body); }
  @Delete(':id') remove(@Param('id') id: string) { return this.svc.remove(+id); }
}

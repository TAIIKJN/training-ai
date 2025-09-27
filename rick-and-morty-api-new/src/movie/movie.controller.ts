import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { MovieDto } from './dto/movie.dto';
import { MovieService } from './movie.service';
import { ApiQuery } from '@nestjs/swagger';

@Controller('movie')
export class MovieController {
  constructor(private movieService: MovieService) {}
  @Get()
  @ApiQuery({ name: 'limit', required: true })
  @ApiQuery({ name: 'page', required: true })
  @ApiQuery({ name: 'search', required: false })
  findAll(
    @Query('limit') limit: number,
    @Query('page') page: number,
    @Query('search') search: string,
  ) {
    return this.movieService.findAll(+limit, +page, search);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.movieService.findOne(id);
  }

  @Post()
  create(@Body() body: MovieDto) {
    return this.movieService.create(body);
  }

  @Patch(':id')
  update(@Body() body: MovieDto, @Param('id') id: string) {
    return this.movieService.update(body, id);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.movieService.delete(id);
  }
}

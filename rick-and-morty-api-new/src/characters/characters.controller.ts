import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { CharactersService } from './characters.service';
import { CharacterDto } from './dto/characters.dto';
import { ApiQuery } from '@nestjs/swagger';

@Controller('characters')
export class CharactersController {
  constructor(private charactersService: CharactersService) {}
  @Get()
  @ApiQuery({ name: 'limit', required: true })
  @ApiQuery({ name: 'page', required: true })
  @ApiQuery({ name: 'search', required: false })
  findAll(
    @Query('limit') limit: number,
    @Query('page') page: number,
    @Query('search') search: string,
  ) {
    return this.charactersService.findAll(+limit, +page, search);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.charactersService.findOne(id);
  }

  @Post()
  create(@Body() characterDto: CharacterDto) {
    return this.charactersService.create(characterDto);
  }

  @Put(':id')
  update(@Body() characterDto: CharacterDto, @Param('id') id: string) {
    return this.charactersService.update(characterDto, id);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.charactersService.delete(id);
  }
}

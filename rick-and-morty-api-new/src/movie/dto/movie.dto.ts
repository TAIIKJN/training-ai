import { ApiProperty } from '@nestjs/swagger';

export class MovieDto {
  @ApiProperty()
  nameTh: string;

  @ApiProperty()
  nameEn: string;
}

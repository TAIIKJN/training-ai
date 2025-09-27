import { ApiProperty } from '@nestjs/swagger';

export class CharacterDto {
  @ApiProperty()
  name: string;

  @ApiProperty()
  status: string;

  @ApiProperty()
  species: string;

  @ApiProperty()
  gender: string;

  @ApiProperty()
  LastLocation: string;

  @ApiProperty()
  image: string;
}

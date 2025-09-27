import { Injectable } from '@nestjs/common';
import { MovieDto } from './dto/movie.dto';
import { PrismaService } from 'src/prisma.service';
import { Prisma } from 'generated/prisma';

@Injectable()
export class MovieService {
  constructor(private prisma: PrismaService) {}

  async findAll(limit: number, page: number, search?: string) {
    const where: Prisma.MovieWhereInput = { isDeleted: false };
    if (search) {
      where['OR'].push({ nameTh: { contains: search } });
      where['OR'].push({ nameEn: { contains: search } });
    }

    const [result, total] = await this.prisma.$transaction([
      this.prisma.movie.findMany({
        where,
        take: limit,
        skip: (page - 1) * limit,
      }),
      this.prisma.movie.count({ where }),
    ]);
    return {
      total,
      result,
    };
  }

  async findOne(id: string) {
    return this.prisma.movie.findUnique({
      where: {
        id: id,
        isDeleted: false,
      },
    });
  }

  async create(body: MovieDto) {
    return this.prisma.$transaction(async (tx) => {
      return await tx.movie.create({
        data: body,
      });
    });
  }

  async update(body: any, id: string) {
    return this.prisma.$transaction(async (tx) => {
      const result = await tx.movie.findUnique({
        where: {
          id: id,
          isDeleted: false,
        },
      });

      if (!result) {
        throw 'Movie not Exists';
      }

      return await tx.movie.update({
        where: {
          id: result.id,
          isDeleted: false,
        },
        data: body,
      });
    });
  }

  async delete(id: string) {
    return this.prisma.$transaction(async (tx) => {
      const result = await tx.movie.findUnique({
        where: {
          id: id,
          isDeleted: false,
        },
      });

      if (!result) {
        throw 'Movie no Exists';
      }

      return await tx.movie.update({
        where: {
          id: result.id,
          isDeleted: false,
        },
        data: {
          isDeleted: true,
        },
      });
    });
  }
}

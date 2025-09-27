import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { Prisma } from 'generated/prisma';

@Injectable()
export class CharactersService {
  constructor(private prisma: PrismaService) {}

  async findAll(limit: number, page: number, search?: string) {
    const where: Prisma.UserWhereInput = { isDeleted: false };
    if (search) {
      where['OR'].push(
        { name: { contains: search } },
        { species: { contains: search } },
        { LastLocation: { contains: search } },
      );
    }

    const [result, total] = await this.prisma.$transaction([
      this.prisma.user.findMany({
        where,
        orderBy: { createdAt: 'asc' },
        take: limit,
        skip: (page - 1) * limit,
      }),
      this.prisma.user.count({ where }),
    ]);
    return {
      total,
      result,
    };
  }

  async findOne(id: string) {
    return this.prisma.user.findUnique({
      where: {
        id: id,
        isDeleted: false,
      },
    });
  }

  async create(character: any) {
    return this.prisma.$transaction(async (tx) => {
      await tx.user.create({
        data: character,
      });
    });
  }

  async update(character: any, id: string) {
    return this.prisma.$transaction(async (tx) => {
      const user = await tx.user.findUnique({
        where: {
          id: id,
          isDeleted: false,
        },
      });

      if (!user) throw 'user not exists';

      return tx.user.update({
        where: {
          id: user.id,
        },
        data: character,
      });
    });
  }

  async delete(id: string) {
    return this.prisma.$transaction(async (tx) => {
      const result = await tx.user.findUnique({
        where: {
          id: id,
          isDeleted: false,
        },
      });

      if (!result) throw 'user no exists';

      return tx.user.update({
        where: {
          id: result.id,
        },
        data: {
          isDeleted: true,
        },
      });
    });
  }
}

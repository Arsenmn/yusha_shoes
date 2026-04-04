import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
import { slugify } from '../common/utils/slugify.util';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

type CategoryWithParent = Prisma.CategoryGetPayload<{
  include: {
    parent: {
      select: {
        id: true;
        name: true;
        slug: true;
        imageUrl: true;
        parentId: true;
      };
    };
  };
}>;

@Injectable()
export class CategoriesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateCategoryDto) {
    if (dto.parentId) {
      await this.ensureCategoryExists(dto.parentId);
    }

    try {
      const category = await this.prisma.category.create({
        data: {
          name: dto.name,
          slug: slugify(dto.name),
          imageUrl: dto.imageUrl,
          parentId: dto.parentId ?? null,
        },
        include: {
          parent: {
            select: {
              id: true,
              name: true,
              slug: true,
              imageUrl: true,
              parentId: true,
            },
          },
        },
      });

      return this.serializeCategory(category);
    } catch (error) {
      this.handleKnownError(error);
    }
  }

  async findAll() {
    const categories = await this.prisma.category.findMany({
      include: {
        parent: {
          select: {
            id: true,
            name: true,
            slug: true,
            imageUrl: true,
            parentId: true,
          },
        },
      },
      orderBy: [{ parentId: 'asc' }, { name: 'asc' }],
    });

    return categories.map((category) => this.serializeCategory(category));
  }

  async findOne(id: number) {
    const category = await this.prisma.category.findUnique({
      where: { id },
      include: {
        parent: {
          select: {
            id: true,
            name: true,
            slug: true,
            imageUrl: true,
            parentId: true,
          },
        },
      },
    });

    if (!category) {
      throw new NotFoundException('Category not found');
    }

    return this.serializeCategory(category);
  }

  async update(id: number, dto: UpdateCategoryDto) {
    await this.findOne(id);

    if (dto.parentId !== undefined) {
      await this.validateParentUpdate(id, dto.parentId ?? null);
    }

    try {
      const category = await this.prisma.category.update({
        where: { id },
        data: {
          name: dto.name,
          slug: dto.name ? slugify(dto.name) : undefined,
          imageUrl: dto.imageUrl,
          parentId:
            dto.parentId === undefined ? undefined : dto.parentId ?? null,
        },
        include: {
          parent: {
            select: {
              id: true,
              name: true,
              slug: true,
              imageUrl: true,
              parentId: true,
            },
          },
        },
      });

      return this.serializeCategory(category);
    } catch (error) {
      this.handleKnownError(error);
    }
  }

  async remove(id: number) {
    await this.findOne(id);

    const childCategoriesCount = await this.prisma.category.count({
      where: { parentId: id },
    });

    if (childCategoriesCount > 0) {
      throw new ConflictException(
        'Cannot delete category with existing subcategories',
      );
    }

    const productsCount = await this.prisma.product.count({
      where: { categoryId: id },
    });

    if (productsCount > 0) {
      throw new ConflictException(
        'Cannot delete category with existing products',
      );
    }

    await this.prisma.category.delete({
      where: { id },
    });

    return {
      success: true,
    };
  }

  private serializeCategory(category: CategoryWithParent) {
    return {
      ...category,
      parent: category.parent ?? undefined,
    };
  }

  private async ensureCategoryExists(categoryId: number) {
    const category = await this.prisma.category.findUnique({
      where: { id: categoryId },
    });

    if (!category) {
      throw new NotFoundException('Category not found');
    }
  }

  private async validateParentUpdate(
    categoryId: number,
    parentId: number | null,
  ) {
    if (parentId === null) {
      return;
    }

    if (parentId === categoryId) {
      throw new ConflictException('Category cannot be its own parent');
    }

    await this.ensureCategoryExists(parentId);

    const descendants = await this.getDescendantIds(categoryId);

    if (descendants.includes(parentId)) {
      throw new ConflictException(
        'Category cannot be moved into one of its own subcategories',
      );
    }
  }

  private async getDescendantIds(categoryId: number) {
    const categories = await this.prisma.category.findMany({
      select: {
        id: true,
        parentId: true,
      },
    });
    const descendants: number[] = [];
    const queue = [categoryId];

    while (queue.length > 0) {
      const currentId = queue.shift();

      if (currentId === undefined) {
        continue;
      }

      categories.forEach((category) => {
        if (category.parentId === currentId) {
          descendants.push(category.id);
          queue.push(category.id);
        }
      });
    }

    return descendants;
  }

  private handleKnownError(error: unknown): never {
    if (
      error instanceof PrismaClientKnownRequestError &&
      error.code === 'P2002'
    ) {
      throw new ConflictException('Category with this slug already exists');
    }

    throw error;
  }
}

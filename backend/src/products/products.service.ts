import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
import { slugify } from '../common/utils/slugify.util';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { FindProductsQueryDto } from './dto/find-products-query.dto';
import { UpdateProductDto } from './dto/update-product.dto';

type ProductWithCategory = Prisma.ProductGetPayload<{
  include: {
    category: {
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
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateProductDto) {
    await this.ensureCategoryExists(dto.categoryId);
    this.validateDiscount(dto.price, dto.oldPrice);

    try {
      const product = await this.prisma.product.create({
        data: {
          name: dto.name,
          slug: slugify(dto.name),
          description: dto.description,
          price: dto.price,
          oldPrice: dto.oldPrice,
          imageUrl: dto.imageUrl,
          categoryId: dto.categoryId,
          isActive: dto.isActive ?? true,
        },
        include: {
          category: {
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

      return this.serializeProduct(product);
    } catch (error) {
      this.handleKnownError(error);
    }
  }

  async findAll(query: FindProductsQueryDto, includeInactive = false) {
    const categoryIds = query.categoryId
      ? await this.getCategoryFilterIds(query.categoryId)
      : undefined;

    const products = await this.prisma.product.findMany({
      where: {
        ...(categoryIds ? { categoryId: { in: categoryIds } } : {}),
        ...(includeInactive ? {} : { isActive: true }),
      },
      include: {
        category: {
          select: {
            id: true,
            name: true,
            slug: true,
            imageUrl: true,
            parentId: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return products.map((product) => this.serializeProduct(product));
  }

  async findOne(id: number, includeInactive = false) {
    const product = await this.prisma.product.findFirst({
      where: {
        id,
        ...(includeInactive ? {} : { isActive: true }),
      },
      include: {
        category: {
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

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return this.serializeProduct(product);
  }

  async update(id: number, dto: UpdateProductDto) {
    const existingProduct = await this.findOne(id, true);

    if (dto.categoryId) {
      await this.ensureCategoryExists(dto.categoryId);
    }

    this.validateDiscount(dto.price ?? existingProduct.price, dto.oldPrice);

    try {
      const product = await this.prisma.product.update({
        where: { id },
        data: {
          name: dto.name,
          slug: dto.name ? slugify(dto.name) : undefined,
          description: dto.description,
          price: dto.price,
          oldPrice: dto.oldPrice,
          imageUrl: dto.imageUrl,
          categoryId: dto.categoryId,
          isActive: dto.isActive,
        },
        include: {
          category: {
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

      return this.serializeProduct(product);
    } catch (error) {
      this.handleKnownError(error);
    }
  }

  async remove(id: number) {
    await this.findOne(id, true);

    await this.prisma.product.delete({
      where: { id },
    });

    return {
      success: true,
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

  private async getCategoryFilterIds(categoryId: number) {
    await this.ensureCategoryExists(categoryId);

    const categories = await this.prisma.category.findMany({
      select: {
        id: true,
        parentId: true,
      },
    });
    const collectedIds = [categoryId];
    const queue = [categoryId];

    while (queue.length > 0) {
      const currentId = queue.shift();

      if (currentId === undefined) {
        continue;
      }

      categories.forEach((category) => {
        if (category.parentId === currentId) {
          collectedIds.push(category.id);
          queue.push(category.id);
        }
      });
    }

    return collectedIds;
  }

  private serializeProduct(product: ProductWithCategory) {
    return {
      ...product,
      price: Number(product.price),
      oldPrice: product.oldPrice !== null ? Number(product.oldPrice) : null,
    };
  }

  private validateDiscount(price: number, oldPrice?: number | null) {
    if (oldPrice === undefined || oldPrice === null) {
      return;
    }

    if (oldPrice <= price) {
      throw new BadRequestException(
        'Discount price must be lower than the original price',
      );
    }
  }

  private handleKnownError(error: unknown): never {
    if (
      error instanceof PrismaClientKnownRequestError &&
      error.code === 'P2002'
    ) {
      throw new ConflictException('Product with this slug already exists');
    }

    throw error;
  }
}

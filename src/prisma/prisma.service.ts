import 'dotenv/config';
import postgres from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';
import type { Contract } from './contract.js';
import contractJson from './contract.json' with { type: 'json' };

import { ConfigService } from '@nestjs/config';
import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';

const contract = contractFromJson<Contract>(contractJson);

export type PrismaDb = ReturnType<typeof postgres<typeof contract>>;

type MeybeLifecycleDb = {
  $connect?: () => Promise<void>;
  $disconnect?: () => Promise<void>;
};

@Injectable()
export class PrismaService implements OnModuleInit, OnModuleDestroy {
  public readonly db: PrismaDb;
  constructor(private readonly configService: ConfigService) {
    this.db = postgres<typeof contract>({
      contract,
      url: this.configService.getOrThrow<string>('DATABASE_URL'),
    });
  }

  async onModuleInit(): Promise<void> {
    const db = this.db as MeybeLifecycleDb;
    await db.$connect?.();
  }

  async onModuleDestroy(): Promise<void> {
    const db = this.db as MeybeLifecycleDb;
    await db.$disconnect?.();
  }
}

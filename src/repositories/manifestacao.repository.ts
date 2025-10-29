import { prisma } from "../prisma.js"
import type { IManifestacao } from "../entities/IManifestacao.js"
import { PrismaClient } from "@prisma/client";

export class ManifestacaoRepository {
    private db: PrismaClient;

    constructor() {
        this.db = prisma;
    }

    async listar(limit = 50, offset = 0, id:Number): Promise<IManifestacao[]> {
        const rows = await this.db.$queryRaw<IManifestacao[]>`
          SELECT id_escola, id_manifestacao, descricao, data_cadastro
          FROM public.manifestacao
          WHERE id_escola = ${id}
          ORDER BY id_manifestacao
          LIMIT ${limit} OFFSET ${offset};
        `
        return rows
    }

    async cadastrar(data: Partial<IManifestacao>): Promise<void> {
        await this.db.$executeRaw`
          INSERT INTO public.manifestacao
            (descricao, id_escola, data_cadastro)
          VALUES
            (${data.descricao}, ${data.id_escola}, NOW());
        `
    }

    async atualizar(data: Partial<IManifestacao>): Promise<void> {
        await this.db.$queryRaw<IManifestacao[]>`
          UPDATE public.manifestacao
          SET
            descricao = COALESCE(${data.descricao}, descricao),
            id_escola = COALESCE(${data.id_escola}, id_escola)
          WHERE id_manifestacao = ${data.id_manifestacao}
        `
    }

    async deletar(id:Number): Promise<void> {
        await this.db.$executeRaw`
          DELETE FROM public.manifestacao
          WHERE id_manifestacao = ${id};
        `
    }
}

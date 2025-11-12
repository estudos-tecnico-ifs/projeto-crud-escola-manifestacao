import { prisma } from "../prisma.js"
import type { IManifestacao } from "../entities/IManifestacao.js"
import { PrismaClient } from "@prisma/client";

export class ManifestacaoRepository 
{
    private db: PrismaClient;

    constructor() 
    {
        this.db = prisma;
    }

    
        async listar(limit = 50, offset = 0): Promise<IManifestacao[]> 
        {
            console.log("---------------listando manifestacoes -----------------");

            const rows = await this.db.$queryRaw<IManifestacao[]>
            `
                SELECT 
                    m.id_manifestacao,
                    m.descricao,
                    m.id_escola,
                    m.data_cadastro,
                    e.nome AS escola_nome,
                    e.bairro
                FROM 
                    manifestacao m
                INNER JOIN 
                    escola e ON m.id_escola = e.id_escola
                LIMIT ${limit} OFFSET ${offset};
            `
            return rows

        }
    

    async cadastrar(data: Partial<IManifestacao>): Promise<void> 
    {
       console.log("---------------cadastrando manifestacao -----------------");

        await this.db.$queryRaw`
             INSERT INTO manifestacao (descricao, id_escola, data_cadastro)
             VALUES (${data.descricao}, ${data.id_escola}, NOW());
         `
        
    }

    async deletar(id:Number): Promise<void> 
    {
        console.log("---------------deletando manifestacao -----------------");

        await this.db.$queryRaw`
            DELETE FROM manifestacao
            WHERE id_manifestacao = ${id};
        `
    }
}

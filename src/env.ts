import { port, str } from "envalid";
import { defineEnv } from "./libs/nestjs-config/env.js";
import path from "path";

export const env = defineEnv(
    {
        PORT: port({ default: 4000 }),
        APP_HOST: str({ default: "localhost" }),
        APP_PREFIX: str({ default: "/api" }),
        APP_TITLE: str({ default: "Streaming RAG" }),
        /* 
            SWAGGER
        */
        SWAGGER_PATH: str({ default: '/docs ' }),
        SWAGGER_DESCRIPTION: str({ default: "Streaming RAG" }),
        SWAGGER_VERSION: str({ default: "1.0" }),
        SWAGGER_TAG: str({ default: "Streaming RAG" }),
    },
    {
        root: path.join(process.cwd(), 'env')
    }
)
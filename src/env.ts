import { num, port, str } from "envalid";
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
        SWAGGER_PATH: str({ default: '/docs' }),
        SWAGGER_DESCRIPTION: str({ default: "Streaming RAG" }),
        SWAGGER_VERSION: str({ default: "1.0" }),

        /*
            DATABASe
        */
        DB_URL: str({ default: "postgresql://postgres:password@localhost:5432/mydb" }),
        DB_MAX_CONN: num({ default: 20 }),
        DB_IDLE_TIMEOUT: num({ default: 30000 }),
        DB_CONN_TIMEOUT: num({ default: 2000 }),

        /*
            OBSERVE
        */
        OBSERVE_APP_KEY: str({ default: "YOUR_APP_KEY" }),
        OBSERVE_APP_SECRET: str({ default: "YOUR_APP_SECRET" })
    },
    {
        root: path.join(process.cwd(), 'env')
    }
)
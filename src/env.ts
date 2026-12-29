import { makeValidator, num, port, str } from "envalid";
import { defineEnv } from "./libs/nestjs-config/env.js";
import path from "path";

// Durations like "15m", "1h", "7d"
const duration = makeValidator<`${number}${"ms" | "s" | "m" | "h" | "d" | "w"}`>((input) => {
    if (!/^\d+(ms|s|m|h|d|w)$/.test(input)) throw new Error("Expected a duration like 15m, 1h or 7d");
    return input as `${number}${"ms" | "s" | "m" | "h" | "d" | "w"}`;
});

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
            AUTH
        */
        // HS256 needs at least 32 bytes: openssl rand -base64 32
        JWT_SECRET: str({ devDefault: "dev-only-secret-change-me-0123456789abcdef" }),
        JWT_TTL: duration({ default: "1h" }),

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
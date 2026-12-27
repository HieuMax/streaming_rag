import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger"
import { env } from "./env.js"
import { INestApplication } from "@nestjs/common";

export const buildSwagger = async (app: INestApplication) => {

    const option = new DocumentBuilder()
        .setTitle(env.APP_TITLE)
        .setDescription(env.SWAGGER_DESCRIPTION)
        .setVersion(env.SWAGGER_VERSION)
        .addBearerAuth({ type: 'apiKey', in: 'header', name: 'Authorization' })
        .build()

    const document = () => SwaggerModule.createDocument(app, option)

    SwaggerModule.setup(env.SWAGGER_PATH, app, document)
}
import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import { env } from './env.js';
import { Logger, ValidationPipe } from '@nestjs/common';
import { buildSwagger } from './swagger.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });

  app.setGlobalPrefix(env.APP_PREFIX)
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }))
  app.enableShutdownHooks();
  if (env.SWAGGER_PATH) {
    await buildSwagger(app)
  }

  await app.listen(env.PORT, env.APP_HOST);

  const url = await app.getUrl()
  console.log(url)
  Logger.debug(`Server is running on: ${url}${env.APP_PREFIX}`, "Server")
  if (env.SWAGGER_PATH) {
    Logger.debug(`Swagger is running on: ${url}${env.SWAGGER_PATH}`, "Server")
  }

}
bootstrap();

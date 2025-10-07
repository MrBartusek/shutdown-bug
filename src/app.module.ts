import {
  BeforeApplicationShutdown,
  Module,
  OnApplicationShutdown,
  OnModuleDestroy,
} from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule
  implements OnApplicationShutdown, OnModuleDestroy, BeforeApplicationShutdown
{
  async onModuleDestroy() {
    console.log(`onModuleDestroy - started`);
    await new Promise((res) => setTimeout(res, 1000));
    console.log(`onModuleDestroy - finished`);
  }

  async beforeApplicationShutdown(signal?: string) {
    console.log(`beforeApplicationShutdown - started (${signal})`);
    await new Promise((res) => setTimeout(res, 1000));
    console.log(`beforeApplicationShutdown - finished`);
  }

  async onApplicationShutdown(signal?: string) {
    console.log(`onApplicationShutdown - started (${signal})`);
    await new Promise((res) => setTimeout(res, 1000));
    console.log(`onApplicationShutdown - finished`);
  }
}

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ormconfig } from './config/ormconfig';
import { ProductsModule } from './products/products.module';
import { OrdersModule } from './orders/orders.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { AuthModule } from './auth/auth.module';
import { ContactModule } from './contact/contact.module';


@Module({
    imports: [
        TypeOrmModule.forRoot(ormconfig),
        ServeStaticModule.forRoot({ // ให้เสิร์ฟรูปในโฟลเดอร์ uploads
            rootPath: join(__dirname, 'uploads'),
            serveRoot: '/uploads',
        }),
        ProductsModule,
        OrdersModule,
        AuthModule,
        ContactModule
    ],
})
export class AppModule { }
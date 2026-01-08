import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity'; 

@Injectable()
export class ProductsService {
  //macking data "comping Products"10 items
private products: Product[] = [ 
   { id: 1, name: 'Smart Watch FitPro', price: 1290, description: 'Fitness smart watch with heart rate tracking and step counter' },
{ id: 2, name: 'AirBeat Wireless Earbuds', price: 1590, description: 'Wireless earbuds with clear sound and long battery life' },
{ id: 3, name: 'Mechanical Keyboard X', price: 2490, description: 'High quality mechanical keyboard for gaming and work' },
{ id: 4, name: 'SpeedFire Gaming Mouse', price: 990, description: 'High DPI gaming mouse with precise control' },
{ id: 5, name: 'BassBoost Bluetooth Speaker', price: 1890, description: 'Portable bluetooth speaker with deep bass sound' },
{ id: 6, name: 'Power Bank 20000mAh', price: 1299, description: 'High capacity power bank with fast charging support' },
{ id: 7, name: '24-inch Full HD Monitor', price: 4590, description: 'Full HD monitor suitable for work and gaming' },
{ id: 8, name: 'HD Pro Webcam', price: 1190, description: 'HD webcam for online meetings and streaming' },
{ id: 9, name: 'ComfortSeat Gaming Chair', price: 5990, description: 'Ergonomic gaming chair with adjustable design' },
{ id: 10, name: 'Multipurpose Work Desk', price: 3490, description: 'Strong and minimal design work desk for home and office' },

  
  ]; 
  
  create(createProductDto: CreateProductDto) { 

    const newId = this.products.length > 0 ? Math.max(...this.products.map(p => p.id)) + 1 : 1; 

     

    const newProduct: Product = { 

      id: newId, 

      ...createProductDto, // นำข้อมูลจาก DTO (name, price, description) มาใส่เลย 

      description: createProductDto.description || '', 

    }; 

 

    this.products.push(newProduct); 

    return newProduct; 

  } 

 

  findAll() { 

    return this.products; 

  } 

 

  findOne(id: number) { 

    return this.products.find(product => product.id === id); 

  } 

 

  update(id: number, updateProductDto: UpdateProductDto) { 

    const productIndex = this.products.findIndex(product => product.id === id); 

    if (productIndex !== -1) { 

      const updatedProduct = { 

        ...this.products[productIndex], 

        ...updateProductDto, 

      }; 

      this.products[productIndex] = updatedProduct; 

      return updatedProduct; 

    } 

    return null; 

  } 

 

  remove(id: number) { 

    const productIndex = this.products.findIndex(product => product.id === id); 

    if (productIndex !== -1) { 

      this.products.splice(productIndex, 1); 

      return { deleted: true }; 

    } 

    return { deleted: false }; 

 

  } 
}








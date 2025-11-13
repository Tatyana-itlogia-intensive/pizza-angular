import { Injectable } from '@angular/core';

import {HttpClient, HttpHeaders, HttpParams} from "@angular/common/http";
import {map, Observable, retry, tap} from "rxjs";
import {ProductType} from "../../../types/product.type";
import {environment} from "../../../environments/environment";

@Injectable({
  providedIn: 'root'
})
export class ProductService {
//   private products: ProductType[] = [
//     {
//       id: 1,
//       image: 'p1.png',
//       title: 'Мясная Делюкс',
//       description: 'Пепперони, лук, бекон, томатная паста, колбаски, перец, грибы, соус чили, ананасы',
//       datetime: '2022-12-31 01:00:00'
//     },
// {
//   id: 2,
//   image: '',
//   title: 'Морская Премиум',
//   description: 'Перец, сыр, креветки, кальмары, мидии, лосось',
//   datetime: '2022-10-15 15:00:00'
// },
// {
//   id: 3,
//     image: 'p3.png',
//   title: 'Бекон и Сосиски',
//   description: 'Бекон, сыр, сосиски, ананас, томатная паста',
//   datetime: '2022-01-31 00:00:00'
// },
// {
//   id: 4,
//     image: 'p4.png',
//   title: 'Куриная Делюкс',
//   description: 'Курица, ананас, сыр Пепперони, соус для пиццы, томатная паста',
//   datetime: '2022-10-31 24:00:00'
// },
// {
//   id: 5,
//     image: 'p5.png',
//   title: 'Барбекю Премиум',
//   description: 'Свинина BBQ, соус Барбкею, сыр, курица, соус для пиццы, соус чили',
//   datetime: '2022-12-31 24:00:00'
// },
// {
//   id: 6,
//     image: 'p6.png',
//   title: 'Пепперони Дабл',
//   description: 'Пепперони, сыр, колбаса 2 видов: обжаренная и вареная',
//   datetime: '2022-12-31 15:00:00'
// },
// {
//   id: 7,
//     image: 'p7.png',
//   title: 'Куриное трио',
//   description: 'Жареная курица, Тушеная курица, Куриные наггетсы, перец, сыр, грибы, соус для пиццы',
//   datetime: '2022-12-31 15:00:00'
// },
// {
//   id: 8,
//     image: 'p8.png',
//   title: 'Сырная',
//   description: 'Сыр Джюгас, Сыр с плесенью, Сыр Моцарелла, Сыр секретный',
//   datetime: '2022-12-31 15:00:00'
// }
// ]

  private products: ProductType[] = [];
  constructor(private http: HttpClient) { }

  getProducts(): Observable<ProductType[]> {
    //ajax

    // let params = new HttpParams();
    // params = params.set("extraField", "1");

    // return this.http.get<{data: ProductType[]}>('https://testologia.ru/pizzas?extraField=1', {
    // return this.http.get<{data: ProductType[]}>('https://testologia.ru/pizzas', {
    // return this.http.get<ProductType[]>('https://testologia.ru/pizzas'
    return this.http.get<ProductType[]>(environment.apiURL + 'pizzas'
      // , {
      // observe: 'response',
      // responseType: "json",
      // headers: new HttpHeaders({'Authorization': 'auth-token'}),
      // params: params
    // }
    )
      // .pipe(
        // tap(result => console.log(result)),
        // map((result) => (result.body!.data))
        // map((result) => (result.body? result.body.data : []))
        // map((result) => (result.data))
      // );
  }
  getProduct(id: number): Observable<ProductType> {
    //ajax

    return this.http.get<ProductType>(environment.apiURL + `pizzas?id=${id}`)

    // return this.products.find(item => (item.id === id));
  }

  createOrder(data: {product:string, address:string, phone:string}) {
    return this.http.post<{ success: boolean, message?: string}>(environment.apiURL + `order-pizza`, data)
  }

}

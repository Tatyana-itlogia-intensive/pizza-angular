import {Component, OnDestroy, OnInit} from '@angular/core';

import {Router} from "@angular/router";
import {HttpClient} from "@angular/common/http";
import {catchError, map, of, retry, Subscription, tap} from "rxjs";
import {ProductType} from "../../../../types/product.type";
import {ProductService} from "../../../shared/services/product.service";
import {CartService} from "../../../shared/services/cart.service";

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit, OnDestroy {

  public products: ProductType[] = [];

  private subscription: Subscription | null = null;

  loading: boolean = false;

  constructor(private productService: ProductService,
              private cartService: CartService,
              private router: Router,
              private http: HttpClient
  ) { }

  ngOnInit(): void {
    this.loading = true;

    // this.products = this.productService.getProducts();

    // this.http.get<{data: ProductType[]}>('http://testologiaa.site/pizzas?extraField=1')
    this.subscription = this.productService.getProducts()
      // .pipe(
      //   tap((result) => {
      //     console.log(result);
      //   }),
      //   map((result) => result.data),
      //   catchError(error => {
      //     // throw new Error('omg')
      //     return of([]);
      //   }),
      //   retry(3)
      // )
      .pipe(
        tap( () => {
          this.loading = false;
         })
       )
      .subscribe(
        {
          next:(data) => {
            // this.loading = false;
            this.products = data;
            console.log('next');
          },
          error: (error) => {
            // this.loading = false;
            console.log(error);
            this.router.navigate(['/']);
          }
        })


  }

  ngOnDestroy() {
    this.subscription?.unsubscribe();
  }

  // public addToCart(title: string): void {
  //   this.cartService.product = title;
  //   // this.router.navigate(['/order']);
  //   // this.router.navigate(['/order', {product: title}]);
  //   this.router.navigate(['/order'], {queryParams: {product: title}});
  // }
}

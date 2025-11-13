import {Component, OnDestroy, OnInit} from '@angular/core';

import {ActivatedRoute} from "@angular/router";
import {Subscription} from "rxjs";
import {CartService} from "../../shared/services/cart.service";
import {ProductService} from "../../shared/services/product.service";


@Component({
  selector: 'app-order',
  templateUrl: './order.component.html',
  styleUrls: ['./order.component.css']
})
export class OrderComponent implements OnInit, OnDestroy {
  public formValues = {
    productTitle: '',
    address: '',
    phone: '',
  }
  constructor(private cartService: CartService,
              private activateRoute: ActivatedRoute,
              private productService: ProductService) { }

  private subscription: Subscription | null = null;
  private subscriptionOrder: Subscription | null = null;

  ngOnInit(): void {
    // if (this.cartService.product) {
    //   this.formValues.productTitle = this.cartService.product;
    // }

    this.subscription = this.activateRoute.queryParams.subscribe((params) => {
      if (params['product']) {
        this.formValues.productTitle = params['product'];
      }
    })

    // const productParam = this.activateRoute.snapshot.queryParamMap.get('product');
    // if (productParam) {
    //   this.formValues.productTitle = productParam;
    // }
  }

  // test() {
  //   this.subscription?.unsubscribe();
  // }

  public createOrder() {
    if (!this.formValues.productTitle) {
      alert("Заполните пиццу");
      return;
    }
    if (!this.formValues.address) {
      alert("Заполните адрес");
      return;
    }
    if (!this.formValues.phone) {
      alert("Заполните номер телефона");
      return;
    }
    //ajax

    this.subscriptionOrder = this.productService.createOrder({
      product: this.formValues.productTitle,
      address: this.formValues.address,
      phone: this.formValues.phone
    })
      .subscribe(
        {
          next: (response) => {
            if (response.success && !response.message) {
              alert("Cпасибо за заказ");

              this.formValues = {
                productTitle: '',
                address: '',
                phone: '',
              }
            }
          },
          error: (error) => {
            alert('Ошибка!')
            console.log(error);
          }
        })
  }
  ngOnDestroy() {
    this.subscription?.unsubscribe();
    this.subscriptionOrder?.unsubscribe();
  }
}

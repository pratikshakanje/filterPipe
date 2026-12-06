import { Component, OnInit } from '@angular/core';
import { Iprod } from 'src/app/model/prodInterface';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit {

  searchProduct: string = '';
  searchCategory: string = '';

  constructor() { }

  ngOnInit(): void {
  }

  prodArr: Iprod[] = [
    {
      id: 1,
      productName: 'Face Wash',
      brand: 'Mamaearth',
      category: 'Skincare',
      price: 299,
      image: 'https://images.apollo247.in/pub/media/catalog/product/m/a/mam0407_1.jpg?tr=q-80'
    },
    {
      id: 2,
      productName: 'Lipstick',
      brand: 'Maybelline',
      category: 'Makeup',
      price: 499,
      image: 'https://cdn.sparkjop.no/media/catalog/product/cache/5b9902ffbb013ef3bcbca3b59effb809/9/1/918197_918197_133_5.jpg'
    },
    {
      id: 3,
      productName: 'Sunscreen',
      brand: 'Lakme',
      category: 'Skincare',
      price: 399,
      image: 'https://www.lakmeindia.com/cdn/shop/files/12903_S1-8909106026452_800x.jpg?v=1738655082'
    },
    {
      id: 4,
      productName: 'Foundation',
      brand: 'Maybelline',
      category: 'Makeup',
      price: 599,
      image: 'https://media.ulta.com/i/ulta/2282913?fmt=auto&h=1080&w=1080'
    },
    {
      id: 5,
      productName: 'Shampoo',
      brand: "L'Oreal",
      category: 'Haircare',
      price: 349,
      image: 'https://img1.paisawapas.com/images/2023/02/23155221/Rectangle-1LOreal-Paris-6-Oil-Nourish-Shampoo.png'
    },
    {
      id: 6,
      productName: 'Moisturizer',
      brand: 'Nivea',
      category: 'Skincare',
      price: 250,
      image: 'https://cdn.nicehair.dk/products/99395/nivea-soft-moisturizing-cream-300-ml-1655445264.jpg'
    },
    {
      id: 7,
      productName: 'Micellar Water',
      brand: 'Garnier',
      category: 'Skincare',
      price: 299,
      image: 'https://media.nedigital.sg/fairprice/fpol/media/images/product/XL/13091370_XL1_20241212.jpg'
    },
    {
  id: 8,
  productName: 'Hydro Boost Gel',
  brand: 'Neutrogena',
  category: 'Skincare',
  price: 450,
  image: 'https://images-static.nykaa.com/media/catalog/product/n/e/neutrogena-hydro-boost-water-gel.jpg'
},
    {
      id: 9,
      productName: 'Nail Polish',
      brand: 'Nykaa',
      category: 'Makeup',
      price: 199,
      image: 'https://images-static.nykaa.com/media/catalog/product/c/a/cae1e038904245707064_10.jpg'
    }
  ];
}

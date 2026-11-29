interface Size  {
    size:number,
    isHave:boolean,

}
interface Rating {
    rate:number,
    count:number
}
interface Category {
    "id":number,
      "name":string,
      "image":string,
      "slug":string
}

interface Product{
    id:number,
    title:string,
    slug:string,
    price:number,
    images:string[],
    category:Category,
    isFavorite:boolean,
    description:string,
    size:Size[],
    quantity:number,
    rating:Rating
}

interface ProductsState {
    productList: Product[]
}

export type {ProductsState,Product,Size}
 using myBookshop as my from '../db/schema';

extend my.Books with {
   virtual  urgency: String;
}

 service bookshop {
    entity Books as projection on my.Books actions{
      function stockValue() returns Integer;
      action UpdateStock(stock:Integer) returns Books;
      action setPrice(price:Integer) returns Books;
      action setName(name:String) returns Books;
      };
    entity Authors as projection on my.Authors;
    entity Orders as projection on my.Orders;
    function totalStock() returns Integer;
}
j
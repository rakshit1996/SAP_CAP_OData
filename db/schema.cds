namespace myBookshop;

aspect cuid{key ID: UUID;}
entity Books: cuid{
        name:String(256);
        stock: Int16;
        price:Integer;
        author : Association to Authors;
};
entity Authors: cuid{
        authorName : String(256);
        books: association to Books 
               on books.author= $self; //back link association
        // countryOfBirth : Country;
};
entity Orders:cuid { 
  comment:String(50);
  Items : Composition of many {
              key pos    : Integer;
              quantity   : Integer;
              book       : Association to Books;
  }
  
  
//   OrderItems 
//                          on Items.parent = $self;
}

// entity OrderItems { // to be accessed through Orders only
//   key parent : Association to Orders;
//   key pos    : Integer;
//   quantity   : Integer;
//   book       : Association to Books;
// }
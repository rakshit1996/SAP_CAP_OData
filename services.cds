//  service say{
//     function hello(name:String)
//         returns String;
//     function enter(YourName:String)
//         returns String;
//  }
// aspect cuid{key ID: UUID;}
// service myBookshop{

//     entity Books: cuid{
//         name:String(256);
//         stock: Int16;
//         author : Association to Authors;
//      };
//     entity Authors: cuid{
//         authorName : String(256);
//         books: association to Books on books.author = $self;
//         // countryOfBirth : Country;
//         };
// }

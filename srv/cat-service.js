const cds = require('@sap/cds');
const { SELECT } = require('@sap/cds/lib/ql/cds-ql');
const { raw } = require('express');

const { Books } = cds.entities('bookshop')
const logger = cds.log('CustomLogger')

module.exports= cds.service.impl(function(){

    logger('----------I am running anonymous functions----------------------'); 

    // Add urgency for the book 
    const changeUrgencyDueToSubject = (data)=>{
        if(data){
            const books =Array.isArray(data)? data :[data];
            books.forEach((book)=>{
                 if(book.name?.toLowerCase().includes("dhrandhar")){
                    book.urgency ="HIGH"
                 }
            });
        }
        return data;
    };
    this.after('READ','Books',changeUrgencyDueToSubject); 

    // on reading Books
    this.on('READ','Books',(req,next) => {
        console.log('Read custom event handlers on Books entity');
        return next();        
    });
    // we pass a cutom funcion defined in the service 
    this.on('totalStock',async()=>{
        const result = await SELECT .one .from('Books').columns('sum(stock) as totalNumOfBooks');
        return result;
    });
    
    // method to get the stock value
    this.on('stockValue','Books',async(req,res)=>{
        let bookID= req.params[0].ID;
        logger(bookID);
        const book = await SELECT .columns('name as Book_Title','stock','price','stock * price as StockValue')
                                  .from('Books')
                                  .where `ID=${bookID}`;
        return book;
       
    })

    this.on('setPrice',Books,async(req,res)=>{
        const bookID = req.params[0].ID;
        logger(bookID)
    
        try {
            await UPDATE(Books, bookID).with({
            price:req.data.price
        });
        console.log('New Price is updated successfully');
        } catch (error) {
            console.log(`Update was UnsuccessFull ${error}`);
        }
        return  SELECT(Books,bookID);
    });
     this.on('setName',Books,async(req,res)=>{
        const bookID= req.params[0].ID;
        try {
            await UPDATE(Books,bookID).with({
                name : req.data.name
        });
            logger(' Name Updated Sucessfully')
        } catch (error) {
            logger(' Altert !! Name change  UnSucessfull')
        }
        return SELECT(Books,bookID);
    });
    this.before('UpdateStock',Books,(req)=>{
        if (req.data.stock<0) {
            req.error(400,'Stock is less than Zero')
        }
    });

   
});             
                                            
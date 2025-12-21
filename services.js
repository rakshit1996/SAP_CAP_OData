
module.exports= (say)=>{
     say.on('hello',(req) => { 
                    console.log(`welcome to CAP:  ${req.data.name}`)
                    return `${req.data.name}`;
                        });
    say.on('enter',(req) => { 
                          console.log(`${req.data.YourName}`);
                          return `${req}`;
                         });

}
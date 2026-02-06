const fs = require('fs');


console.log('start reading.....');

fs.readFile('./data/diary.txt' ,'utf-8',(err,data)=>{
    if(err){
        console.log('error happend',err.message);
        return;
    }
    console.log('file content');
    console.log(data);
})


console.log('this run immidiately - no blocking')
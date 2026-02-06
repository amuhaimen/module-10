const fs = require('fs');

fs.writeFileSync('./output/temp.txt', 'This file will be deleted soon');
console.log('file created successfully...')


if(fs.existsSync('./output/temp.txt')){ 
    console.log('file exists')
    fs.unlinkSync('./output/temp.txt');
    console.log('file deleted')
}

try{
    fs.unlinkSync('./output/temp.txt');

}catch(err){
    console.log('error happend',err.message)
}

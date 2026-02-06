const fs = require('fs');

content1 = 'today is an amaizing day \n i am learnig node js \n sync file writing ';

try {

    fs.writeFileSync('./output/sync-file.txt', content1);
    console.log('sync file written successfully');
} catch (err) {
    console.log(err.message)
}

content2 = 'this is asyn file writing \n i am learning node js \n asyn file writing is non blocking ';

fs.writeFile('./output/async-file.txt', content2, (err) => {
    if (err) {
        console.log(err.message)
    } else {
        console.log('async file written successfully')
    }
})
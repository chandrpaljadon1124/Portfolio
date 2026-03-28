const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src');

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(function(file) {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) { 
            results = results.concat(walk(file));
        } else { 
            results.push(file);
        }
    });
    return results;
}

const files = walk(dir);

files.forEach(file => {
    if (file.endsWith('.jsx') || file.endsWith('.js') || file.endsWith('.css')) {
        let content = fs.readFileSync(file, 'utf8');
        let newContent = content.replace(/Clash Display/g, 'Inter').replace(/Satoshi/g, 'Inter').replace(/clash-display/g, 'inter').replace(/satoshi/g, 'inter');
        if (content !== newContent) {
            fs.writeFileSync(file, newContent);
            console.log('Updated', file);
        }
    }
});

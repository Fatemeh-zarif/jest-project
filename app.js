function Myfunction1(x, y) {//بررسی عددی
    if (x >= y) return true;
}

function Myfunction2(s) {//بررسی رشته
    return s;
}

function Myfunction3(user) {//بررسی آبجکت
    return user;
}


const fs = require('fs');

function Myfunction4() {//ماک کردن 
    const x = fs.readFileSync(Number.js, 'utf-8');

    const sum = x + 2;
    return sum;
}


console.log('اجرا شد');
module.exports = {
    Myfunction1,
    Myfunction2,
    Myfunction3,
    Myfunction4
}

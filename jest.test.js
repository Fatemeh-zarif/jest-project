const test = require('node:test');
const { Myfunction1, Myfunction2, Myfunction3, Myfunction4 } = require('./app');


describe("numbeer", () => {
    test('بررسی حالت بزرگتر بودن x', () => {
        const result = Myfunction1(2, 1);
        expect(result).toBe(true)
    })
    test('بررسی حالت کوچکتر بودن x', () => {
        const result = Myfunction1(5, 8);
        expect(result).toBe(true)
    })
    test('بررسی حالت مساوی بودن ', () => {
        const result = Myfunction1(5, 5);
        expect(result).toBe(true)
    })
})


describe("string", () => {
    test('بررسی وجود کلمه', () => {
        const result = Myfunction2(" اسما جان خوش امدی");
        expect(result).toContain("فاطمه")
    })
    it('بررسی عدم وجود کلمه', () => {
        const result = Myfunction2("سلام فاطی خوش امدی");
        expect(result).toContain("فاطی")
    })

})


describe("object", () => {

    it('بررسی وجودابجکت ', () => {

        const user = { name: 'fati', age: 22 };
        const result = Myfunction3(user);
        expect(result).toMatchObject({ name: 'fati', age: 22 })
    })

    test('بررسی عدم وجود ابجکت', () => {
        const user = { name: 'fati', age: 22 };
        const result = Myfunction3(user);
        expect(result).toEqual({ name: 'sina', age: 22 })

    })

})


// ------------------------------------------------
const fs = require('fs');

describe("mock", () => {//استفاده از ماک فانکشن
    jest.spyOn(fs, 'readFileSync').mockReturnValue(5)//داره میگه به جای اینکه مقدار رو از فایل خارجی بخونی بیا این مقدار رو به ازای اون متغیر بزار و عملیات رو انجام بده وحاصل باید 7بشه 

    it('ماک فانکشن', () => {
        const result = Myfunction4();
        expect(result).toBe(7);

    })

})
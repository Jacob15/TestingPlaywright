import {test, expect, request} from '@playwright/test';


test.describe('API Tests', () => {
    test('@apiGET Fetch users' , async ({request}) => {
        const response = await request.get('http://216.10.245.166//Library/GetBook.php?AuthorName=rahul')
        const responseBody = await response.json();
        expect(response.status()).toBe(200);
        await expect(response.headers()['content-type']).toContain('application/json');
        await expect(response.ok()).toBeTruthy();
        await expect(response.body()).not.toBeNull();
        await expect(response.json()).resolves.toBeInstanceOf(Array);
        await expect(response.json()).resolves.toHaveLength(3184);
        await expect(responseBody[0].book_name).toContain('Postman Course');
    
   
    })
    test('@apiPOST Add a new book', async ({request}) => {
        const payload = {
            "name": "Learn Appium Automation with Java",
            "isbn": "bcd",
            "aisle": "227",
            "author": "John foe"
        }
        const response = await request.post('http://216.10.245.166/Library/Addbook.php', {  
            data: payload,
            headers: {
                'Content-Type': 'application/json'
            }
        });
        const responseBody = await response.json();
        expect(response.status()).toBe(200);
        await expect(responseBody).toHaveProperty('Msg', 'Book Already Exists');
    })
    test('@apiDELETE Remove a book', async ({request}) => {
        const payload = {
            "ID": "bcd227"
        }
        const response = await request.delete('http://216.10.245.166/Library/DeleteBook.php', {
            data: payload,
            headers: {
                'Content-Type': 'application/json'
            }
        });     
        const responseBody = await response.json();
        expect(response.status()).toBe(200);
        await expect(responseBody).toHaveProperty('Msg', 'Book is successfully deleted');
    })
    test('@apiPUT Update a book', async ({request}) => {
        const payload = {
            "name": "Learn Playwright Automation",
            "isbn": "bcd",
            "aisle": "227",
            "author": "John foe"
        };

        const response = await request.put(
            'http://216.10.245.166/Library/UpdateBook.php',
            {
                data: payload,
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );

        const responseBody = await response.json();
        expect(response.status()).toBe(200);
        await expect(responseBody).toHaveProperty(
            'Msg',
            'Book is successfully updated'
        );
    });
    });
import ExcelJs from 'exceljs';
import { test } from '@playwright/test';
const replaceText = 'Olivia Carter';

async function readExcel(filePath) {
    // Implementation for reading Excel file
    const workbook = new ExcelJs.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet(1); // or workbook.getWorksheet('Sheet1')

  // Iterate over all rows that have values
  worksheet.eachRow({ includeEmpty: false }, (row, rowNumber) => {
    console.log(`Row ${rowNumber}:`);
    
    // Iterate over all cells in the row
    row.eachCell({ includeEmpty: false }, (cell, colNumber) => {
      console.log(`  Cell ${colNumber}: ${cell.value}`);
      
    });
  });
}
async function writeExcel(filePath) {
    const workbook = new ExcelJs.Workbook();
    const worksheet = workbook.addWorksheet('My Sheet');
   //  const workbook = new ExcelJs.Workbook();
   // const worksheet = workbook.addWorksheet('My Sheet');

    // Add some data to the worksheet
    worksheet.addRow(['Name', 'Age', 'City']);
    worksheet.addRow(['John Doe', 30, 'New York']);
    worksheet.addRow(['Jane Smith', 25, 'Los Angeles']);
    workbook.xlsx.writeFile('output.xlsx').then(() => {
        console.log('Excel file created successfully!');
    });
}
async function modifyExcel(filePath, replaceText) {
    const workbook = new ExcelJs.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet(1); // or workbook.getWorksheet('Sheet1')

    // Iterate over all rows that have values 
    worksheet.eachRow({ includeEmpty: false }, (row, rowNumber) => {
        // Iterate over all cells in the row
        row.eachCell({ includeEmpty: false }, (cell, colNumber) => {
            if (cell.value === replaceText) {
                cell.value = 'John Doe'; // Replace with your desired text
                console.log(`Replaced '${replaceText}' with 'John Doe' in Row ${rowNumber}, Column ${colNumber}`);
            }
        });

    });
    await workbook.xlsx.writeFile('modified.xlsx').then(() => {
        console.log('Excel file modified successfully!');
    });
} 
test('excelIO', async ({ page }) => {
    const replaceText = 'Olivia Carter';
    await page.goto('https://www.exceltool.io/sample-excel-files#google_vignette'); // Replace with your actual URL
    const downloadPromise = page.waitForEvent('download');
    await page.locator('a[download$="sales-orders.xlsx"]').click();
    const download = await downloadPromise;
    const filePath = await download.path();
    console.log(`Downloaded file path: ${filePath}`);
    readExcel("C:\\Users\\Jacob.A\\Downloads\\sales-orders.xlsx").catch(err => {
        console.error('Error reading the downloaded file:', err);
       
    });
    writeExcel("C:\\Users\\Jacob.A\\Downloads\\output.xlsx").catch(err => {
        console.error('Error writing the Excel file:', err);
    });
    modifyExcel("C:\\Users\\Jacob.A\\Downloads\\sales-orders.xlsx", replaceText).catch(err => {
        console.error('Error modifying the Excel file:', err);
    })
    
  
});


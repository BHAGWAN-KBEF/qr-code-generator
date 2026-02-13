/* 
1. Use the inquirer npm package to get user input.
2. Use the qr-image npm package to turn the user entered URL into a QR code image.
3. Create a txt file to save the user input using the native fs node module.
*/

import inquirer from 'inquirer';
import qr from 'qr-image';
import fs from 'fs';

inquirer
  .prompt([
    /* Pass your questions in here */
    {
      type: "input",
      name: "url",
      message: "What URL would you like to turn into a QR code?"
    }
  ])
  .then((answers) => {
    const url = answers.url;
    
    // Generate QR code and save as an image
    qr.image(url, { size: 10 })
    .pipe(fs.createWriteStream("qr_imge.png"));

    console.log("QR code generated and saved as qr_image.png");
     
    // Save the user input URL to a text file
    fs.writeFile("user_input.txt", url, (err) => {
  if (err) throw err;
  console.log('The file has been saved!');
}); 

  })
  .catch((error) => {
    if (error.isTtyError) {
      // Prompt couldn't be rendered in the current environment
      console.error("Prompt couldn't be rendered in the current environment");
    } else {
      // Something else went wrong
        console.error("An error occurred:", error);
    }
  });

  


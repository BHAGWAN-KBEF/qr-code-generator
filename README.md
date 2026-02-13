# QR Code Generator

A simple command-line application that generates QR codes from URLs using Node.js.

## Features

- Interactive command-line interface
- Generates QR code images from any URL
- Saves user input to a text file for reference
- Fast and lightweight

## Prerequisites

- Node.js (v14 or higher)
- npm (Node Package Manager)

## Installation

1. Clone the repository:
```bash
git clone <your-repository-url>
cd 2.4-qr-code-project
```

2. Install dependencies:
```bash
npm install
```

## Usage

Run the application:
```bash
node index.js
```

Follow the prompt to enter a URL, and the application will:
- Generate a QR code image saved as `qr_imge.png`
- Save the entered URL to `user_input.txt`

## Dependencies

- [inquirer](https://www.npmjs.com/package/inquirer) - Interactive command-line prompts
- [qr-image](https://www.npmjs.com/package/qr-image) - QR code image generator
- [fs](https://nodejs.org/api/fs.html) - Node.js file system module

## Example

```bash
$ node index.js
? What URL would you like to turn into a QR code? https://github.com
QR code generated and saved as qr_image.png
The file has been saved!
```

## Output Files

- `qr_imge.png` - Generated QR code image
- `user_input.txt` - Text file containing the entered URL

## License

ISC

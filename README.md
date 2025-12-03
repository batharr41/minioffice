# **Mini Office**

A lightweight, browser-based office suite built with React and Tailwind CSS.
This project offers a word processor, a functional spreadsheet engine, and an
image editor in a single page web application.

<p align="center">
    <img src="public/logo.png" height="200px" />
</p>

## **🚀 Features**

### **🏠 Dashboard**

The central hub of the application.

- **App Launcher**: Quick access to DocuWrite, GridSheet, and PixelStudio.
- **Recent Files**: displays a list of recently modified files
- **Personalized Greeting**: Displays the user's preferred name.

<p align="center">
    <img src="screenshots/home.png" weight="600px" />
</p>

### **📝 DocuWrite (Word Processor)**

A clean, rich-text editing environment.

- **Formatting**: Bold, Italic, Underline.
- **Typography**: Headers (H1, H2, H3) and Paragraphs.
- **Alignment**: Left, Center, and Right text alignment.
- **Export**: Built-in print and PDF generation options.

<p align="center">
    <img src="screenshots/docs.png" weight="600px" />
</p>

### **📊 GridSheet (Spreadsheet)**

A powerful spreadsheet implementation supporting cell selection, ranges, and
mathematical formulas.

- **Formula Bar**: Enter formulas starting with \=.
- **Range Support**: Calculate across ranges (e.g., \=SUM(A1:C5)).
- **Visual Feedback**: Blue outline indicates active/selected cells, Green
  outline indicates cells with formulas.
- **CSV Export**: Save your data locally.

<p align="center">
    <img src="screenshots/sheets.png" weight="600px" />
</p>

### **🎨 PixelStudio (Image Editor)**

An intuitive image manipulation tool.

- **Filters**: Real-time adjustment of Brightness, Contrast, Grayscale, Blur,
  and Sepia.
- **Upload & Save**: Import images from your device and download the edited
  version.
- **Future Roadmap**: Crop and Resize functionality coming soon.

<p align="center">
    <img src="screenshots/pics.png" weight="600px" />
</p>

### **⚙️ Settings**

- View Application Info (Version, Framework).
- **Author Profile**: Bathar Bilal.
- **Personalization**: Update your Display Name and Default Project Name.

<p align="center">
    <img src="screenshots/settings.png" weight="600px" />
</p>

## **🧮 GridSheet Formula Reference**

The spreadsheet supports a wide variety of formulas. Start any cell with \= to
begin.

### **Statistical & Range Functions**

| Function | Description                    | Example                |
| :------- | :----------------------------- | :--------------------- |
| SUM      | Adds values in a range or list | \=SUM(A1:A5)           |
| AVERAGE  | Calculates the mean            | \=AVERAGE(A1, B2, 10\) |
| COUNT    | Counts non-empty cells         | \=COUNT(A1:C1)         |
| PRODUCT  | Multiplies values              | \=PRODUCT(A1:A3)       |
| MIN      | Finds the smallest value       | \=MIN(A1:Z9)           |
| MAX      | Finds the largest value        | \=MAX(A1:Z9)           |

### **Mathematical Functions**

- **Basic**: ABS, CEIL, FLOOR, ROUND, SQRT, MOD, QUOTIENT, SIGN, INT, POW.
- **Trigonometry**: SIN, COS, TAN, ASIN, ACOS, ATAN.
- **Logarithmic**: LOG, LOG10, EXP.
- **Random**:
  - RAND(): Random number between 0 and 1\.
  - RANDBETWEEN(min, max): Random integer between two values.

### **Logical Functions**

- IF(condition, true\_val, false\_val)
- AND(cond1, cond2)
- OR(cond1, cond2)
- NOT(cond)

### **String Functions**

- LEN(text): Returns length of string.
- LOWER(text): Converts to lowercase.
- UPPER(text): Converts to uppercase.
- TRIM(text): Removes whitespace.
- CONCAT(text1, text2): Joins strings together.

_\> **Note:** Currently, the engine recalculates formulas on cell changes but
does not resolve circular or complex interdependent formula chains._

## **🛠️ Tech Stack**

- **Frontend Framework**: React.js
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

## **📦 Installation**

1. **Clone the repository**\
   git clone
   \[https://github.com/yourusername/mini-office-portfolio.git\](https://github.com/yourusername/mini-office-portfolio.git)

2. **Navigate to project directory**\
   cd mini_office

3. **Install dependencies**\
   npm install

4. **Run the development server**\
   npm start

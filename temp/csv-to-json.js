import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// CSV to JSON converter
function csvToJson(csvFilePath, jsonFilePath) {
  try {
    // Read CSV file
    const csvContent = fs.readFileSync(csvFilePath, 'utf-8');
    
    // Split into lines
    const lines = csvContent.trim().split('\n');
    
    if (lines.length < 2) {
      console.error('CSV file must have headers and at least one data row');
      return;
    }
    
    // Parse header (first line)
    const headers = parseCSVLine(lines[0]);
    
    // Parse data rows
    const jsonData = [];
    for (let i = 1; i < lines.length; i++) {
      const values = parseCSVLine(lines[i]);
      
      // Create object from headers and values
      const obj = {};
      headers.forEach((header, index) => {
        const value = values[index] || '';
        // Convert header to camelCase and remove spaces
        const key = toCamelCase(header);
        
        // Only add property if value is not "-"
        if (value !== '-' && value.trim() !== '') {
          obj[key] = value;
        }
      });
      
      jsonData.push(obj);
    }
    
    // Write to JSON file
    fs.writeFileSync(jsonFilePath, JSON.stringify(jsonData, null, 2), 'utf-8');
    console.log(`✓ Successfully converted ${csvFilePath}`);
    console.log(`✓ Output saved to ${jsonFilePath}`);
    console.log(`✓ Total cards: ${jsonData.length}`);
    
  } catch (error) {
    console.error('Error converting CSV to JSON:', error.message);
  }
}

// Convert string to camelCase and remove spaces
function toCamelCase(str) {
  return str
    .trim()
    .split(/\s+/)
    .map((word, index) => {
      if (index === 0) {
        return word.toLowerCase();
      }
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join('');
}

// Parse a CSV line handling quoted fields
function parseCSVLine(line) {
  const result = [];
  let current = '';
  let insideQuotes = false;
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    
    if (char === '"') {
      insideQuotes = !insideQuotes;
    } else if (char === ',' && !insideQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  
  // Push the last field
  result.push(current.trim());
  
  return result;
}

// Run the conversion
const csvFile = path.join(__dirname, 'DI_Card_Inventory_v3.0 - Deck.csv');
const jsonFile = path.join(__dirname, 'DI_Card_Inventory_v3.0 - Deck.json');

csvToJson(csvFile, jsonFile);

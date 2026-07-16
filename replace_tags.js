const fs = require('fs');
const path = require('path');

const directoryPath = path.join(__dirname, 'emails');

fs.readdir(directoryPath, (err, files) => {
  if (err) {
    return console.log('Unable to scan directory: ' + err);
  } 
  
  files.forEach((file) => {
    if (file.endsWith('.tsx')) {
      const filePath = path.join(directoryPath, file);
      let content = fs.readFileSync(filePath, 'utf8');
      
      // Replace with and without React curly braces
      content = content.replace(/\{'\{\{first_name\}\}'\}/g, 'Rahul');
      content = content.replace(/\{\{first_name\}\}/g, 'Rahul');
      
      content = content.replace(/\{'\{\{next_transit_date\}\}'\}/g, 'Nov 15');
      content = content.replace(/\{\{next_transit_date\}\}/g, 'Nov 15');
      
      content = content.replace(/\{'\{\{days_left\}\}'\}/g, '3');
      content = content.replace(/\{\{days_left\}\}/g, '3');
      
      content = content.replace(/\{'\{\{moon_sign\}\}'\}/g, 'Aries');
      content = content.replace(/\{\{moon_sign\}\}/g, 'Aries');
      
      content = content.replace(/\{'\{\{send_date\}\}'\}/g, 'Nov 12');
      content = content.replace(/\{\{send_date\}\}/g, 'Nov 12');

      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Updated ${file}`);
    }
  });
});

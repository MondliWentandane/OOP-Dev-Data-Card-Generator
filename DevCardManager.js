const fs = require("fs");
const path = require("path");

class DevCardManager {
  constructor(jsonFilePath) {
    this.jsonFilePath = jsonFilePath;
    this.developers = [];
  }

  // Method to read JSON data
  loadDevelopers() {
    const data = fs.readFileSync(path.resolve(__dirname, this.jsonFilePath), "utf-8");
    this.developers = JSON.parse(data);
  }

  // Method to generate HTML card for a single developer
  generateCardHTML(dev) {
    return `
      <div class="dev-card">
        <img src="${dev.avatar}" alt="${dev.username} avatar" class="avatar">
        <h2>${dev.username} ${dev.available ? "" : ""}</h2>
        <p><strong>Experience:</strong> ${dev.experience} years</p>
        <p><strong>Email:</strong> ${dev.email}</p>
        <p><strong>Phone:</strong> ${dev.phone}</p>
        <p><strong>Skills:</strong> ${dev.skills.join(", ")}</p>
        <p class="description">${dev.description}</p>
      </div>
    `;
  }

  // Method to generate all cards HTML
  generateAllCardsHTML() {
    return this.developers.map(dev => this.generateCardHTML(dev)).join("\n");
  }

  // Method to save HTML page
  saveHTMLPage(outputFile) {
    const htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Developer Cards</title>
      <link rel="stylesheet" href="styles.css">
    </head>
    <body>
      <h1>Developer Cards</h1>
      <div class="card-container">
        ${this.generateAllCardsHTML()}
      </div>
    </body>
    </html>
    `;
    fs.writeFileSync(path.resolve(__dirname, outputFile), htmlContent, "utf-8");
    console.log(`HTML page saved as ${outputFile}`);
  }
}

// Example usage:
const manager = new DevCardManager("developers.json");
manager.loadDevelopers();
manager.saveHTMLPage("index.html");

module.exports = DevCardManager;

# Blockly Custom Blocks Demo - Smart Home Automation

An interactive web application that allows users to create smart home automation workflows using custom Blockly blocks. Users can drag and drop blocks to build automation logic, generate JavaScript code, and execute it with real-time results.

## Features

### 🎯 Custom Blocks (10+ blocks)
- **Set Temperature**: Control thermostat temperature
- **Control Light**: Turn lights on/off with brightness control for different rooms
- **Schedule Action**: Schedule actions at specific times
- **Check Condition**: Conditional logic with multiple operators
- **Send Notification**: Send alerts with different priority levels
- **Calculate Energy**: Calculate energy consumption for different device types
- **Wait/Delay**: Add delays between actions
- **Repeat Actions**: Loop actions multiple times
- **Get Current Time**: Retrieve current time information
- **Get Temperature**: Get current room temperature

### 🚀 Core Features
- ✅ Full-screen Blockly workspace with custom toolbox
- ✅ Real-time JavaScript code generation
- ✅ Execute generated code with live results
- ✅ Responsive design (mobile + desktop)
- ✅ Comprehensive error handling
- ✅ Clear/Reset workspace functionality
- ✅ Beautiful, modern UI with gradient themes

## Technical Stack

- **Vanilla JavaScript** (ES6+)
- **Blockly** (latest version via CDN)
- **No frameworks** (React/Vue/Angular)
- **Modular code structure**

## Project Structure

```
Blocky_assignment/
├── index.html          # Main HTML file
├── styles.css          # Styling and responsive design
├── blocks.js          # Custom Blockly block definitions
├── generators.js      # JavaScript code generators for blocks
├── app.js            # Main application logic
└── README.md         # Project documentation
```

## Getting Started

### Local Development

1. Clone or download this repository
2. Open `index.html` in a modern web browser
3. Start building your automation workflows!

### Usage

1. **Drag Blocks**: Drag blocks from the toolbox on the left into the workspace
2. **Connect Blocks**: Connect blocks together to create workflows
3. **Generate Code**: Click "Generate Code" to see the JavaScript output
4. **Run Code**: Click "Run Code" to execute your automation
5. **View Results**: See real-time results in the results panel
6. **Clear**: Use "Clear Workspace" to start over

## Example Workflows

See **[EXAMPLES.md](EXAMPLES.md)** for 10 detailed test examples with step-by-step instructions!

### Quick Example 1: Temperature Control
```
Set Temperature to 22°C
If Temperature > 25 then
  Set Temperature to 22°C
  Send Notification "Temperature too high!"
```

### Quick Example 2: Scheduled Lighting
```
Schedule at 18:00 do
  Control Light Living Room ON at 80% brightness
  Send Notification "Evening lights activated"
```

### Quick Example 3: Energy Monitoring
```
Calculate Energy Usage for All Devices for 2 hours
If Energy usage > 2.0 then
  Send Notification "High energy consumption detected!" (HIGH priority)
```

## Testing Guide

For comprehensive testing examples, see **[EXAMPLES.md](EXAMPLES.md)** which includes:
- 10 detailed test scenarios
- Step-by-step instructions
- Expected results
- Testing checklist
- Troubleshooting guide

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Deployment

This project can be deployed to any static hosting service:
- GitHub Pages
- Netlify
- Vercel
- AWS S3
- Any web server

Simply upload all files and access `index.html`.

## License

This project is created for educational purposes as part of an assignment.

## Author

Created as part of the Blockly Custom Blocks Demo assignment.

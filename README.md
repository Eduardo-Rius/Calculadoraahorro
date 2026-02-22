# Savings Growth Calculator

A professional, interactive savings and investment calculator designed to help users visualize their financial growth over time.

## Features
- **Real-time Calculations**: Updates results instantly as you change inputs.
- **Monthly Compounding**: Accurate simulation of investment growth.
- **Dynamic Charting**:
    - **Donut Chart**: Visualizes the proportion of Principal vs. Interest.
    - **Line Chart**: Shows the growth trajectory of your balance compared to total contributions.
- **Currency Support**: Switch between MXN and USD.
- **Flexible Timing**: Choose between contributions at the start or end of the month.
- **Responsive Design**: Works perfectly on desktop and mobile devices.

## Assumptions & Formulas
The calculator Uses a monthly compounding model with a simulation loop:

- **Monthly Rate**: `(Annual Rate / 100) / 12`
- **Duration in Months**: `Years * 12` (rounded)
- **Start of Month Contribution**: `balance = (balance + contribution) * (1 + monthlyRate)`
- **End of Month Contribution**: `balance = (balance * (1 + monthlyRate)) + contribution`

## How to Run Locally
1. Clone or download the project files.
2. Open `index.html` in any modern web browser (Edge, Chrome, Firefox, Safari).
3. No build step or installation is required as it uses CDN for Chart.js.

## Examples
### High-Growth Scenario
- **Initial Principal**: $50,000
- **Years**: 10
- **Rate**: 10%
- **Monthly Contribution**: $5,000
- **Timing**: Start of Month
- **Expected Result**: Significant exponential growth visualized in the line chart.

---
Built with HTML, CSS, and Chart.js.

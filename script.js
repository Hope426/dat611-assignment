/**
 * TASK 1: Variable Argument Multiplier
 * Uses the rest parameter (...args) to accept any number of inputs.
 */
function multiplyEverything(...numbers) {
    if (numbers.length === 0) return 0;
    
    // Using .reduce for a clean, professional approach
    return numbers.reduce((accumulator, current) => accumulator * current, 1);
}

// Example usage (visible in Browser Console)
const result = multiplyEverything(2, 5, 10); 
console.log("Multiplication Result:", result);


/**
 * TASK 2: API Call and Tensorflow.js Visualization
 */
async function fetchAndPlotData() {
    const url = 'https://jsonplaceholder.typicode.com/users';

    try {
        // 1. Fetch data
        const response = await fetch(url);
        const data = await response.json();

        // 2. Transform Data 
        // We will plot the length of each user's name vs their Username
        const transformedData = data.map(user => ({
            index: user.username,
            value: user.name.length
        }));

        // 3. Setup Visor container
        const surface = { name: 'User Name Lengths', tab: 'Charts' };

        // 4. Plot Bar Chart using tfjs-vis
        tfvis.render.barchart(surface, transformedData, {
            xLabel: 'Usernames',
            yLabel: 'Length of Name',
            height: 300
        });

        // Open the visor automatically to show off
        tfvis.visor().open();

    } catch (error) {
        console.error("Error fetching data:", error);
        alert("Failed to load API data. Check console.");
    }
}
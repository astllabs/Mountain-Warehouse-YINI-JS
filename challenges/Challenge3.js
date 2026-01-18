class SalesItem {
    constructor(branch, totalSales, date) {
        this.branch = branch;
        this.totalSales = totalSales;
        this.date = date
    }
}

/// <summary>
/// It has been a busy year at mountain warehouse, having made lots of sales.
/// Management would like to know which branch made the most in revenue.
/// For this challenge you will be given an array of sales broken down by Branch and Date.  
/// You will need to sum all branch across multiple days and identify which branch had the highest sales overall
/// Assume that there is only one branch with the highest total
/// We have provided some starting code but if you know of a better method then go ahead with that
/// </summary>
/// <param name="sales">The array of sales items (class SalesItem, see above declaration)</param>
/// <returns>The branch with the best performing sales</returns>
function CalculateBestBranch(sales) {
    // Assuming 'sales' contains only sales that year 
    
    // Create a map from sales, with 'branch' as the key and total summed sales as the value
    const revenue = new Map();

    for(const sale of sales) {
        const { branch, totalSales: amount } = sale;
        console.log(branch, amount)

        // Branch already exists in the map so sum revenue
        if(revenue.has(branch)) {
            revenue.set(branch, revenue.get(branch) + amount);
        } else {
            revenue.set(branch, amount);
        }
    }

    // With the total revenue per branch known, find the branch with the highest revenue
    const [branchName] = [...revenue.entries()].reduce((a, e) => e[1] > a[1] ? e : a);
    
    return branchName;
}

module.exports = { CalculateBestBranch, SalesItem };
/// <summary>
/// For this task you will have to calculate and return the stamp duty of a property you have purchased.
/// Stamp duty is a type of tax applied by the UK goverment when you purchase a property, this tax works in price brackets.
/// i.e the same way income tax does.
/// Less than £300,000 there is 0% tax.
/// £300,001 - £925,000 there is 5% tax.
/// £925,001 - £1,500,000 there is 10% tax.
/// £1,500,001+ there is 12% tax
/// All amounts as each tax bracket is calculated is rounded to the nearest pound
/// 
/// For example if you buy a house worth £1,595,000:
/// 0% on the first £300,000 = £0
/// 5% on £624,999 (£300,001 -> £925,000) = £31,250
/// 10% on £574,999 (£1,500,000 - £925,001) = £57,500
/// 12% on the remaining £94,999 (£1,595,000 - £1,500,001) = £11,400
/// Total tax = £100,150
/// </summary>
/// <param name="propertyPrice">The price of the property purchased</param>
/// <returns>Total stamp duty</returns>

const TAX_BRACKETS = [
    // { tax: 0, start: 0, end: 300001 },
    { rate: 0.05, start: 300001, end: 925000 },
    { rate: 0.10, start: 925001, end: 1500000 },
    { rate: 0.12, start: 1500001, end: Number.MAX_VALUE }
];

function StampDuty(propertyPrice) {
    let tax = 0;
    
    for(const bracket of TAX_BRACKETS) {
        if(propertyPrice >= bracket.start) {
            // Clamp the taxable value to the bracket range
            let taxable = Math.min(propertyPrice - bracket.start, bracket.end - bracket.start);
            tax += taxable * bracket.rate;
        }
    }

    return Math.round(tax);
}

module.exports = { StampDuty };
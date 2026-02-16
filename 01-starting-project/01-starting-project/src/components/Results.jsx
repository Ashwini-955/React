import { calculateInvestmentResults } from "../util/investment";

export default function Results({Input}){
    const results = calculateInvestmentResults(Input);
    console.log(results);
    return(
        <table id="result">
            <thead>
                <tr>
                    <th>Year</th>   
                    <th>Interest Earned</th>
                    <th>Total Interest</th>
                    <th>Invested capital</th>
                </tr>
            </thead>
            <tbody>
                {results.map((yearData) => {
                    const totalInterest = yearData.valueEndOfYear - Input.initialInvestment - yearData.annualInvestment * yearData.year;
                    const totalamountInvested = Input.initialInvestment + yearData.annualInvestment * yearData.year;
                    return(
                        <tr key={yearData.year}>
                        <td>{yearData.year}</td>  
                        <td>{yearData.interest}</td>
                        <td>{totalInterest}</td>
                        <td>{totalamountInvested}</td>
                    </tr>
                    )
                })}
            </tbody>
        </table>
    )
}
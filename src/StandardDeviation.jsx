import './StandardDeviation.css'

function StandardDeviation({numbers}){
    let totalSum = numbers.reduce((sum, number) => sum + number, 0);
    let average = numbers.length > 0 ? (totalSum/numbers.length) : 0;
    let deviation = 0;
    numbers.forEach(x=>{
        let dev = (x-average)**2;
        deviation += dev;
    })
    let result;
    if(numbers.length > 1){
        result = deviation / (numbers.length-1);
        result = Math.sqrt(result);
    }
    else{
        result = 0;
    }
    return(
        <div>
            <h2 className='title'>Середньоквадратичне відхилення</h2>
            <label className='value'>Числа: {numbers.join(', ')}</label>
            <label className='result'>Середньоквадратичне відхилення: {result.toFixed(4)}</label>
        </div>
    )
}

export default StandardDeviation;
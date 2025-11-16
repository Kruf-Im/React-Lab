import './ResultCard.css'

function ResultCard({student}){
    return(
        <div>
            <h2 className='title'>{student.name}</h2>
            <h3 className="result">Група: {student.group}</h3>
            <h3 className="result">Результат: {student.result}</h3>
        </div>
    )
}

export default ResultCard;
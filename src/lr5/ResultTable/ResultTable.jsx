import './ResultTable.css'

function ResultTable({props}){
    const total = props.reduce((sum,student) => sum + student.result, 0);
    const averageScore = props.length>0 ? (total/props.length) : 0;
    return(
        <div>
            <h2 className='title'>Таблиця результатів опитувань</h2>
            <table>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>ПІБ</th>
                        <th>Результат</th>
                    </tr>
                </thead>
                <tbody>
                    {props.map((item,index)=>(
                        <tr key={index}>
                            <td>{index + 1}</td>
                            <td>{item.name}</td>
                            <td>{item.result}</td>
                        </tr>
                    ))}
                    <tr className='summary'>
                        <td colSpan={2}>Середній бал по групі</td>
                        <td>{averageScore}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}

export default ResultTable;
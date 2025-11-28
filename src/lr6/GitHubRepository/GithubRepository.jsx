import { useState, useEffect } from "react";
import './GithubRepository.css'

function GithubRepository(){
    const [repositories, setRepository] = useState([]);
    const [isLoading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(()=>{
        const fetchRepository = async ()=>{
            try{
                setError(null);
                setLoading(true);
                const response = await fetch('https://api.github.com/users/facebook/repos');
                if(!response.ok){
                    throw new Error(response.status)
                }
                const data = await response.json();
                setRepository(data);
            }
            catch(ex){
                setError(ex.message);
            }
            setLoading(false);
        };
        fetchRepository();
    }, []);

    if(isLoading)
        return(
            <div className="card">
               <span className="loader"></span>
            </div>
        )
    if(error)
        return(
            <div className="card">
               <span className="error">Помилка: {error}</span>
            </div>
        )

    return(
        <div className="card">
            <ul>
                {repositories.map(repository =>(
                    <li key={repository.id}>
                        <div className="repository">
                            <a href={repository.html_url}>{repository.full_name}</a>
                            <div>
                                <p className="description">{repository.description}</p>
                                <p className="description">Створено {new Date(repository.created_at).toLocaleDateString()}</p>
                                <p className="description">Востаннє оновлено {new Date(repository.updated_at).toLocaleDateString()}</p>
                                <p className="description">Востаннє запушено {new Date(repository.pushed_at).toLocaleDateString()}</p>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )

}

export default GithubRepository
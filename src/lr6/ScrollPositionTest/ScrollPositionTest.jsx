import useScrollPosition from "../Hooks/UseScrollPosition";

function ScrollPositionTest(){
    const scrollPosition = useScrollPosition();
    return(
        <div className="card">
            <p>Значення скролу: {scrollPosition}</p>
        </div>
    )
};

export default ScrollPositionTest;
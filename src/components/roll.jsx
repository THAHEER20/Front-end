import "../index.css"
function Roll({user}){
    return (
        <>
        <div className="card"><h1> Student Name:{user.name}</h1>
        <h2>Student Roll:{user.age}</h2>
        <h2>Student blood type:{user.bloodGroup}</h2>
        <h2>Student Address:{user.address}</h2></div>
        </>
    );
}

export default Roll;
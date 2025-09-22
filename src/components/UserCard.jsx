function UserCard(props) {
    return (
        <div>
            <p>Nome: {props.name}</p>
            <p>Age: {props.age}</p>
        </div>
    );
}

export default UserCard;
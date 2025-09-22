function ButtonClick({onClick, text}) {
    return (
        <button onClick={onClick}>
            {text}
        </button>
    );
}

export default ButtonClick;
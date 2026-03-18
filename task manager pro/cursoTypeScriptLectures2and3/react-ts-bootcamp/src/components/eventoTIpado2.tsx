function Input() {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        console.log(e.target.value);
    };

    return <input onChange={handleChange} />;
}

export default Input;
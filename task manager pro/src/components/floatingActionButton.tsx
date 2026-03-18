const FloatingActionButton = ({ onClick }: { onClick: () => void }) => {
    return (
        <button className="fab" onClick={onClick}>
            +
        </button>
    );
};

export default FloatingActionButton;
const FloatingActionButton = ({ onClick }: { onClick: () => void }) => {
    return (
        <button
            onClick={onClick}
            style={{
                position: "fixed",
                bottom: "24px",
                right: "24px",
                width: "56px",
                borderRadius: "50%",
                border: "none",
                background: "linear-gradient(135deg, #22c55e, #16a34a)",
                color: "white",
                fontSize: "28px",
                cursor: "pointer",
                boxShadow: "0 12px 30px rgba(22,163,74,0.6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "transform 0.1s ease, box-shadow 0.1s ease",
            }}
        >
            +
        </button>
    );
};

export default FloatingActionButton;
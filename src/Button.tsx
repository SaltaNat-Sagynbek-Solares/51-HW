import './Button.css';

interface Props {
    onClick: () => void;
    label: string;
}

const Button = ({onClick, label}: Props) => {
    return (
        <button className="btn" onClick={onClick}>{label}</button>
    );
};

export default Button;
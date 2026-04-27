import './Circle.css';

interface Props {
    number: number;
}

const Circle = ({number}: Props) => {

    return (
        <div className="ball">
            {number}
        </div>
    );
};

export default Circle;
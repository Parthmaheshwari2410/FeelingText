import { yourMood } from "../assets/data/data";

const FeelingButton = ({ setText }) => {
    return (
        <div >
            <h3 >click this text </h3>
            <div>
                {yourMood.map((example, index) => (
                    <button
                        key={index} onClick={() => setText(example)} >
                        "{example}"
                    </button>
                ))}
            </div>
        </div>
    );
};

export default FeelingButton;
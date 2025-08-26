import { getWordCount } from "../feelingAnalyze/feelingAnalyze.js";

const PlaceText = ({ text, setText, backgroundColor }) => {
    return (
        <div >
            <label htmlFor="moodText">
                define this
            </label>
            <textarea
                id="moodText"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="write your feeling base on your mood "
                style={{
                    fontSize: '16px',
                    lineHeight: '1.5'
                }}
            />

            <div >
                <span>{text.length} characters</span>
                <span>{getWordCount(text)} words</span>
            </div>
        </div>
    );
};

export default PlaceText;
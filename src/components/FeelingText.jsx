import React, { useEffect, useState } from 'react'
import { analyzeMood, getBackgroundColor } from '../feelingAnalyze/feelingAnalyze.js';
import FeelingButton from './feelingButton';
import PlaceText from './PlaceText.jsx';

const FeelingText = () => {
    const [text, setText] = useState('')
    const [mood, setMood] = useState('netural')
    const [moodProgress, setMoodProgress] = useState(0);


    useEffect(() => {
        const result = analyzeMood(text);
        setMood(result.mood);
        setMoodProgress(mood.progress)
    }, [text]);

    const backgroundcolor = getBackgroundColor(mood, moodProgress);


    return (
        <div className="min-h-screen p-8 transition-color ">
            <div>
                <div>
                    <h1>
                        FeelingText base your mood
                    </h1>
                    <p>
                        type text base your mood
                    </p>
                </div>
                <PlaceText
                    text={text}
                    setText={setText}
                    backgroundColor={backgroundcolor}
                />
                <FeelingButton setText={setText} />
            </div>
        </div>
    )
}

export default FeelingText
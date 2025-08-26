import { moodwords } from "../assets/data/data";




export const analyzeMood = (inputText) => {

    if (!inputText.trim()) {
        return {
            mood: 'neutral',
            score: 0
        };
    }
    const words = inputText.toLowerCase().split(/\s+/);
    const moodScores = {
        happy: 0,
        sad: 0,
        excited: 0,
        angry: 0
    };

    words.forEach(word => {
        Object.keys(moodwords).forEach(moodType => {
            if (moodwords[moodType].words.some(moodWord => word.includes(moodWord))) {
                moodScores[moodType]++;
            }
        });
    });

    const dominantMood = Object.keys(moodScores).reduce((a, b) =>
        moodScores[a] > moodScores[b] ? a : b
    );

    const maxScore = Math.max(...Object.values(moodScores));
    if (maxScore === 0) {
        return {
            mood: 'neutral',
            score: 0
        };
    } else {
        return {
            mood: dominantMood,
            score: maxScore
        };
    }
};

export const getBackgroundColor = (mood, score) => {
    if (mood === 'neutral') return 'bg-white';

    const colors = moodwords[mood]?.colors || ['bg-white'];
    const intensity = Math.min(score, colors.length - 1);
    return colors[intensity];
};

export const getWordCount = (text) => {
    return text.trim().split(/\s+/).filter(word => word).length;
};
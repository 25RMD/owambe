export function splitText(text: string, type: 'words' | 'chars' = 'words') {
    if (type === 'words') {
        return text.split(' ').map((word, index, array) => ({
            text: word,
            // Add a space after the word unless it's the last word
            suffix: index < array.length - 1 ? '\u00A0' : ''
        }));
    }
    
    // type === 'chars'
    return text.split('').map((char) => ({
        text: char,
        suffix: ''
    }));
}
